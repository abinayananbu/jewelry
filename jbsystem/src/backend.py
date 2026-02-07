from django.db import models
from django.db.models import Sum
from django.db.models.signals import post_save, post_delete
from django.dispatch import receiver
from decimal import Decimal

class MetalType(models.Model):
    METAL_CHOICES = [
        ('GOLD', 'Gold'),
        ('SILVER', 'Silver'),
        ('PLATINUM', 'Platinum'),
    ]
    name = models.CharField(max_length=10, choices=METAL_CHOICES, unique=True)
    total_stock_weight_g = models.DecimalField(max_digits=12, decimal_places=3, default=0)
    
    def __str__(self): 
        return self.get_name_display()

class ModelCategory(models.Model):
    metal_type = models.ForeignKey(MetalType, on_delete=models.CASCADE, related_name='model_categories')
    name = models.CharField(max_length=100)  # "Ladies Snake Chain", "Gents Ring"
    total_stock_weight_g = models.DecimalField(max_digits=12, decimal_places=3, default=0)
    
    def __str__(self): 
        return f"{self.metal_type.get_name_display()} - {self.name}"

class MetalItem(models.Model):  # Changed from GoldItem
    model_category = models.ForeignKey(ModelCategory, on_delete=models.CASCADE, related_name='metal_items')
    sku = models.CharField(max_length=50, unique=True)
    barcode = models.CharField(max_length=50, unique=True, blank=True)  # EAN13/Code128
    total_weight_g = models.DecimalField(max_digits=10, decimal_places=3)
    purity_ratio = models.DecimalField(max_digits=5, decimal_places=4)  # 0.9167=22K, 0.925=Silver
    stock_qty = models.IntegerField(default=0)
    pure_metal_g = models.DecimalField(max_digits=10, decimal_places=3)
    
    @property
    def total_stock_weight_g(self):
        """This item's contribution to category total"""
        return self.total_weight_g * self.stock_qty
    
    def save(self, *args, **kwargs):
        # Auto-generate barcode from SKU if empty
        if not self.barcode:
            self.barcode = self.sku.replace('-', '').upper()[:20]
        # Calculate pure metal content
        self.pure_metal_g = self.total_weight_g * self.purity_ratio
        super().save(*args, **kwargs)

# Updated Signal Handlers
@receiver([post_save, post_delete], sender=MetalItem)
def update_category_totals(sender, instance, **kwargs):
    """Update ModelCategory total when MetalItem saves/deletes"""
    category = instance.model_category
    
    # Fix aggregation: Sum total_weight_g * stock_qty for all items
    total = category.metal_items.aggregate(
        total_weight=Sum(
            F('total_weight_g') * F('stock_qty')
        )
    )['total_weight'] or Decimal(0)
    
    category.total_stock_weight_g = total
    category.save(update_fields=['total_stock_weight_g'])
    
    # Cascade to MetalType
    metal_type = category.metal_type
    metal_total = metal_type.model_categories.aggregate(
        total=Sum('total_stock_weight_g')
    )['total'] or Decimal(0)
    
    metal_type.total_stock_weight_g = metal_total
    metal_type.save(update_fields=['total_stock_weight_g'])

# apps.py remains same
class InventoryConfig(AppConfig):
    def ready(self):
        import inventory.signals


from django.db import models
from django.db.models import F, Sum
from django.utils import timezone
from decimal import Decimal
import uuid

class MetalItem(models.Model): 
    METAL_CHOICES = [
        ('GOLD', 'Gold'),
        ('SILVER', 'Silver'), 
        ('PLATINUM', 'Platinum'),
    ]
    model_category = models.ForeignKey('ModelCategory', on_delete=models.CASCADE)
    sku = models.CharField(max_length=50, unique=True)
    name = models.CharField(max_length=200)
    metal_type = models.CharField(max_length=10, choices=METAL_CHOICES)
    total_weight_g = models.DecimalField(max_digits=10, decimal_places=3)
    purity_ratio = models.DecimalField(max_digits=5, decimal_places=4)  # 0.9167 for 22K
    pure_metal_g = models.DecimalField(max_digits=10, decimal_places=3)
    stock_qty = models.IntegerField(default=0)
    
    def save(self, *args, **kwargs):
        self.pure_metal_g = self.total_weight_g * self.purity_ratio
        super().save(*args, **kwargs)

class Bill(models.Model):
    STATUS_CHOICES = [
        ('DRAFT', 'Draft'),
        ('PAID', 'Paid'),
        ('PARTIAL', 'Partial'),
        ('CANCELLED', 'Cancelled'),
    ]
    
    customer = models.ForeignKey('Customer', on_delete=models.PROTECT)
    bill_date = models.DateField(auto_now_add=True)
    bill_number = models.CharField(max_length=20, unique=True, blank=True)
    sub_total = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    making_charges = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    gst_amount = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    total_amount = models.DecimalField(max_digits=12, decimal_places=2)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='DRAFT')
    
    def generate_bill_number(self):
        """Auto-generate BILL-YYYY-XXX format"""
        year = timezone.now().strftime('%Y')
        last_bill = Bill.objects.filter(
            bill_number__startswith=f"BILL-{year}"
        ).order_by('-id').first()
        
        if last_bill:
            seq = int(last_bill.bill_number.split('-')[-1]) + 1
        else:
            seq = 1
        
        return f"BILL-{year}-{seq:03d}"
    
    def save(self, *args, **kwargs):
        if not self.bill_number:
            self.bill_number = self.generate_bill_number()
        
        self.total_amount = self.sub_total + self.making_charges + self.gst_amount
        super().save(*args, **kwargs)

class BillItem(models.Model):
    bill = models.ForeignKey(Bill, on_delete=models.CASCADE, related_name='items')
    metal_item = models.ForeignKey(MetalItem, on_delete=models.PROTECT)  # Generic metal
    quantity = models.IntegerField()
    rate_per_g = models.DecimalField(max_digits=10, decimal_places=2)  # Current market rate
    total_weight_g = models.DecimalField(max_digits=10, decimal_places=3)
    item_total = models.DecimalField(max_digits=12, decimal_places=2)
    
    def save(self, *args, **kwargs):
        self.total_weight_g = self.metal_item.total_weight_g * self.quantity
        self.item_total = (self.rate_per_g * self.metal_item.pure_metal_g * self.quantity)
        
        # Atomic stock deduction
        self.metal_item.stock_qty -= self.quantity
        self.metal_item.save(update_fields=['stock_qty'])
        
        super().save(*args, **kwargs)
