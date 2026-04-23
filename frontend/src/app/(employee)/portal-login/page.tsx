"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { UserCircle, Lock, ArrowRight, Loader2, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function MobileLoginPage() {
  const router = useRouter();
  const [employeeId, setEmployeeId] = useState("");
  const [pin, setPin] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!employeeId || !pin) {
      setError("Please provide your Employee Email and Password/PIN");
      return;
    }
    setError("");
    setLoading(true);
    
    try {
      const response = await fetch("http://localhost:8090/api/v1/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: employeeId, // Mapping to email for the backend
          password: pin,
          deviceFingerprint: "mobile-portal-client",
          deviceName: "Web Browser",
          deviceOs: navigator.platform,
          appVersion: "1.0.0"
        })
      });

      const data = await response.json();
      
      if (response.ok && data.data?.accessToken) {
        // Store JWT token and employee info locally
        localStorage.setItem("authToken", data.data.accessToken);
        localStorage.setItem("refreshToken", data.data.refreshToken ?? "");
        localStorage.setItem("employeeId", data.data.employeeId ?? "");
        localStorage.setItem("employeeName", data.data.fullName ?? "");
        router.push("/verify"); // Redirect to check-in page
      } else {
        setError(data.message || "Invalid credentials. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setError("Unable to connect to Authentication Server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] w-full max-w-md mx-auto">
      <div className="glass-card w-full p-6 sm:p-8 relative overflow-hidden backdrop-blur-xl border-white/10 shadow-2xl rounded-2xl">
        <div className="absolute top-0 right-0 p-4">
          <ShieldCheck className="w-12 h-12 text-white/5" />
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-2">Employee Sign-In</h2>
          <p className="text-white/60 text-sm">Access your VoltAura field portal.</p>
        </div>

        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-6 p-3 rounded-lg border border-red-fraud/30 bg-red-fraud/10 text-red-fraud text-xs flex items-center gap-2"
            >
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleLogin} className="space-y-5 relative z-10">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-white/70 uppercase tracking-wider">Employee Email</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <UserCircle className="h-4 w-4 text-white/40" />
              </div>
              <input
                type="text"
                value={employeeId}
                onChange={(e) => setEmployeeId(e.target.value)}
                className="w-full pl-10 pr-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-teal-secondary/50 focus:border-teal-secondary transition-all"
                placeholder="admin@company.com"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-xs font-semibold text-white/70 uppercase tracking-wider">Secure Password</label>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-4 w-4 text-white/40" />
              </div>
              <input
                type="password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                className="w-full pl-10 pr-3 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-teal-secondary/50 focus:border-teal-secondary tracking-[0.3em] font-mono transition-all text-lg"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3 px-4 bg-gradient-to-r from-blue-accent to-teal-secondary hover:from-blue-accent/90 hover:to-teal-secondary/90 text-navy-base font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-[0_0_15px_rgba(20,184,166,0.3)] disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Verify Identity"}
            {!loading && <ArrowRight className="w-5 h-5" />}
          </button>
        </form>
      </div>

      <p className="mt-8 text-white/30 text-xs text-center max-w-xs">
        Your access activity and location coordinates are actively monitored strictly for compliance.
      </p>
    </div>
  );
}
