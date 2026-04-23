"use client";

import { Users, UserCheck, ShieldClose, AlertTriangle, ArrowUpRight, ArrowDownRight, Download, Send, Flag } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";

const KPICard = ({ title, value, icon: Icon, trend, trendValue, colorClass }: any) => (
  <div className="glass-card p-5 relative overflow-hidden group">
    <div className={`absolute top-0 right-0 w-24 h-24  opacity-10 rounded-bl-[100px] transition-transform duration-500 group-hover:scale-110 ${colorClass}`} />
    <div className="flex justify-between items-start mb-4">
      <div className="p-2 rounded-lg bg-white/5 border border-white/10">
        <Icon className={`w-5 h-5 ${colorClass.replace('bg-', 'text-')}`} />
      </div>
      {trend === 'up' ? (
        <span className="flex items-center text-teal-secondary text-sm font-medium"><ArrowUpRight className="w-4 h-4 mr-0.5" /> +{trendValue}%</span>
      ) : (
        <span className="flex items-center text-red-fraud text-sm font-medium"><ArrowDownRight className="w-4 h-4 mr-0.5" /> -{trendValue}%</span>
      )}
    </div>
    <div>
      <h3 className="text-white/60 text-sm font-medium mb-1">{title}</h3>
      <p className="text-3xl font-bold font-mono text-white tracking-tight">{value}</p>
    </div>
  </div>
);

const trustData = [
  { name: 'High Trust (80-100)', value: 850, color: '#14B8A6' },
  { name: 'Medium Trust (60-79)', value: 320, color: '#F59E0B' },
  { name: 'Critical Trust (<60)', value: 74, color: '#EF4444' },
];

const mockAlerts = [
  { id: 1, type: 'GPS Spoofing', user: 'Alex Chen', time: '2m ago', severity: 'high' },
  { id: 2, type: 'VPN Detected', user: 'Sarah Miller', time: '14m ago', severity: 'medium' },
  { id: 3, type: 'Geofence Breach', user: 'David Kim', time: '1h ago', severity: 'high' },
  { id: 4, type: 'Liveness Fail', user: 'Emma Watson', time: '3h ago', severity: 'medium' },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      
      {/* Quick Action Header Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-navy-base/50 p-4 rounded-xl border border-white/5 backdrop-blur-sm">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight">Today's Overview</h2>
          <p className="text-sm text-white/50">Live metrics from your organization.</p>
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white text-sm font-medium flex items-center transition-colors">
            <Download className="w-4 h-4 mr-2 text-white/60" /> Export CSV
          </button>
          <button className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white text-sm font-medium flex items-center transition-colors">
            <Send className="w-4 h-4 mr-2 text-white/60" /> Notify All
          </button>
          <button className="px-3 py-1.5 rounded-lg bg-blue-accent hover:bg-blue-accent/90 text-white text-sm font-medium flex items-center transition-colors shadow-lg shadow-blue-accent/20">
            <Flag className="w-4 h-4 mr-2" /> Flagged Reviews
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard title="Total Employees" value="1,244" icon={Users} trend="up" trendValue={2.4} colorClass="bg-blue-accent" />
        <KPICard title="Checked-In Today" value="1,180" icon={UserCheck} trend="up" trendValue={5.1} colorClass="bg-teal-secondary" />
        <KPICard title="Avg Trust Score" value="88/100" icon={ShieldClose} trend="down" trendValue={1.2} colorClass="bg-amber-warning" />
        <KPICard title="Active Fraud Alerts" value="12" icon={AlertTriangle} trend="up" trendValue={14} colorClass="bg-red-fraud" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Trust Score Distribution Chart */}
        <div className="glass-card p-5 lg:col-span-1 border border-white/10 flex flex-col">
          <h3 className="font-semibold text-white mb-4">Trust Score Distribution</h3>
          <div className="flex-1 min-h-[250px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={trustData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {trustData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0A0F1E', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
            {/* Inner text for donut */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-sm text-white/50">Average</span>
              <span className="text-3xl font-bold font-mono text-white tracking-tight">88</span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 mt-4 text-center">
             {trustData.map(d => (
               <div key={d.name} className="flex flex-col items-center">
                 <div className="w-3 h-3 rounded-full mb-1" style={{ backgroundColor: d.color }}></div>
                 <span className="text-xs text-white/50 leading-tight">{d.name.split(' ')[0]}</span>
                 <span className="font-mono text-sm font-bold text-white mt-1">{d.value}</span>
               </div>
             ))}
          </div>
        </div>

        {/* Live Attendance Ticker / Feed */}
        <div className="glass-card p-0 lg:col-span-2 border border-white/10 flex flex-col overflow-hidden">
          <div className="p-5 border-b border-white/10 flex justify-between items-center bg-white/[0.02]">
            <h3 className="font-semibold text-white flex items-center">
              <span className="relative flex h-2 w-2 mr-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-fraud opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-fraud"></span>
              </span>
              Real-Time Security Alerts Feed
            </h3>
            <span className="text-xs font-semibold px-2 py-1 bg-white/10 text-white/70 rounded-md">Last 24 Hours</span>
          </div>
          
          <div className="flex-1 overflow-y-auto p-2">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead>
                <tr className="text-white/40 uppercase text-xs tracking-wider border-b border-white/5">
                  <th className="px-4 py-3 font-medium">Alert Type</th>
                  <th className="px-4 py-3 font-medium">Employee</th>
                  <th className="px-4 py-3 font-medium">Time</th>
                  <th className="px-4 py-3 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {mockAlerts.map((alert) => (
                  <tr key={alert.id} className="border-b border-white/5 hover:bg-white/5 transition-colors group">
                    <td className="px-4 py-3">
                      <div className="flex items-center">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center mr-3 ${alert.severity === 'high' ? 'bg-red-fraud/10 text-red-fraud' : 'bg-amber-warning/10 text-amber-warning'}`}>
                          <AlertTriangle className="w-4 h-4" />
                        </div>
                        <span className="font-medium text-white">{alert.type}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-white/70">{alert.user}</td>
                    <td className="px-4 py-3 font-mono text-white/50">{alert.time}</td>
                    <td className="px-4 py-3 text-right">
                      <button className="text-xs font-medium px-3 py-1.5 rounded-md border border-white/10 text-white hover:bg-white/10 transition-colors opacity-0 group-hover:opacity-100">
                        Review
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <button className="w-full py-3 text-xs font-medium text-blue-accent hover:bg-blue-accent/10 border-t border-white/10 transition-colors">
            View All Security Alerts →
          </button>
        </div>
      </div>

    </div>
  );
}
