"use client";

import dynamic from "next/dynamic";
import { MapPin, Plus, List, Settings2 } from "lucide-react";

const InteractiveMap = dynamic(
  () => import("@/components/maps/MapComponent"),
  { ssr: false, loading: () => <div className="w-full h-full min-h-[500px] flex items-center justify-center bg-white/5 border border-white/10 rounded-xl animate-pulse"><MapPin className="w-8 h-8 text-white/20" /></div> }
);

export default function LocationsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Geofence Manager</h1>
          <p className="text-sm text-white/50">Define attendance zones and monitor real-time spatial data.</p>
        </div>
        
        <div className="flex gap-3">
          <button className="px-4 py-2 border border-white/10 hover:bg-white/5 text-white text-sm font-medium rounded-lg flex items-center transition-colors">
            <List className="w-4 h-4 mr-2" /> List View
          </button>
          <button className="px-4 py-2 bg-teal-secondary hover:bg-teal-secondary/90 text-navy-base text-sm font-bold rounded-lg flex items-center transition-colors">
            <Plus className="w-4 h-4 mr-2" /> Draw New Zone
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Sidebar Controls */}
        <div className="lg:col-span-1 space-y-4">
          <div className="glass-card p-5">
            <h3 className="font-semibold text-white mb-4 flex items-center">
              <Settings2 className="w-4 h-4 mr-2 text-teal-secondary" /> Active Fences
            </h3>
            <div className="space-y-3">
              <div className="p-3 border border-teal-secondary/30 bg-teal-secondary/10 rounded-lg">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-medium text-white text-sm">London HQ</span>
                  <span className="w-2 h-2 rounded-full bg-teal-secondary shadow-[0_0_5px_rgba(20,184,166,0.8)]"></span>
                </div>
                <div className="text-xs text-white/50">Radius: 500m • Strict Enforce</div>
              </div>
              <div className="p-3 border border-white/10 bg-white/5 rounded-lg">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-medium text-white text-sm">Industrial Sector</span>
                  <span className="w-2 h-2 rounded-full bg-blue-accent"></span>
                </div>
                <div className="text-xs text-white/50">Polygon • Warning Only</div>
              </div>
            </div>
          </div>
          
          <div className="glass-card p-5">
            <h3 className="font-semibold text-white mb-4">Location Logs</h3>
            <div className="space-y-3">
               <div className="text-sm flex justify-between border-b border-white/5 pb-2">
                 <span className="text-white/70">Alex Chen</span>
                 <span className="text-teal-secondary font-mono text-xs">Inside HQ</span>
               </div>
               <div className="text-sm flex justify-between border-b border-white/5 pb-2">
                 <span className="text-white/70">Sarah Miller</span>
                 <span className="text-red-fraud font-mono text-xs">Spoofed</span>
               </div>
               <div className="text-sm flex justify-between">
                 <span className="text-white/70">David Kim</span>
                 <span className="text-white/40 font-mono text-xs">Outside Zone</span>
               </div>
            </div>
          </div>
        </div>

        {/* Map Area */}
        <div className="lg:col-span-3 glass-card p-2 h-[600px]">
           <InteractiveMap />
        </div>
      </div>
    </div>
  );
}
