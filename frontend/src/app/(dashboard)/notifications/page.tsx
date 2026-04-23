"use client";

import { Bell, Send, CheckCircle2, Clock, Mail, MessageSquare, Smartphone, FileText } from "lucide-react";
import { useState } from "react";

export default function NotificationsPage() {
  const [method, setMethod] = useState<'push'|'sms'|'email'>('push');

  return (
    <div className="space-y-6">
      
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight flex items-center">
          <Bell className="w-6 h-6 mr-3 text-teal-secondary" /> Notification Centre
        </h1>
        <p className="text-sm text-white/50">Broadcast critical alerts via FCM Push, Twilio SMS, or SendGrid Email.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        
        {/* Compose Form */}
        <div className="glass-card p-6">
          <h3 className="font-semibold text-white mb-6">Compose Message</h3>
          
          <div className="space-y-5">
            {/* Method Select */}
            <div>
              <label className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-2 block">Delivery Method</label>
              <div className="flex bg-white/5 border border-white/10 rounded-lg p-1 gap-1">
                <button 
                  onClick={() => setMethod('push')}
                  className={`flex-1 flex justify-center items-center py-2 text-sm rounded ${method === 'push' ? 'bg-teal-secondary text-navy-base font-bold' : 'text-white/60 hover:text-white'}`}
                >
                  <Smartphone className="w-4 h-4 mr-2" /> Push (App)
                </button>
                <button 
                  onClick={() => setMethod('sms')}
                  className={`flex-1 flex justify-center items-center py-2 text-sm rounded ${method === 'sms' ? 'bg-blue-accent text-white font-bold' : 'text-white/60 hover:text-white'}`}
                >
                  <MessageSquare className="w-4 h-4 mr-2" /> SMS 
                </button>
                <button 
                  onClick={() => setMethod('email')}
                  className={`flex-1 flex justify-center items-center py-2 text-sm rounded ${method === 'email' ? 'bg-white/90 text-navy-base font-bold' : 'text-white/60 hover:text-white'}`}
                >
                  <Mail className="w-4 h-4 mr-2" /> Email
                </button>
              </div>
            </div>

            {/* Target Select */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-2 block">Target Audience</label>
                <select className="w-full bg-white/5 border border-white/10 text-white rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-teal-secondary">
                  <option value="all">Everyone (Company-wide)</option>
                  <option value="dept-eng">Engineering Department</option>
                  <option value="dept-sales">Sales Department</option>
                  <option value="individual">Specific Employee...</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-2 block">Use Template</label>
                <select className="w-full bg-white/5 border border-white/10 text-white rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-teal-secondary">
                  <option value="none">-- Custom Message --</option>
                  <option value="policy">Policy Update Notice</option>
                  <option value="emergency">Office Emergency / Weather</option>
                  <option value="compliance">Compliance Reminder</option>
                </select>
              </div>
            </div>

            {/* Editor */}
            <div>
              <label className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-2 block">Message Content</label>
              <textarea 
                className="w-full h-32 bg-white/5 border border-white/10 text-white rounded-lg px-3 py-3 text-sm focus:outline-none focus:border-teal-secondary resize-none placeholder:text-white/30"
                placeholder="Type your broadcast message here..."
              />
            </div>

            <button className="w-full py-3 bg-teal-secondary hover:bg-teal-secondary/90 text-navy-base font-bold rounded-lg flex items-center justify-center transition-colors">
              <Send className="w-4 h-4 mr-2" /> Send Broadcast
            </button>
          </div>
        </div>

        {/* History Table */}
        <div className="glass-card p-0 flex flex-col h-full overflow-hidden">
          <div className="p-5 border-b border-white/10 flex justify-between items-center">
            <h3 className="font-semibold text-white">Broadcast History</h3>
          </div>
          <div className="flex-1 overflow-y-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-black/20 text-white/40 uppercase text-xs">
                <tr>
                  <th className="px-5 py-3 font-medium">Message</th>
                  <th className="px-5 py-3 font-medium">Target</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium text-right">Time</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-white/5 hover:bg-white/5">
                  <td className="px-5 py-4">
                     <div className="flex items-center">
                       <Smartphone className="w-4 h-4 text-white/40 mr-3" />
                       <span className="text-white font-medium max-w-[150px] truncate">Emergency Weather Alert</span>
                     </div>
                  </td>
                  <td className="px-5 py-4 text-white/70">Everyone</td>
                  <td className="px-5 py-4">
                     <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-teal-secondary/10 text-teal-secondary border border-teal-secondary/20 rounded text-xs">
                       <CheckCircle2 className="w-3 h-3" /> Delivered
                     </span>
                  </td>
                  <td className="px-5 py-4 text-right text-white/50 text-xs font-mono">10 mins ago</td>
                </tr>
                <tr className="border-b border-white/5 hover:bg-white/5">
                  <td className="px-5 py-4">
                     <div className="flex items-center">
                       <Mail className="w-4 h-4 text-white/40 mr-3" />
                       <span className="text-white font-medium max-w-[150px] truncate">Policy Q3 Update</span>
                     </div>
                  </td>
                  <td className="px-5 py-4 text-white/70">Engineering</td>
                  <td className="px-5 py-4">
                     <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-amber-warning/10 text-amber-warning border border-amber-warning/20 rounded text-xs">
                       <Clock className="w-3 h-3" /> Processing (45/120)
                     </span>
                  </td>
                  <td className="px-5 py-4 text-right text-white/50 text-xs font-mono">2 hours ago</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
