"use client";

import { useState } from "react";
import { Download, Filter, MapPin, Building2, Calendar, FileText } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from "recharts";

// Mock Data for Bar Chart (Last 14 days)
const attendanceTrendData = Array.from({ length: 14 }).map((_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - (13 - i));
  const isWeekend = date.getDay() === 0 || date.getDay() === 6;
  
  const expected = 1250;
  // Lower attendance on weekends
  const actual = isWeekend ? Math.floor(expected * 0.1) : Math.floor(expected * (0.85 + Math.random() * 0.15));
  
  return {
    date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    expected,
    actual,
    rate: Math.round((actual / expected) * 100),
    isWeekend
  };
});

// Mock Data for Heatmap (3 months, ~90 days)
const generateHeatmapData = () => {
  const data = [];
  const today = new Date();
  const startDate = new Date();
  startDate.setDate(today.getDate() - 90);

  // Align start to the nearest Monday
  const day = startDate.getDay();
  const diff = startDate.getDate() - day + (day === 0 ? -6 : 1);
  startDate.setDate(diff);

  for (let i = 0; i < 91; i++) {
    const currentDate = new Date(startDate);
    currentDate.setDate(startDate.getDate() + i);
    const isWeekend = currentDate.getDay() === 0 || currentDate.getDay() === 6;
    
    let value = 0; // 0-4 scale for colors
    if (!isWeekend) {
      const rand = Math.random();
      if (rand > 0.9) value = 1; // Very low
      else if (rand > 0.7) value = 2; // Low
      else if (rand > 0.3) value = 3; // Good
      else value = 4; // Perfect
    }

    data.push({
      date: currentDate.toISOString().split('T')[0],
      value,
      isWeekend,
    });
  }
  return data;
};

const heatmapData = generateHeatmapData();

export default function AttendanceAnalytics() {
  return (
    <div className="space-y-6">
      
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Attendance Analytics</h1>
          <p className="text-sm text-white/50">Historical check-ins, trends, and expected vs actual headcount.</p>
        </div>
        
        <div className="flex gap-3">
          <div className="flex bg-navy-base/50 border border-white/10 rounded-lg overflow-hidden backdrop-blur-sm p-1 gap-1 h-10">
            <select className="bg-transparent text-white/80 text-sm pl-2 pr-6 outline-none hover:text-white cursor-pointer border-r border-white/10">
              <option value="all">All Departments</option>
              <option value="eng">Engineering</option>
              <option value="sales">Sales</option>
            </select>
            <select className="bg-transparent text-white/80 text-sm pl-2 pr-6 outline-none hover:text-white cursor-pointer border-r border-white/10">
              <option value="all">Global Locations</option>
              <option value="hq">London HQ</option>
              <option value="ny">NY Branch</option>
            </select>
            <button className="px-3 flex items-center text-white/60 hover:text-white text-sm transition-colors">
              <Calendar className="w-4 h-4 mr-2" /> Last 30 Days
            </button>
          </div>
          
          <button className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-sm font-medium rounded-lg flex items-center transition-colors">
            <Download className="w-4 h-4 mr-2" /> Export
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Trend Bar Chart */}
        <div className="glass-card p-6 lg:col-span-2 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-semibold text-white">Headcount Trends (vs Expected)</h3>
            <span className="text-sm text-blue-accent bg-blue-accent/10 px-3 py-1 rounded-full border border-blue-accent/20">
              Avg 94.2% Rate
            </span>
          </div>
          <div className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceTrendData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis 
                  dataKey="date" 
                  stroke="rgba(255,255,255,0.3)" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis 
                  stroke="rgba(255,255,255,0.3)" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <Tooltip
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ backgroundColor: '#0A0F1E', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Legend verticalAlign="top" height={36} iconType="circle" />
                <Bar dataKey="expected" name="Expected Headcount" fill="rgba(255,255,255,0.1)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="actual" name="Actual Check-ins" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Breakdown Stats */}
        <div className="space-y-4 lg:col-span-1">
          <div className="glass-card p-5 group hover:border-teal-secondary/50 transition-colors">
            <div className="flex justify-between items-center mb-2">
              <span className="text-white/60 font-medium text-sm">Highest Attendance</span>
              <Building2 className="w-4 h-4 text-teal-secondary" />
            </div>
            <div className="text-2xl font-bold text-white tracking-tight mb-1">Engineering Dept</div>
            <div className="text-sm font-mono text-teal-secondary">98.4% Average</div>
          </div>
          
          <div className="glass-card p-5 group hover:border-red-fraud/50 transition-colors">
            <div className="flex justify-between items-center mb-2">
              <span className="text-white/60 font-medium text-sm">Lowest Attendance</span>
              <MapPin className="w-4 h-4 text-red-fraud" />
            </div>
            <div className="text-2xl font-bold text-white tracking-tight mb-1">NY Branch (Sales)</div>
            <div className="text-sm font-mono text-red-fraud">81.2% Average</div>
          </div>

          <div className="glass-card p-5 bg-gradient-to-br from-blue-accent/10 to-transparent border-blue-accent/20">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-white">Generate Reports</h4>
              <FileText className="w-5 h-5 text-blue-accent" />
            </div>
            <p className="text-sm text-white/60 mb-4">Compile detailed PDF analytics for compliance and payroll verification.</p>
            <button className="w-full py-2 bg-blue-accent/20 hover:bg-blue-accent/30 text-blue-accent border border-blue-accent/50 rounded-lg text-sm font-medium transition-colors">
              Run Weekly Report
            </button>
          </div>
        </div>

      </div>

      {/* Calendar Heatmap */}
      <div className="glass-card p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-semibold text-white">Attendance Heatmap (Last 90 Days)</h3>
          <div className="flex items-center gap-2 text-xs text-white/50">
            <span>Low</span>
            <div className="flex gap-1">
               <div className="w-3 h-3 rounded bg-white/5 border border-white/10" />
               <div className="w-3 h-3 rounded bg-teal-secondary/20" />
               <div className="w-3 h-3 rounded bg-teal-secondary/40" />
               <div className="w-3 h-3 rounded bg-teal-secondary/70" />
               <div className="w-3 h-3 rounded bg-teal-secondary" />
            </div>
            <span>High</span>
          </div>
        </div>
        
        <div className="overflow-x-auto pb-4">
          <div className="min-w-[700px]">
            {/* Weekday Labels & Grid */}
            <div className="flex">
              <div className="w-8 flex flex-col justify-between text-[10px] text-white/30 pt-6 pb-2 pr-2">
                <span>Mon</span>
                <span>Wed</span>
                <span>Fri</span>
              </div>
              
              <div className="flex-1 grid grid-flow-col grid-rows-7 gap-1.5" style={{ gridAutoColumns: "min-content" }}>
                {heatmapData.map((day, i) => {
                  let colorClass = "bg-white/5 border border-white/5"; // value === 0 or weekend
                  if (!day.isWeekend) {
                    if (day.value === 1) colorClass = "bg-teal-secondary/20 border border-teal-secondary/10";
                    if (day.value === 2) colorClass = "bg-teal-secondary/40 border border-teal-secondary/20";
                    if (day.value === 3) colorClass = "bg-teal-secondary/70 border border-teal-secondary/30";
                    if (day.value === 4) colorClass = "bg-teal-secondary shadow-[0_0_8px_rgba(20,184,166,0.5)]";
                  }

                  return (
                    <div 
                      key={day.date}
                      title={`${day.date}: ${day.value > 0 ? ['Low','Moderate','Good','Perfect'][day.value-1] : 'No Data'}`}
                      className={`w-3.5 h-3.5 rounded-sm transition-colors ${colorClass}`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
