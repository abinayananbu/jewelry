import { Plus, Phone, Eye } from "lucide-react";
import WorkspaceLayout from "../layouts/Workspacelayout";

export default function Customers() {
  return (
    <WorkspaceLayout>
      <main className="flex-1 overflow-y-auto p-6 bg-gray-100">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">
            Customers
          </h2>

          <button className="px-4 py-2 bg-orange-500 text-white rounded-lg text-sm shadow flex items-center gap-2">
            <Plus size={16} /> Add Customer
          </button>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-4 gap-6 mb-6">
          <SummaryCard title="Total Customers" value="1,248" />
          <SummaryCard title="Repeat Customers" value="412" />
          <SummaryCard title="Outstanding Balance" value="₹1,85,400" />
          <SummaryCard title="Top Customer Spend" value="₹12,40,000" />
        </div>

        {/* Customers Table */}
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="text-left px-4 py-3">Customer</th>
                <th className="text-left px-4 py-3">Mobile</th>
                <th className="text-left px-4 py-3">Total Purchase</th>
                <th className="text-left px-4 py-3">Last Visit</th>
                <th className="text-left px-4 py-3">Balance</th>
                <th className="text-left px-4 py-3">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y">
              <CustomerRow
                name="Ramesh Kumar"
                mobile="98765 43210"
                purchase="₹4,85,000"
                lastVisit="12 Feb 2026"
                balance="₹0"
              />
              <CustomerRow
                name="Suresh Patel"
                mobile="91234 56789"
                purchase="₹9,20,000"
                lastVisit="08 Feb 2026"
                balance="₹35,000"
                due
              />
              <CustomerRow
                name="Anitha Rao"
                mobile="99887 66554"
                purchase="₹2,15,000"
                lastVisit="01 Feb 2026"
                balance="₹0"
              />
            </tbody>
          </table>
        </div>
      </main>
    </WorkspaceLayout>
  );
}

/* ---------------- Components ---------------- */

const SummaryCard = ({ title, value }) => (
  <div className="bg-white rounded-xl shadow p-5">
    <p className="text-sm text-gray-500">{title}</p>
    <p className="text-xl font-bold mt-2">{value}</p>
  </div>
);

const CustomerRow = ({ name, mobile, purchase, lastVisit, balance, due }) => (
  <tr className="hover:bg-gray-50">
    <td className="px-4 py-3 font-medium">{name}</td>
    <td className="px-4 py-3 flex items-center gap-2">
      <Phone size={14} className="text-gray-400" />
      {mobile}
    </td>
    <td className="px-4 py-3">{purchase}</td>
    <td className="px-4 py-3">{lastVisit}</td>
    <td className="px-4 py-3">
      {due ? (
        <span className="text-red-600 font-medium">{balance}</span>
      ) : (
        <span className="text-green-600 font-medium">{balance}</span>
      )}
    </td>
    <td className="px-4 py-3">
      <button className="text-orange-500 text-sm flex items-center gap-1">
        <Eye size={14} /> View
      </button>
    </td>
  </tr>
);
