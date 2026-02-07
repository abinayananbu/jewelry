import {
  Plus,
  Barcode,
  Package,
  AlertTriangle,
} from "lucide-react";
import WorkspaceLayout from "../layouts/Workspacelayout";

export default function Inventory() {
  return (
    <WorkspaceLayout>
      <main className="flex-1 overflow-y-auto p-6 bg-gray-100">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">
            Inventory Management
          </h2>

          <div className="flex gap-3">
            <button className="px-4 py-2 bg-orange-500 text-white rounded-lg text-sm shadow flex items-center gap-2">
              <Plus size={16} /> Add Jewelry
            </button>
            <button className="px-4 py-2 bg-white border rounded-lg text-sm flex items-center gap-2">
              <Barcode size={16} /> Print Barcodes
            </button>
          </div>
        </div>

        {/* Inventory Summary */}
        <div className="grid grid-cols-4 gap-6 mb-6">
          <SummaryCard title="Gold Stock" value="12,540 g" />
          <SummaryCard title="Silver Stock" value="28,200 g" />
          <SummaryCard title="Diamond Stock" value="320 ct" />
          <SummaryCard title="Low Stock Items" value="5" alert />
        </div>

        {/* Inventory Table */}
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="text-left px-4 py-3">Product</th>
                <th className="text-left px-4 py-3">Category</th>
                <th className="text-left px-4 py-3">Purity</th>
                <th className="text-left px-4 py-3">Weight</th>
                <th className="text-left px-4 py-3">Barcode</th>
                <th className="text-left px-4 py-3">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y">
              <InventoryRow
                name="Gold Chain"
                category="Gold"
                purity="22K"
                weight="45.6 g"
                barcode="JB-G-001"
              />
              <InventoryRow
                name="Diamond Ring"
                category="Diamond"
                purity="VVS"
                weight="1.2 ct"
                barcode="JB-D-014"
              />
              <InventoryRow
                name="Silver Bracelet"
                category="Silver"
                purity="925"
                weight="120 g"
                barcode="JB-S-022"
                low
              />
            </tbody>
          </table>
        </div>
      </main>
    </WorkspaceLayout>
  );
}

/* ---------------- Components ---------------- */

const SummaryCard = ({ title, value, alert }) => (
  <div
    className={`rounded-xl p-5 shadow bg-white flex items-center gap-4
      ${alert && "border border-red-300"}
    `}
  >
    <div
      className={`h-10 w-10 rounded-lg flex items-center justify-center
        ${alert ? "bg-red-100 text-red-600" : "bg-orange-100 text-orange-500"}
      `}
    >
      {alert ? <AlertTriangle size={18} /> : <Package size={18} />}
    </div>
    <div>
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-xl font-bold">{value}</p>
    </div>
  </div>
);

const InventoryRow = ({ name, category, purity, weight, barcode, low }) => (
  <tr className="hover:bg-gray-50">
    <td className="px-4 py-3 font-medium">{name}</td>
    <td className="px-4 py-3">{category}</td>
    <td className="px-4 py-3">{purity}</td>
    <td className="px-4 py-3">{weight}</td>
    <td className="px-4 py-3 font-mono text-xs">{barcode}</td>
    <td className="px-4 py-3">
      {low ? (
        <span className="text-red-600 text-xs font-medium">Low Stock</span>
      ) : (
        <span className="text-green-600 text-xs font-medium">In Stock</span>
      )}
    </td>
  </tr>
);
