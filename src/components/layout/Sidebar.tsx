// components/admin/Sidebar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FilePlus,
  Building2,
  IndianRupee,
  CreditCard,
  User,
  LogOut,
  X,
} from "lucide-react";

interface SidebarProps {
  mobile?: boolean;
  onClose?: () => void;
}

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, href: "/admin" },
  {
    name: "School Registration",
    icon: FilePlus,
    href: "/admin/school-registration",
  },
  { name: "School List", icon: Building2, href: "/admin/school-list" },
  { name: "Module Price", icon: IndianRupee, href: "/admin/module-price" },
  { name: "Payment History", icon: CreditCard, href: "/admin/payment-history" },
  { name: "Profile", icon: User, href: "/admin/profile" },
];

export default function Sidebar({ mobile, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={`flex h-full w-[260px] flex-col bg-white border-r border-gray-200 shadow-sm ${mobile ? "" : "rounded-r-2xl"}`}
    >
      {/* Logo Section */}
      <div className="flex items-center justify-between px-5 py-6 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500 shadow-sm">
            <span className="text-xl font-bold text-white">E</span>
          </div>
          <div>
            <h1 className="text-lg font-semibold text-gray-800">School ERP</h1>
            <p className="text-xs text-gray-500">Super Admin</p>
          </div>
        </div>
        {mobile && (
          <button onClick={onClose} className="rounded p-1 hover:bg-gray-100">
            <X size={20} className="text-gray-500" />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-6 space-y-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={mobile ? onClose : undefined}
              className={`
                flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all
                ${
                  isActive
                    ? "bg-emerald-50 text-emerald-700"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }
              `}
            >
              <Icon
                size={18}
                className={isActive ? "text-emerald-600" : "text-gray-400"}
              />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-gray-100">
        <button className="flex w-full items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-red-50 hover:text-red-600 transition-all">
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
