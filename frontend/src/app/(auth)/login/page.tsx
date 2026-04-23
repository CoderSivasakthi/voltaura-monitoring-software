import LoginForm from "@/components/auth/LoginForm";
import { Activity, Shield, MapPin, BadgeAlert } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen bg-navy-base w-full">
      {/* Left Brand Panel (Hidden on Mobile) */}
      <div className="hidden lg:flex w-1/2 relative bg-navy-base overflow-hidden flex-col justify-between p-12 border-r border-white/10">
        <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] rounded-full bg-blue-accent/10 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-teal-secondary/10 blur-[100px] pointer-events-none" />
        
        <div className="z-10 flex items-center gap-3">
          <div className="p-2 bg-blue-accent/20 rounded-xl backdrop-blur-md border border-blue-accent/30">
            <Activity className="w-8 h-8 text-blue-accent animate-pulse" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white">VoltAura</h1>
        </div>
        
        <div className="z-10 max-w-md">
          <h2 className="text-5xl font-bold text-white mb-6 leading-tight">
            Monitor, Secure, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-accent to-teal-secondary">
              and Empower
            </span>
          </h2>
          <p className="text-lg text-white/70 mb-12">
            The enterprise standard for geospatial workforce management. Ensure compliance, detect fraud, and maintain perfect operational oversight.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="p-2 rounded-lg bg-white/5 border border-white/10">
                <MapPin className="w-5 h-5 text-teal-secondary" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Dynamic Geofencing</h3>
                <p className="text-white/50 text-sm">Create and enforce multi-polygon boundaries.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-2 rounded-lg bg-white/5 border border-white/10">
                <BadgeAlert className="w-5 h-5 text-red-fraud" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Anti-Spoofing Engine</h3>
                <p className="text-white/50 text-sm">Real-time GPS virtualization detection algorithms.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-2 rounded-lg bg-white/5 border border-white/10">
                <Shield className="w-5 h-5 text-blue-accent" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Role-Based Access Control</h3>
                <p className="text-white/50 text-sm">Granular JWT permissions across all organizations.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="z-10 text-white/30 text-sm font-mono">
          © {new Date().getFullYear()} VoltAura Systems.
        </div>
      </div>

      {/* Right Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 relative z-10">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-accent/10 blur-[100px] pointer-events-none lg:hidden" />
        
        {/* Mobile Header */}
        <div className="absolute top-8 left-8 flex items-center gap-2 lg:hidden">
          <Activity className="w-6 h-6 text-blue-accent" />
          <span className="font-bold text-white tracking-tight">VoltAura</span>
        </div>
        
        <LoginForm />
      </div>
    </div>
  );
}
