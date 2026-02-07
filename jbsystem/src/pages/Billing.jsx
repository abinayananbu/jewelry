import { useState } from "react";
import {
  Search,
  Trash2,
  CreditCard,
  Wallet,
  QrCode,
  User,
  Printer,
} from "lucide-react";
import WorkspaceLayout from "../layouts/Workspacelayout";

export default function Billing() {
  const [showExchange, setShowExchange] = useState(false);
  const [showInvoice, setShowInvoice] = useState(false);

  return (
    <WorkspaceLayout>
      <main className="flex-1 bg-gray-100 p-6">
        <div className="grid grid-cols-3 gap-6 h-full">

          {/* ================= LEFT: BILLING AREA ================= */}
          <div className="col-span-2 space-y-4">

            {/* Customer Selection */}
            <div className="bg-white rounded-xl shadow p-4 flex items-center gap-3">
              <User className="text-gray-400" />
              <input
                placeholder="Select customer (name / mobile)"
                className="flex-1 outline-none text-sm"
              />
              <button className="px-3 py-2 border rounded-lg text-sm">
                + Add Customer
              </button>
            </div>

            {/* Product Search */}
            <div className="bg-white rounded-xl shadow p-4 flex items-center gap-3">
              <Search className="text-gray-400" size={18} />
              <input
                placeholder="Scan barcode or search jewelry..."
                className="flex-1 outline-none text-sm"
              />
              <button className="px-3 py-2 bg-orange-500 text-white rounded-lg text-sm flex items-center gap-2">
                <QrCode size={16} /> Scan
              </button>
            </div>

            {/* Products */}
            <div className="grid grid-cols-3 gap-4">
              <ProductCard name="Gold Chain" price="₹2,15,000" />
              <ProductCard name="Diamond Ring" price="₹1,45,000" />
              <ProductCard name="Silver Bracelet" price="₹18,500" />
            </div>

            {/* Old Gold Exchange */}
            <div className="bg-white rounded-xl shadow p-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Old Gold Exchange</h3>
                <button
                  onClick={() => setShowExchange(!showExchange)}
                  className="text-sm text-orange-500"
                >
                  {showExchange ? "Remove" : "+ Add Exchange"}
                </button>
              </div>

              {showExchange && (
                <div className="grid grid-cols-3 gap-3 mt-3 text-sm">
                  <input placeholder="Weight (g)" className="border p-2 rounded" />
                  <input placeholder="Purity (22K)" className="border p-2 rounded" />
                  <input placeholder="Value ₹" className="border p-2 rounded" />
                </div>
              )}
            </div>
          </div>

          {/* ================= RIGHT: BILL SUMMARY ================= */}
          <div className="bg-white rounded-xl shadow p-5 flex flex-col">
            <h3 className="text-lg font-semibold mb-4">Bill Summary</h3>

            {/* Items */}
            <div className="flex-1 space-y-3">
              <BillItem name="Gold Chain" price="₹2,15,000" />
              <BillItem name="Diamond Ring" price="₹1,45,000" />
            </div>

            {/* Totals */}
            <div className="border-t pt-4 mt-4 space-y-2 text-sm">
              <Row label="Subtotal" value="₹3,60,000" />
              <Row label="Making Charges" value="₹12,500" />
              <Row label="GST (3%)" value="₹11,175" />
              <Row label="Old Gold Exchange" value="-₹45,000" />
              <Row label="Net Payable" value="₹3,38,675" bold />
            </div>

            {/* Split Payment */}
            <div className="mt-4 space-y-2">
              <h4 className="font-medium text-sm">Payment</h4>
              <div className="grid grid-cols-2 gap-2">
                <input placeholder="Cash ₹" className="border p-2 rounded text-sm" />
                <input placeholder="UPI ₹" className="border p-2 rounded text-sm" />
              </div>
            </div>

            {/* Actions */}
            <div className="mt-4 space-y-2">
              <button
                onClick={() => setShowInvoice(true)}
                className="w-full bg-orange-500 text-white py-3 rounded-lg flex items-center justify-center gap-2"
              >
                <CreditCard size={18} /> Complete Payment
              </button>
              <button className="w-full border py-3 rounded-lg flex items-center justify-center gap-2">
                <Wallet size={18} /> Save as Pending
              </button>
            </div>
          </div>
        </div>

        {/* ================= INVOICE PREVIEW ================= */}
        {showInvoice && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
            <div className="bg-white w-[420px] rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-4">Invoice Preview</h3>

              <div className="text-sm space-y-1">
                <p><b>Customer:</b> Ramesh Kumar</p>
                <p><b>Date:</b> Today</p>
                <hr className="my-2" />
                <p>Gold Chain — ₹2,15,000</p>
                <p>Diamond Ring — ₹1,45,000</p>
                <p>Old Gold Exchange — -₹45,000</p>
                <hr className="my-2" />
                <p className="font-semibold">Net: ₹3,38,675</p>
              </div>

              <div className="flex gap-2 mt-4">
                <button className="flex-1 bg-orange-500 text-white py-2 rounded-lg flex items-center justify-center gap-2">
                  <Printer size={16} /> Print
                </button>
                <button
                  onClick={() => setShowInvoice(false)}
                  className="flex-1 border py-2 rounded-lg"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </WorkspaceLayout>
  );
}

/* ---------------- Components ---------------- */

const ProductCard = ({ name, price }) => (
  <div className="bg-white rounded-xl shadow p-4 cursor-pointer hover:ring-2 hover:ring-orange-400">
    <h4 className="font-medium text-sm">{name}</h4>
    <p className="text-orange-500 font-semibold mt-2">{price}</p>
  </div>
);

const BillItem = ({ name, price }) => (
  <div className="flex justify-between items-center border rounded-lg p-3 text-sm">
    <span>{name}</span>
    <div className="flex gap-2 items-center">
      <span>{price}</span>
      <Trash2 size={16} className="text-red-500 cursor-pointer" />
    </div>
  </div>
);

const Row = ({ label, value, bold }) => (
  <div className={`flex justify-between ${bold && "font-semibold text-base"}`}>
    <span className="text-gray-500">{label}</span>
    <span>{value}</span>
  </div>
);
