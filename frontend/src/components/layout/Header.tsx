"use client";

import { usePathname } from "next/navigation";
import { Search, Bell, Moon, Sun, Menu } from "lucide-react";

export default function Header() {
  const pathname = usePathname();
  
  // Basic breadcrumb logic (for display purposes)
  const getPageTitle = () => {
    switch(pathname) {
      case '/dashboard': return 'Command Centre';
      case '/employees': return 'Employee Management';
      case '/attendance': return 'Attendance Analytics';
      case '/locations': return 'Geofence Manager';
      case '/fraud': return 'Anti-Fraud Engine';
      case '/notifications': return 'Notification Centre';
      case '/settings': return 'Company Settings';
      default: return 'VoltAura';
    }
  };

  return (
    <header className="h-16 border-b border-white/10 bg-navy-base/80 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-20">
      
      {/* Left: Breadcrumbs / Mobile Menu */}
      <div className="flex items-center gap-4">
        <button className="lg:hidden p-2 text-white/60 hover:text-white transition-colors">
          <Menu className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-semibold text-white tracking-tight">
          {getPageTitle()}
        </h1>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-4">
        {/* Global Search */}
        <div className="hidden md:flex relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-white/40" />
          </div>
          <input
            type="text"
            className="w-64 pl-10 pr-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-1 focus:ring-blue-accent/50 focus:border-blue-accent transition-all"
            placeholder="Search employees, alerts... (Cmd+K)"
          />
        </div>

        {/* Action Icons */}
        <div className="flex items-center gap-2 border-l border-white/10 pl-4">
          <button className="p-2 text-white/60 hover:text-white hover:bg-white/5 rounded-full transition-colors">
            <Sun className="w-5 h-5" />
          </button>
          
          <button className="p-2 text-white/60 hover:text-white hover:bg-white/5 rounded-full transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-fraud rounded-full border border-navy-base" />
          </button>

          {/* User Avatar */}
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-accent to-teal-secondary flex items-center justify-center text-sm font-bold text-white shadow-md ml-2 cursor-pointer border border-white/20">
            SA
          </div>
        </div>
      </div>
    </header>
  );
}
