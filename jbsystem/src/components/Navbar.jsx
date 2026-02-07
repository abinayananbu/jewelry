import { Search, Bell, Settings, ChevronDown } from "lucide-react";

export default function Navbar() {
  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-6 shadow-sm">
      {/* Left: Brand / Page Title */}
      <div className="flex items-center gap-4">
        <div className="h-16 flex items-center px-6 font-bold text-xl text-orange-500">
          JBS
        </div>
      </div>

      {/* Center: Search */}
      <div className="relative w-[420px]">
        <Search
          className="absolute left-3 top-2.5 text-gray-400"
          size={16}
        />
        <input
          type="text"
          placeholder="Search product, barcode, invoice..."
          className="w-full pl-9 pr-4 py-2 rounded-lg border border-gray-200
                     text-sm bg-gray-50
                     focus:bg-white focus:outline-none
                     focus:ring-2 focus:ring-orange-400"
        />
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-5">
        {/* Notifications */}
        <div className="relative cursor-pointer">
          <Bell className="text-gray-600 hover:text-gray-800" />
          <span className="absolute -top-1 -right-1 h-2 w-2 bg-red-500 rounded-full" />
        </div>

        {/* Settings */}
        <Settings className="text-gray-600 hover:text-gray-800 cursor-pointer" />

        {/* Profile */}
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="h-8 w-8 rounded-full bg-orange-500 text-white
                          flex items-center justify-center text-sm font-semibold">
            A
          </div>
          <ChevronDown size={16} className="text-gray-500" />
        </div>
      </div>
    </header>
  );
}
