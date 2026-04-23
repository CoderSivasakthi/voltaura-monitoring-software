"use client";

import { useState } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/ui/DataTable";
import { SlideOver } from "@/components/ui/SlideOver";
import { TrustScoreBadge } from "@/components/ui/TrustScoreBadge";
import { StatusPill } from "@/components/ui/StatusPill";
import { Search, Filter, Download, UserPlus, MoreHorizontal, MapPin, Map, Activity, ShieldBan } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

type Employee = {
  id: string;
  name: string;
  department: string;
  role: string;
  status: "checked-in" | "absent" | "late" | "remote";
  trustScore: number;
  lastSeen: string;
};

const mockData: Employee[] = [
  { id: "EMP-001", name: "Alex Chen", department: "Engineering", role: "Senior Developer", status: "checked-in", trustScore: 95, lastSeen: "2 mins ago" },
  { id: "EMP-002", name: "Sarah Miller", department: "Marketing", role: "Marketing Manager", status: "late", trustScore: 68, lastSeen: "45 mins ago" },
  { id: "EMP-003", name: "David Kim", department: "Sales", role: "Account Executive", status: "remote", trustScore: 82, lastSeen: "Active now" },
  { id: "EMP-004", name: "Emma Watson", department: "HR", role: "HR Analyst", status: "absent", trustScore: 45, lastSeen: "1 day ago" },
  { id: "EMP-005", name: "James Wilson", department: "Engineering", role: "DevOps Engineer", status: "checked-in", trustScore: 91, lastSeen: "10 mins ago" },
  { id: "EMP-006", name: "Linda Davis", department: "Finance", role: "Financial Controller", status: "checked-in", trustScore: 88, lastSeen: "1 hour ago" },
  { id: "EMP-007", name: "Michael Chang", department: "Engineering", role: "Frontend Developer", status: "remote", trustScore: 75, lastSeen: "Active now" },
];

export default function EmployeesPage() {
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);

  const columns: ColumnDef<Employee>[] = [
    {
      accessorKey: "name",
      header: "Employee Name",
      cell: ({ row }) => {
        const initials = row.original.name.split(' ').map(n => n[0]).join('');
        return (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-accent/20 flex items-center justify-center text-blue-accent font-bold text-xs ring-1 ring-blue-accent/30">
              {initials}
            </div>
            <div className="font-medium">{row.original.name}</div>
          </div>
        );
      },
      enableSorting: true,
    },
    {
      accessorKey: "department",
      header: "Department",
    },
    {
      accessorKey: "role",
      header: "Role",
      cell: ({ row }) => <span className="text-white/60">{row.original.role}</span>
    },
    {
      accessorKey: "trustScore",
      header: "Trust Score",
      cell: ({ row }) => <TrustScoreBadge score={row.original.trustScore} />
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => <StatusPill status={row.original.status as any} />
    },
    {
      accessorKey: "lastSeen",
      header: "Last Seen",
      cell: ({ row }) => <span className="font-mono text-sm text-white/50">{row.original.lastSeen}</span>
    },
    {
      id: "actions",
      cell: () => (
        <button className="p-1 text-white/40 hover:text-white transition-colors" onClick={(e) => e.stopPropagation()}>
          <MoreHorizontal className="w-5 h-5" />
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Employee Directory</h1>
          <p className="text-sm text-white/50">Manage workforce attendance, trust scores, and access.</p>
        </div>
        
        <div className="flex gap-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
            <input 
              type="text" 
              placeholder="Search by name or role..." 
              className="pl-9 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white focus:outline-none focus:ring-1 focus:ring-blue-accent/50 w-64"
            />
          </div>
          <button className="p-2 border border-white/10 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-colors">
            <Filter className="w-4 h-4" />
          </button>
          <button className="px-4 py-2 bg-blue-accent hover:bg-blue-accent/90 text-white text-sm font-medium rounded-lg flex items-center transition-colors">
            <UserPlus className="w-4 h-4 mr-2" /> Add Employee
          </button>
        </div>
      </div>

      {/* TanStack Table Wrapper */}
      <DataTable 
        columns={columns} 
        data={mockData} 
        onRowClick={(row) => setSelectedEmployee(row)}
      />

      {/* SlideOver for Employee Details */}
      <SlideOver
        isOpen={!!selectedEmployee}
        onClose={() => setSelectedEmployee(null)}
        title="Employee Profile"
      >
        {selectedEmployee && (
          <div className="space-y-6 pb-12">
            
            <div className="flex items-center gap-4 pb-6 border-b border-white/10">
              <div className="w-16 h-16 rounded-full bg-blue-accent/20 flex flex-shrink-0 items-center justify-center text-blue-accent text-2xl font-bold ring-2 ring-blue-accent/30 shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                {selectedEmployee.name.split(' ').map(n=>n[0]).join('')}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">{selectedEmployee.name}</h3>
                <p className="text-white/60">{selectedEmployee.role} • {selectedEmployee.department}</p>
                <div className="mt-2 flex gap-2">
                  <StatusPill status={selectedEmployee.status as any} />
                  <TrustScoreBadge score={selectedEmployee.trustScore} />
                </div>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-white/5 border border-white/10 rounded-lg">
                <span className="text-xs text-white/40 uppercase font-semibold tracking-wider">Device Model</span>
                <p className="text-sm font-medium text-white mt-1">iPhone 14 Pro Max</p>
              </div>
              <div className="p-3 bg-white/5 border border-white/10 rounded-lg">
                <span className="text-xs text-white/40 uppercase font-semibold tracking-wider">OS Version</span>
                <p className="text-sm font-medium text-white mt-1 font-mono">iOS 17.2.1</p>
              </div>
            </div>

            {/* Micro Chart (e.g. Trust Score Composition) */}
            <div className="p-4 border border-white/10 rounded-xl bg-white/5">
               <h4 className="font-semibold text-white mb-3 text-sm flex items-center">
                 <Activity className="w-4 h-4 mr-2 text-blue-accent" />
                 Trust Composition
               </h4>
               <div className="h-32 flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Location Verif', value: 80, fill: '#14B8A6' },
                          { name: 'Network Verif', value: 20, fill: '#3B82F6' },
                        ]}
                        innerRadius={30}
                        outerRadius={50}
                        dataKey="value"
                        stroke="none"
                        paddingAngle={5}
                      />
                    </PieChart>
                  </ResponsiveContainer>
               </div>
            </div>

            {/* Timeline */}
            <div>
              <h4 className="font-semibold text-white mb-4 text-sm flex items-center">
                <MapPin className="w-4 h-4 mr-2 text-teal-secondary" />
                Recent Location Events
              </h4>
              <div className="space-y-4 relative before:absolute before:inset-0 before:ml-2.5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-5 h-5 rounded-full bg-teal-secondary/20 border-2 border-teal-secondary shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_10px_rgba(20,184,166,0.3)]" />
                  <div className="ml-4 md:ml-0 md:w-[calc(50%-1.25rem)] md:group-even:text-right p-3 bg-white/5 rounded-lg border border-white/10 w-full">
                    <div className="text-sm font-medium text-white">Checked in at Office HQ</div>
                    <time className="block text-xs font-mono text-white/40 mt-1">Today, 08:45 AM</time>
                  </div>
                </div>
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                  <div className="flex items-center justify-center w-5 h-5 rounded-full bg-navy-base border-2 border-white/20 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2" />
                  <div className="ml-4 md:ml-0 md:w-[calc(50%-1.25rem)] md:group-odd:text-right p-3 bg-transparent w-full">
                    <div className="text-sm font-medium text-white/70">Left Home Fencing</div>
                    <time className="block text-xs font-mono text-white/40 mt-1">Today, 08:02 AM</time>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 flex gap-2">
              <button className="flex-1 py-2 bg-red-fraud/10 hover:bg-red-fraud/20 text-red-fraud border border-red-fraud/30 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                <ShieldBan className="w-4 h-4" /> Suspend
              </button>
              <button className="flex-1 py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-lg text-sm font-medium transition-colors">
                Full Report
              </button>
            </div>
            
          </div>
        )}
      </SlideOver>
    </div>
  );
}
