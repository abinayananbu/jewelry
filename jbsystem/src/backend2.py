from django.db import models
from django.db.models import F, Sum
from django.db.models.signals import post_save
from django.dispatch import receiver
from django.contrib.auth.models import AbstractUser
from decimal import Decimal
from django.utils import timezone

# 1. Gold Rates (Daily Market Prices)
class GoldRate(models.Model):
    date = models.DateField(unique=True)
    rate_24k_per_g = models.DecimalField(max_digits=10, decimal_places=2)
    rate_22k_per_g = models.DecimalField(max_digits=10, decimal_places=2)
    rate_18k_per_g = models.DecimalField(max_digits=10, decimal_places=2)
    
    class Meta:
        ordering = ['-date']
    
    def __str__(self):
        return f"{self.date}: ₹{self.rate_22k_per_g:,}/g (22K)"

# 2. Karat/Purity Reference
class Karat(models.Model):
    KARAT_CHOICES = [
        (24, '24K'), (22, '22K'), (18, '18K'), (14, '14K')
    ]
    karat = models.IntegerField(choices=KARAT_CHOICES, unique=True)
    purity_ratio = models.DecimalField(max_digits=5, decimal_places=4)  # 0.9167 for 22K
    
    def __str__(self):
        return f"{self.get_karat_display()} ({self.purity_ratio:.4f})"

# 3. Customers
class Customer(AbstractUser):
    phone = models.CharField(max_length=15)
    address = models.TextField(blank=True)
    gstin = models.CharField(max_length=15, blank=True, null=True)
    loyalty_points = models.IntegerField(default=0)
    
    def __str__(self):
        return f"{self.first_name} {self.last_name or ''} ({self.phone})"

# 4. Inventory Hierarchy
class MetalType(models.Model):
    name = models.CharField(max_length=10, unique=True)  # GOLD, SILVER
    total_stock_weight_g = models.DecimalField(max_digits=12, decimal_places=3, default=0)

class Category(models.Model):
    metal_type = models.ForeignKey(MetalType, on_delete=models.CASCADE)
    name = models.CharField(max_length=100)  # "Ladies Chain"
    total_stock_weight_g = models.DecimalField(max_digits=12, decimal_places=3, default=0)

class GoldItem(models.Model):
    category = models.ForeignKey(Category, on_delete=models.CASCADE, related_name='items')
    sku = models.CharField(max_length=50, unique=True)
    barcode = models.CharField(max_length=50, unique=True, blank=True)
    name = models.CharField(max_length=200)
    karat = models.ForeignKey(Karat, on_delete=models.PROTECT)
    total_weight_g = models.DecimalField(max_digits=10, decimal_places=3)
    pure_gold_g = models.DecimalField(max_digits=10, decimal_places=3)
    stock_qty = models.IntegerField(default=0)
    hsn_code = models.CharField(max_length=10, default='7113')  # GST HSN
    
    @property
    def total_stock_weight_g(self):
        return self.total_weight_g * self.stock_qty
    
    def save(self, *args, **kwargs):
        if not self.barcode:
            self.barcode = self.sku.replace('-', '').upper()[:20]
        self.pure_gold_g = self.total_weight_g * self.karat.purity_ratio
        super().save(*args, **kwargs)

# 5. Billing System
class Bill(models.Model):
    STATUS_CHOICES = [
        ('DRAFT', 'Draft'), ('PAID', 'Paid'), 
        ('PARTIAL', 'Partial'), ('CANCELLED', 'Cancelled')
    ]
    
    bill_number = models.CharField(max_length=20, unique=True, blank=True)
    customer = models.ForeignKey(Customer, on_delete=models.PROTECT, null=True)
    bill_date = models.DateField(auto_now_add=True)
    gold_rate = models.ForeignKey(GoldRate, on_delete=models.PROTECT)
    
    # GST Fields (HSN 7113 = 3% typically)
    sub_total = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    making_charges = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    cgst = models.DecimalField(max_digits=12, decimal_places=2, default=0)  # 1.5%
    sgst = models.DecimalField(max_digits=12, decimal_places=2, default=0)  # 1.5%
    total_amount = models.DecimalField(max_digits=12, decimal_places=2)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='DRAFT')
    payment_method = models.CharField(max_length=50, blank=True)
    
    def generate_bill_number(self):
        year = timezone.now().strftime('%Y')
        last_bill = Bill.objects.filter(
            bill_number__startswith=f"BILL-{year}"
        ).order_by('-id').first()
        seq = int(last_bill.bill_number.split('-')[-1]) + 1 if last_bill else 1
        return f"BILL-{year}-{seq:03d}"
    
    def save(self, *args, **kwargs):
        if not self.bill_number:
            self.bill_number = self.generate_bill_number()
        
        # GST 3% split (CGST+SGST=1.5% each)
        taxable = self.sub_total + self.making_charges
        gst_rate = Decimal('0.03')
        total_gst = taxable * gst_rate
        self.cgst = self.sgst = total_gst / 2
        self.total_amount = taxable + total_gst
        
        super().save(*args, **kwargs)

class BillItem(models.Model):
    bill = models.ForeignKey(Bill, on_delete=models.CASCADE, related_name='items')
    gold_item = models.ForeignKey(GoldItem, on_delete=models.PROTECT)
    quantity = models.IntegerField()
    rate_per_g = models.DecimalField(max_digits=10, decimal_places=2)  # From GoldRate
    item_total_weight_g = models.DecimalField(max_digits=10, decimal_places=3)
    item_sub_total = models.DecimalField(max_digits=12, decimal_places=2)
    
    def save(self, *args, **kwargs):
        self.item_total_weight_g = self.gold_item.total_weight_g * self.quantity
        self.item_sub_total = self.rate_per_g * self.gold_item.pure_gold_g * self.quantity
        
        # Deduct stock
        self.gold_item.stock_qty = F('stock_qty') - self.quantity
        self.gold_item.save()
        
        super().save(*args, **kwargs)

# 6. Signals for Inventory Updates
@receiver(post_save, sender=BillItem)
def update_inventory_totals(sender, instance, **kwargs):
    """Cascade stock updates to Category → MetalType"""
    category = instance.gold_item.category
    
    # Update Category total
    total = category.items.aggregate(
        total_weight=Sum(F('total_weight_g') * F('stock_qty'))
    )['total_weight'] or Decimal(0)
    category.total_stock_weight_g = total
    category.save(update_fields=['total_stock_weight_g'])
    
    # Update MetalType total
    metal_type = category.metal_type
    metal_total = metal_type.category_set.aggregate(
        Sum('total_stock_weight_g')
    )['total_stock_weight_g__sum'] or Decimal(0)
    metal_type.total_stock_weight_g = metal_total
    metal_type.save(update_fields=['total_stock_weight_g'])
