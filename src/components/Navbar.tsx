// components/admin/Navbar.tsx
"use client";

import { useState } from "react";
import { Menu, Bell, Search, User as UserIcon } from "lucide-react";

interface NavbarProps {
  toggleSidebar: () => void;
  sidebarOpen: boolean;
}

export default function Navbar({ toggleSidebar, sidebarOpen }: NavbarProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header className="sticky top-0 z-30 flex h-[70px] w-full items-center justify-between border-b border-gray-200/50 bg-white/70 px-4 shadow-sm backdrop-blur-xl md:px-6">
      {/* Left Section */}
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="group rounded-full p-2 text-gray-700 transition-all duration-150 hover:-translate-y-0.5 hover:bg-white/50 md:hidden"
          aria-label="Toggle menu"
        >
          <Menu size={22} />
        </button>
        <h2 className="text-xl font-semibold tracking-tight text-gray-900 md:text-2xl">
          Dashboard
        </h2>
      </div>

      {/* Center - Search Bar (Desktop) */}
      <div className="hidden flex-1 max-w-md md:block px-8">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search schools, payments, modules..."
            className="h-10 w-full rounded-xl border border-gray-200/50 bg-white/40 pl-10 pr-4 text-sm text-gray-900 placeholder:text-gray-400 backdrop-blur-sm transition-all focus:border-primary-400 focus:outline-none focus:ring-1 focus:ring-primary-400/30"
          />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="group relative rounded-full p-2 transition-all duration-150 hover:-translate-y-0.5 hover:bg-white/50"
          >
            <Bell size={20} className="text-gray-700" />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#FF6B6B] ring-2 ring-white" />
          </button>

          {/* Dropdown Notifications */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-72 origin-top-right rounded-2xl bg-white/70 p-2 shadow-xl backdrop-blur-xl">
              <div className="p-2 text-sm font-medium text-gray-900">
                Notifications
              </div>
              <div className="border-t border-gray-200/50 p-3 text-center text-xs text-gray-500">
                No new notifications
              </div>
            </div>
          )}
        </div>

        {/* Profile Section */}
        <div className="flex cursor-pointer items-center gap-3 rounded-full bg-white/40 px-3 py-1.5 backdrop-blur-sm transition-all hover:bg-white/60">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 to-primary-600">
            <UserIcon size={16} className="text-white" />
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-gray-900">Admin User</p>
            <p className="text-xs text-primary-600">Super Admin</p>
          </div>
        </div>
      </div>
    </header>
  );
}
