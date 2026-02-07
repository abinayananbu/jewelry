import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  Receipt,
  Users,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  AlignJustify,
} from "lucide-react";

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`h-full bg-white border-r transition-all duration-300
        ${collapsed ? "w-20" : "w-64"}
      `}
    >
      {/* Logo + Collapse Button */}
      <div className="h-16 flex items-center justify-between px-4  ">
       {!collapsed && (
          <span className="font-bold text-lg text-gray-600">
           <AlignJustify size={18}/>
          </span>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 rounded-lg hover:bg-gray-100 "
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      {/* Menu */}
      <nav className="px-3 space-y-1 text-sm">
        <SidebarItem to="/" icon={LayoutDashboard} label="Dashboard" collapsed={collapsed} />
        <SidebarItem to="/inventory" icon={Package} label="Inventory" collapsed={collapsed} />
        <SidebarItem to="/billing" icon={Receipt} label="Billing / POS" collapsed={collapsed} />
        <SidebarItem to="/customers" icon={Users} label="Customers" collapsed={collapsed} />
        <SidebarItem to="/reports" icon={BarChart3} label="Reports" collapsed={collapsed} />
      </nav>
    </aside>
  );
}

/* ---------- Sidebar Item ---------- */

const SidebarItem = ({ to, icon: Icon, label, collapsed }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `group relative flex items-center gap-3 px-3 py-3 rounded-lg transition
        ${
          isActive
            ? "bg-orange-100 text-orange-600 font-medium"
            : "text-gray-600 hover:bg-gray-100"
        }`
      }
    >
      <Icon size={20} />

      {/* Label */}
      {!collapsed && <span>{label}</span>}

      {/* Tooltip (when collapsed) */}
      {collapsed && (
        <span
          className="absolute left-full ml-3 px-2 py-1 rounded-md text-xs
                     bg-gray-800 text-white opacity-0 group-hover:opacity-100
                     transition whitespace-nowrap z-50"
        >
          {label}
        </span>
      )}
    </NavLink>
  );
};
