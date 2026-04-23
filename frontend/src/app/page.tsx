import Link from "next/link";
import { AlertTriangle, MapPin, Activity, Settings, Users, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center p-8 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] rounded-full bg-blue-accent/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-teal-secondary/10 blur-[100px]" />
      </div>

      <main className="z-10 flex flex-col items-center max-w-4xl w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-3 mb-6 rounded-2xl bg-white/5 border border-white/10 shadow-xl backdrop-blur-md">
            <Activity className="w-10 h-10 text-blue-accent animate-pulse" />
          </div>
          <h1 className="text-5xl font-bold tracking-tight mb-4 text-white">
            VoltAura <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-accent to-teal-secondary">WorkMonitor</span>
          </h1>
          <p className="text-xl text-white/60 font-mono">
            Enterprise Workforce Monitoring & Security Platform
          </p>
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl mb-12">
          {/* Login Card */}
          <Link href="/login" className="glass-card p-6 flex flex-col items-start group">
            <div className="p-3 rounded-lg bg-blue-accent/10 text-blue-accent mb-4 group-hover:bg-blue-accent group-hover:text-white transition-colors duration-300">
              <Users className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-semibold text-white mb-2 flex items-center w-full">
              Company Login
              <ArrowRight className="w-5 h-5 ml-auto opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
            </h2>
            <p className="text-white/50 text-sm">Access the admin portal to manage employees, geofences, and attendance records.</p>
          </Link>

          {/* Dashboard Preview Demo */}
          <Link href="/dashboard" className="glass-card p-6 flex flex-col items-start group">
            <div className="p-3 rounded-lg bg-teal-secondary/10 text-teal-secondary mb-4 group-hover:bg-teal-secondary group-hover:text-white transition-colors duration-300">
              <MapPin className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-semibold text-white mb-2 flex items-center w-full">
              Command Centre
              <ArrowRight className="w-5 h-5 ml-auto opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
            </h2>
            <p className="text-white/50 text-sm">View real-time attendance, heatmaps, and configure anti-fraud settings.</p>
          </Link>
        </div>

        {/* System Status Footer */}
        <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm text-white/60 backdrop-blur-sm">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-secondary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-teal-secondary"></span>
          </span>
          System Online • v1.0.0
        </div>
      </main>
    </div>
  );
}
