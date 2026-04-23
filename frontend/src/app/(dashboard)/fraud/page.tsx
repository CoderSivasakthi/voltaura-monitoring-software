"use client";

import { AlertTriangle, ShieldX, Smartphone, Wifi, Activity, CheckCircle2 } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";
import { TrustScoreBadge } from "@/components/ui/TrustScoreBadge";

const fraudTimelineData = [
  { day: 'Mon', spoofing: 4, vpn: 12, liveness: 2 },
  { day: 'Tue', spoofing: 3, vpn: 10, liveness: 1 },
  { day: 'Wed', spoofing: 7, vpn: 15, liveness: 4 },
  { day: 'Thu', spoofing: 2, vpn: 8, liveness: 0 },
  { day: 'Fri', spoofing: 9, vpn: 20, liveness: 5 },
  { day: 'Sat', spoofing: 1, vpn: 5, liveness: 1 },
  { day: 'Sun', spoofing: 0, vpn: 2, liveness: 0 },
];

export default function FraudDashboard() {
  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight text-red-fraud flex items-center">
            <ShieldX className="w-6 h-6 mr-3" /> Anti-Fraud Engine
          </h1>
          <p className="text-sm text-white/50">Analyze spoofing attempts, VPN anomalies, and biometric liveness failures.</p>
        </div>
        <button className="px-4 py-2 bg-red-fraud hover:bg-red-fraud/90 text-white text-sm font-medium rounded-lg flex items-center transition-colors shadow-lg shadow-red-fraud/20">
           Review All (14 Pending)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Timeline Chart */}
        <div className="glass-card p-6 lg:col-span-2 border-red-fraud/20 border">
          <h3 className="font-semibold text-white mb-4 flex items-center">
             <Activity className="w-5 h-5 mr-2 text-red-fraud" />
             Fraud Events Timeline (Last 7 Days)
          </h3>
          <div className="h-[300px]">
             <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={fraudTimelineData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                 <defs>
                   <linearGradient id="colorSpoof" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3}/>
                     <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                   </linearGradient>
                   <linearGradient id="colorVpn" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3}/>
                     <stop offset="95%" stopColor="#F59E0B" stopOpacity={0}/>
                   </linearGradient>
                 </defs>
                 <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                 <XAxis dataKey="day" stroke="rgba(255,255,255,0.4)" fontSize={12} tickLine={false} axisLine={false} />
                 <YAxis stroke="rgba(255,255,255,0.4)" fontSize={12} tickLine={false} axisLine={false} />
                 <Tooltip 
                    contentStyle={{ backgroundColor: '#0A0F1E', borderColor: 'rgba(239,68,68,0.2)', borderRadius: '8px' }}
                 />
                 <Area type="monotone" dataKey="vpn" stroke="#F59E0B" fillOpacity={1} fill="url(#colorVpn)" />
                 <Area type="monotone" dataKey="spoofing" stroke="#EF4444" fillOpacity={1} fill="url(#colorSpoof)" />
               </AreaChart>
             </ResponsiveContainer>
          </div>
        </div>

        {/* Action Panel */}
        <div className="space-y-4">
          <div className="glass-card p-5 bg-red-fraud/5 border-red-fraud/30">
            <h4 className="font-semibold text-red-fraud flex items-center mb-4">
              Critical Alert: GPS Spoofing
            </h4>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-red-fraud/20 flex items-center justify-center text-red-fraud font-bold ring-1 ring-red-fraud/50">
                EW
              </div>
              <div>
                <p className="text-white font-medium">Emma Watson</p>
                <p className="text-white/50 text-xs">Device: Unknown Emulator</p>
              </div>
            </div>
            <div className="space-y-2">
              <button className="w-full py-2 bg-red-fraud hover:bg-red-fraud/90 text-white rounded-lg text-sm font-medium transition-colors">
                Suspend Account
              </button>
              <button className="w-full py-2 border border-white/10 hover:bg-white/5 text-white rounded-lg text-sm font-medium transition-colors">
                Request Re-verification
              </button>
            </div>
          </div>
          
          <div className="glass-card p-5">
             <h4 className="font-semibold text-white mb-2">Automated Rules</h4>
             <ul className="text-sm text-white/60 space-y-2">
               <li className="flex justify-between items-center bg-white/5 p-2 rounded">
                  <span>Block Emulators</span> <CheckCircle2 className="w-4 h-4 text-teal-secondary" />
               </li>
               <li className="flex justify-between items-center bg-white/5 p-2 rounded">
                  <span>Require Biometrics</span> <CheckCircle2 className="w-4 h-4 text-teal-secondary" />
               </li>
             </ul>
          </div>
        </div>
      </div>

      {/* Employee Risk Heatmap Table */}
      <div className="glass-card p-0 overflow-hidden">
        <div className="p-5 border-b border-white/10 flex justify-between items-center">
            <h3 className="font-semibold text-white">Employee Risk Ledger</h3>
        </div>
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-black/20 text-white/40 uppercase text-xs">
             <tr>
               <th className="px-6 py-4 font-medium">Employee</th>
               <th className="px-6 py-4 font-medium">Risk Score</th>
               <th className="px-6 py-4 font-medium">Detected Anomalies</th>
               <th className="px-6 py-4 font-medium">Last Incident</th>
               <th className="px-6 py-4 font-medium text-right">Action</th>
             </tr>
          </thead>
          <tbody>
             <tr className="border-b border-white/5 bg-red-fraud/5 hover:bg-red-fraud/10">
               <td className="px-6 py-4 text-white font-medium">Emma Watson</td>
               <td className="px-6 py-4"><TrustScoreBadge score={45} /></td>
               <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <span className="px-2 border border-red-fraud/30 text-red-fraud text-xs rounded-md bg-red-fraud/10 flex items-center"><AlertTriangle className="w-3 h-3 mr-1"/> Spoofing</span>
                    <span className="px-2 border border-amber-warning/30 text-amber-warning text-xs rounded-md bg-amber-warning/10 flex items-center"><Wifi className="w-3 h-3 mr-1"/> VPN</span>
                  </div>
               </td>
               <td className="px-6 py-4 text-white/50 text-xs font-mono">Today, 09:12 AM</td>
               <td className="px-6 py-4 text-right">
                  <button className="text-red-fraud hover:text-white px-3 py-1 border border-red-fraud/30 rounded text-xs transition-colors">Review</button>
               </td>
             </tr>
             <tr className="border-b border-white/5 hover:bg-white/5">
               <td className="px-6 py-4 text-white font-medium">Sarah Miller</td>
               <td className="px-6 py-4"><TrustScoreBadge score={68} /></td>
               <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <span className="px-2 border border-amber-warning/30 text-amber-warning text-xs rounded-md bg-amber-warning/10 flex items-center"><Smartphone className="w-3 h-3 mr-1"/> Device Mismatch</span>
                  </div>
               </td>
               <td className="px-6 py-4 text-white/50 text-xs font-mono">Yesterday</td>
               <td className="px-6 py-4 text-right">
                  <button className="text-white/50 hover:text-white px-3 py-1 border border-white/10 rounded text-xs transition-colors">Review</button>
               </td>
             </tr>
          </tbody>
        </table>
      </div>

    </div>
  );
}
