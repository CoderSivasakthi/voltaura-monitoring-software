import { ReactNode } from "react";
import { Activity } from "lucide-react";

export default function EmployeeLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen bg-navy-base w-full overflow-hidden">
      {/* Mobile-Friendly Top Bar */}
      <header className="h-16 border-b border-white/10 bg-navy-base/80 backdrop-blur-md flex items-center justify-center px-4 shrink-0 shadow-sm relative z-30">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-blue-accent" />
          <h1 className="text-xl font-bold tracking-tight text-white">VoltAura</h1>
          <span className="ml-1 text-xs px-2 py-0.5 rounded-full bg-blue-accent/20 text-blue-accent border border-blue-accent/30 font-medium tracking-wide">
            PORTAL
          </span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto relative z-10 p-4 pb-20">
        {children}
      </main>
      
      {/* Dynamic Background Elements */}
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-accent/5 blur-[100px] pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-teal-secondary/5 blur-[100px] pointer-events-none z-0" />
    </div>
  );
}
