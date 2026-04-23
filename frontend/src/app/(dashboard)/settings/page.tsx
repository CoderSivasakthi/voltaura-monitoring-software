"use client";

import { Building, Upload, MapPin, Key, Shield, Bell, Save } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
         <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Company Settings</h1>
          <p className="text-sm text-white/50">Manage global configurations, API keys, and RBAC matrix.</p>
        </div>
        <button className="px-4 py-2 bg-blue-accent hover:bg-blue-accent/90 text-white font-medium rounded-lg flex items-center transition-colors">
          <Save className="w-4 h-4 mr-2" /> Save All Changes
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Left Col */}
        <div className="xl:col-span-2 space-y-6">
           
           {/* Section: Profile */}
           <div className="glass-card p-6">
              <h3 className="font-semibold text-white mb-6 flex items-center border-b border-white/10 pb-3">
                <Building className="w-5 h-5 mr-3 text-white/50" /> Company Profile
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                    <label className="text-xs font-semibold text-white/50 uppercase block mb-2">Company Name</label>
                    <input type="text" defaultValue="VoltAura Systems" className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white outline-none focus:border-blue-accent focus:ring-1 focus:ring-blue-accent/50" />
                 </div>
                 <div>
                    <label className="text-xs font-semibold text-white/50 uppercase block mb-2">Default Timezone</label>
                    <select className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white outline-none focus:border-blue-accent focus:ring-1 focus:ring-blue-accent/50">
                       <option value="GMT">Europe/London (GMT)</option>
                       <option value="EST">America/New_York (EST)</option>
                    </select>
                 </div>
                 <div className="md:col-span-2">
                    <label className="text-xs font-semibold text-white/50 uppercase block mb-2">Company Logo (S3 Bucket)</label>
                    <div className="flex items-center gap-4 p-4 border border-dashed border-white/20 rounded-lg bg-white/[0.02] hover:bg-white/5 transition-colors cursor-pointer">
                      <div className="w-12 h-12 rounded-lg bg-blue-accent/20 flex items-center justify-center border border-blue-accent/40">
                         <Upload className="w-5 h-5 text-blue-accent" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">Click to upload logo</p>
                        <p className="text-xs text-white/40">SVG, PNG, JPG (max 2MB)</p>
                      </div>
                    </div>
                 </div>
              </div>
           </div>

           {/* Section: Geofence Rules */}
           <div className="glass-card p-6">
              <h3 className="font-semibold text-white mb-6 flex items-center border-b border-white/10 pb-3">
                <MapPin className="w-5 h-5 mr-3 text-white/50" /> Geofencing & Fraud Tolerance
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                    <label className="text-xs font-semibold text-white/50 uppercase block mb-2">Default Check-in Radius (meters)</label>
                    <input type="number" defaultValue={500} className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white outline-none focus:border-blue-accent focus:ring-1 focus:ring-blue-accent/50" />
                 </div>
                 <div>
                    <label className="text-xs font-semibold text-white/50 uppercase block mb-2">Spoof Tolerance Action</label>
                    <select className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white outline-none focus:border-blue-accent focus:ring-1 focus:ring-blue-accent/50">
                       <option>Flag & Allow Check-in</option>
                       <option>Immediately Reject Check-in</option>
                       <option>Suspend Account Temporarily</option>
                    </select>
                 </div>
              </div>
           </div>

           {/* Section: RBAC Matrix */}
           <div className="glass-card p-0 overflow-hidden">
              <div className="p-6 border-b border-white/10">
                 <h3 className="font-semibold text-white flex items-center">
                   <Shield className="w-5 h-5 mr-3 text-white/50" /> Role-Based Access Control (RBAC)
                 </h3>
              </div>
              <div className="overflow-x-auto">
                 <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-black/20 text-white/40 uppercase text-[10px] tracking-wider">
                       <tr>
                          <th className="px-6 py-3 font-medium border-r border-white/5">Permission</th>
                          <th className="px-6 py-3 font-medium text-center border-r border-white/5">Superadmin</th>
                          <th className="px-6 py-3 font-medium text-center border-r border-white/5">HR Manager</th>
                          <th className="px-6 py-3 font-medium text-center">Employee</th>
                       </tr>
                    </thead>
                    <tbody className="text-white/80">
                       <tr className="border-b border-white/5 hover:bg-white/5">
                          <td className="px-6 py-3 border-r border-white/5">View Company Dashboard</td>
                          <td className="px-6 py-3 border-r border-white/5 text-center"><input type="checkbox" checked readOnly className="accent-blue-accent" /></td>
                          <td className="px-6 py-3 border-r border-white/5 text-center"><input type="checkbox" checked readOnly className="accent-blue-accent" /></td>
                          <td className="px-6 py-3 text-center"><input type="checkbox" disabled /></td>
                       </tr>
                       <tr className="border-b border-white/5 hover:bg-white/5">
                          <td className="px-6 py-3 border-r border-white/5">Create/Edit Geofences</td>
                          <td className="px-6 py-3 border-r border-white/5 text-center"><input type="checkbox" checked readOnly className="accent-blue-accent" /></td>
                          <td className="px-6 py-3 border-r border-white/5 text-center"><input type="checkbox" disabled /></td>
                          <td className="px-6 py-3 text-center"><input type="checkbox" disabled /></td>
                       </tr>
                       <tr className="border-b border-white/5 hover:bg-white/5">
                          <td className="px-6 py-3 border-r border-white/5">Manage Global Settings</td>
                          <td className="px-6 py-3 border-r border-white/5 text-center"><input type="checkbox" checked readOnly className="accent-blue-accent" /></td>
                          <td className="px-6 py-3 border-r border-white/5 text-center"><input type="checkbox" disabled /></td>
                          <td className="px-6 py-3 text-center"><input type="checkbox" disabled /></td>
                       </tr>
                    </tbody>
                 </table>
              </div>
           </div>

        </div>

        {/* Right Col */}
        <div className="space-y-6">
           
           {/* Section: API Keys */}
           <div className="glass-card p-6 border-red-fraud/30 border">
              <h3 className="font-semibold text-white mb-6 flex items-center border-b border-white/10 pb-3">
                <Key className="w-5 h-5 mr-3 text-red-fraud" /> API Key Management
              </h3>
              <div className="space-y-4">
                 <p className="text-sm text-white/60 mb-2">Use these keys to access the external Admin GraphQL API.</p>
                 <div className="bg-black/40 p-3 rounded-lg border border-white/10 font-mono text-xs text-white/50 break-all">
                    pk_live_51Mqwerty...zXcvbnm1234
                 </div>
                 <button className="w-full py-2 bg-red-fraud/10 hover:bg-red-fraud/20 text-red-fraud border border-red-fraud/30 rounded-lg text-sm font-medium transition-colors">
                    Revoke & Roll Keys
                 </button>
              </div>
           </div>

           {/* Section: Notifications */}
           <div className="glass-card p-6">
              <h3 className="font-semibold text-white mb-6 flex items-center border-b border-white/10 pb-3">
                <Bell className="w-5 h-5 mr-3 text-white/50" /> Alerts & Prefs
              </h3>
              <div className="space-y-4">
                 <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" checked readOnly className="w-4 h-4 accent-blue-accent bg-white/10 border-white/20 rounded" />
                    <span className="text-sm text-white">Email me on Critical Fraud</span>
                 </label>
                 <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" checked readOnly className="w-4 h-4 accent-blue-accent bg-white/10 border-white/20 rounded" />
                    <span className="text-sm text-white">Weekly Attendance Digest (Mon 9AM)</span>
                 </label>
                 <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 accent-blue-accent bg-white/10 border-white/20 rounded" />
                    <span className="text-sm text-white/60">Slack Webhook Alerts</span>
                 </label>
              </div>
           </div>

        </div>

      </div>

    </div>
  );
}
