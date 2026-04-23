"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { 
  Activity, 
  LayoutDashboard, 
  Users, 
  CalendarDays, 
  MapPin, 
  ShieldAlert, 
  Bell, 
  Settings, 
  LogOut,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

const navigation = [
  { name: "Overview", group: true },
  { name: "Command Centre", href: "/dashboard", icon: LayoutDashboard },
  { name: "Workforce", group: true },
  { name: "Employees", href: "/employees", icon: Users },
  { name: "Attendance", href: "/attendance", icon: CalendarDays },
  { name: "Security", group: true },
  { name: "Locations & Fences", href: "/locations", icon: MapPin },
  { name: "Anti-Fraud Engine", href: "/fraud", icon: ShieldAlert },
  { name: "Config", group: true },
  { name: "Notifications", href: "/notifications", icon: Bell },
  { name: "Settings", href: "/settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <motion.aside
      initial={{ width: 260 }}
      animate={{ width: collapsed ? 80 : 260 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="h-screen bg-navy-base border-r border-white/10 flex flex-col justify-between sticky top-0"
    >
      <div>
        {/* Logo Area */}
        <div className="h-16 flex items-center px-4 border-b border-white/10 justify-between">
          <Link href="/dashboard" className="flex items-center gap-3 overflow-hidden">
            <div className="p-1.5 bg-blue-accent/20 rounded-lg flex-shrink-0">
              <Activity className="w-6 h-6 text-blue-accent" />
            </div>
            {!collapsed && (
              <motion.span 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                className="font-bold text-white text-lg tracking-tight whitespace-nowrap"
              >
                VoltAura
              </motion.span>
            )}
          </Link>
          <button 
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 rounded-md text-white/50 hover:text-white hover:bg-white/5 transition-colors absolute -right-3 top-4 bg-navy-base border border-white/10"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="p-4 space-y-1.5 overflow-y-auto">
          {navigation.map((item, index) => {
            if (item.group) {
              return !collapsed ? (
                <div key={index} className="px-3 pt-4 pb-1 text-xs font-semibold text-white/40 uppercase tracking-wider">
                  {item.name}
                </div>
              ) : <div key={index} className="pt-4" />; // Spacer when collapsed
            }

            const isActive = pathname === item.href;
            const Icon = item.icon!;

            return (
              <Link
                key={index}
                href={item.href!}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
                  isActive 
                    ? "bg-blue-accent/10 text-blue-accent shadow-[inset_2px_0_0_0_#3B82F6]" 
                    : "text-white/60 hover:text-white hover:bg-white/5"
                }`}
                title={collapsed ? item.name : undefined}
              >
                <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-blue-accent' : ''}`} />
                {!collapsed && (
                  <span className="font-medium whitespace-nowrap">{item.name}</span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* User Profile */}
      <div className="p-4 border-t border-white/10">
        <Link 
          href="/login"
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-white/60 hover:text-red-fraud hover:bg-red-fraud/10 transition-colors w-full"
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {!collapsed && <span className="font-medium whitespace-nowrap">Logout</span>}
        </Link>
      </div>
    </motion.aside>
  );
}
