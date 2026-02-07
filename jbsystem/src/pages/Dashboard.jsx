import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import {
  TrendingUp,
  ShoppingCart,
  Package,
  Wallet,
  AlertTriangle,
  Coins,
} from "lucide-react";
import WorkspaceLayout from "../layouts/Workspacelayout";

/* ---------- Dummy Analytics Data ---------- */

const salesData = [
  { day: "Mon", sales: 120000 },
  { day: "Tue", sales: 185000 },
  { day: "Wed", sales: 98000 },
  { day: "Thu", sales: 210000 },
  { day: "Fri", sales: 260000 },
  { day: "Sat", sales: 320000 },
];

const paymentData = [
  { name: "Cash", value: 35 },
  { name: "UPI", value: 45 },
  { name: "Card", value: 20 },
];

const metalData = [
  { metal: "Gold", value: 78 },
  { metal: "Silver", value: 15 },
  { metal: "Diamond", value: 7 },
];

const COLORS = ["#f97316", "#22c55e", "#3b82f6"];

export default function Dashboard() {
  return (
    <WorkspaceLayout>
      <main className="flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-100">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-semibold text-gray-800">
              Welcome, Admin
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              You have <span className="font-semibold">200+</span> orders today
            </p>
          </div>

          <div className="flex gap-3">
            <button className="px-4 py-2 bg-orange-500 text-white rounded-lg text-sm shadow">
              + New Bill
            </button>
            <button className="px-4 py-2 bg-white border rounded-lg text-sm">
              + Add Stock
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
          <StatCard title="Gold Rate" value="₹13,600/gm" icon={Coins} highlight/>
          <StatCard title="Silver Rate" value="₹600/gm" icon={Coins} />
          <StatCard title="Today Sales" value="₹4,85,000" icon={ShoppingCart}  />
          <StatCard title="Gold Stock" value="12,540 g" icon={Package} />
          <StatCard title="Cash Balance" value="₹1,20,450" icon={Wallet} />
          <StatCard title="GST Collected" value="₹36,500" icon={TrendingUp} />
        </div>

        {/* Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <Panel title="Weekly Sales Trend">
            <ChartContainer>
              <LineChart data={salesData}>
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="sales"
                  stroke="#f97316"
                  strokeWidth={3}
                />
              </LineChart>
            </ChartContainer>
          </Panel>

          <Panel title="Payment Methods">
            <ChartContainer>
              <PieChart>
                <Pie
                  data={paymentData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={80}
                  label
                >
                  {paymentData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ChartContainer>
          </Panel>

          <Panel title="Metal-wise Sales">
            <ChartContainer>
              <BarChart data={metalData}>
                <XAxis dataKey="metal" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#f97316" />
              </BarChart>
            </ChartContainer>
          </Panel>
        </div>

        {/* Alerts + Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Panel title="Low Stock Alerts">
            <AlertItem label="22K Gold Chain" />
            <AlertItem label="Silver Bracelet" />
            <AlertItem label="Diamond Ring" />
          </Panel>

          <Panel title="Quick POS Actions">
            <div className="grid grid-cols-2 gap-3">
              <ActionButton label="New Bill" />
              <ActionButton label="Scan Barcode" />
              <ActionButton label="Old Gold Exchange" />
              <ActionButton label="Add Customer" />
            </div>
          </Panel>

          <Panel title="Summary">
            <p className="text-sm text-gray-500 leading-relaxed">
              Sales, GST, and inventory analytics update in real time after
              each completed bill.
            </p>
          </Panel>
        </div>
      </main>
    </WorkspaceLayout>
  );
}

/* ---------- Reusable Components ---------- */

const StatCard = ({ title, value, icon: Icon, highlight }) => (
  <div
    className={`rounded-xl p-5 shadow flex items-center gap-4
      ${highlight ? "bg-orange-500 text-white" : "bg-white"}
    `}
  >
    <div
      className={`h-12 w-12 rounded-lg flex items-center justify-center
        ${highlight ? "bg-white/20" : "bg-orange-100 text-orange-500"}
      `}
    >
      <Icon size={22} />
    </div>
    <div>
      <p className={`text-sm ${highlight ? "text-white/80" : "text-gray-500"}`}>
        {title}
      </p>
      <p className="text-xl font-bold">{value}</p>
    </div>
  </div>
);

const Panel = ({ title, children }) => (
  <div className="bg-white rounded-xl shadow p-5">
    <h3 className="font-semibold mb-4 text-gray-800">{title}</h3>
    {children}
  </div>
);

const ChartContainer = ({ children }) => (
  <div className="h-56 w-full">
    <ResponsiveContainer width="100%" height="100%">
      {children}
    </ResponsiveContainer>
  </div>
);

const AlertItem = ({ label }) => (
  <div className="flex items-center gap-2 text-sm text-red-600 mb-2">
    <AlertTriangle size={16} />
    {label}
  </div>
);

const ActionButton = ({ label }) => (
  <button className="px-3 py-2 border rounded-lg text-sm hover:bg-gray-50">
    {label}
  </button>
);
