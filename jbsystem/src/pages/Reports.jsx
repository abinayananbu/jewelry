import {
  Calendar,
  Download,
  TrendingUp,
  IndianRupee,
  Receipt,
} from "lucide-react";
import WorkspaceLayout from "../layouts/Workspacelayout";

export default function Reports() {
  return (
    <WorkspaceLayout>
      <main className="flex-1 overflow-y-auto p-6 bg-gray-100">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">
            Reports & Analytics
          </h2>

          <div className="flex gap-3">
            <button className="px-4 py-2 bg-white border rounded-lg text-sm flex items-center gap-2">
              <Calendar size={16} /> Select Date
            </button>
            <button className="px-4 py-2 bg-orange-500 text-white rounded-lg text-sm flex items-center gap-2">
              <Download size={16} /> Export
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-4 gap-6 mb-6">
          <ReportCard
            title="Total Sales"
            value="₹48,98,078"
            icon={IndianRupee}
          />
          <ReportCard
            title="Total GST"
            value="₹3,65,500"
            icon={Receipt}
          />
          <ReportCard
            title="Total Bills"
            value="1,248"
            icon={TrendingUp}
          />
          <ReportCard
            title="Avg Bill Value"
            value="₹11,550"
            icon={IndianRupee}
          />
        </div>

        {/* Reports Tables */}
        <div className="grid grid-cols-2 gap-6">
          {/* Daily Sales */}
          <Panel title="Daily Sales Report">
            <ReportRow date="12 Feb 2026" bills="42" amount="₹4,85,000" />
            <ReportRow date="11 Feb 2026" bills="36" amount="₹3,92,500" />
            <ReportRow date="10 Feb 2026" bills="28" amount="₹3,10,000" />
          </Panel>

          {/* GST Breakdown */}
          <Panel title="GST Breakdown">
            <GSTRow label="CGST (1.5%)" value="₹1,82,750" />
            <GSTRow label="SGST (1.5%)" value="₹1,82,750" />
            <GSTRow label="IGST" value="₹0" />
          </Panel>
        </div>

        {/* Metal & Payment Reports */}
        <div className="grid grid-cols-2 gap-6 mt-6">
          <Panel title="Metal-wise Sales">
            <Row label="Gold" value="₹38,20,000" />
            <Row label="Silver" value="₹7,10,000" />
            <Row label="Diamond" value="₹3,68,078" />
          </Panel>

          <Panel title="Payment Mode Summary">
            <Row label="Cash" value="₹17,15,000" />
            <Row label="UPI" value="₹22,80,000" />
            <Row label="Card" value="₹8,03,078" />
          </Panel>
        </div>
      </main>
    </WorkspaceLayout>
  );
}

/* ---------------- Components ---------------- */

const ReportCard = ({ title, value, icon: Icon }) => (
  <div className="bg-white rounded-xl shadow p-5 flex items-center gap-4">
    <div className="h-10 w-10 bg-orange-100 text-orange-500 rounded-lg flex items-center justify-center">
      <Icon size={18} />
    </div>
    <div>
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-xl font-bold">{value}</p>
    </div>
  </div>
);

const Panel = ({ title, children }) => (
  <div className="bg-white rounded-xl shadow p-5">
    <h3 className="font-semibold mb-4">{title}</h3>
    <div className="space-y-2 text-sm">{children}</div>
  </div>
);

const ReportRow = ({ date, bills, amount }) => (
  <div className="flex justify-between">
    <span>{date}</span>
    <span>{bills} bills</span>
    <span className="font-medium">{amount}</span>
  </div>
);

const GSTRow = ({ label, value }) => (
  <div className="flex justify-between">
    <span className="text-gray-500">{label}</span>
    <span className="font-medium">{value}</span>
  </div>
);

const Row = ({ label, value }) => (
  <div className="flex justify-between">
    <span className="text-gray-500">{label}</span>
    <span className="font-medium">{value}</span>
  </div>
);
