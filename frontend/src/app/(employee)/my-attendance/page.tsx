"use client";

import { useState, useEffect, useCallback } from "react";
import { Calendar, Clock, MapPin, CheckCircle2, AlertTriangle, ArrowRight, Loader2, RefreshCw } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const API_BASE = "http://localhost:8090/api/v1";

type AttendanceRecord = {
  id: string;
  checkInTime: string;
  checkOutTime?: string;
  durationMinutes?: number;
  status: string;
  isLate: boolean;
  isFlagged: boolean;
  flagReason?: string;
  checkInLatitude?: number;
  checkInLongitude?: number;
  trustScoreSnapshot?: number;
};

function formatTime(iso: string | undefined): string {
  if (!iso) return "--:--";
  return new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  if (d.toDateString() === today.toDateString()) return "Today";
  if (d.toDateString() === yesterday.toDateString()) return "Yesterday";
  return d.toLocaleDateString([], { month: "short", day: "numeric" });
}

function formatDuration(minutes?: number): string {
  if (!minutes) return "-";
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

export default function MyAttendancePage() {
  const router = useRouter();
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [totalHours, setTotalHours] = useState(0);
  const [presentDays, setPresentDays] = useState(0);
  const [lateDays, setLateDays] = useState(0);

  const fetchHistory = useCallback(async () => {
    const token = localStorage.getItem("authToken");
    if (!token) {
      router.push("/portal-login");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const now = new Date();
      const from = new Date(now);
      from.setDate(from.getDate() - 30); // Last 30 days

      const res = await fetch(
        `${API_BASE}/attendance/history?from=${from.toISOString()}&to=${now.toISOString()}&page=0&size=30`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.status === 401) {
        localStorage.removeItem("authToken");
        router.push("/portal-login");
        return;
      }

      if (res.ok) {
        const data = await res.json();
        const list: AttendanceRecord[] = data.data?.content ?? [];
        setRecords(list);

        // Calculate stats
        const present = list.filter(r => r.status !== "ABSENT").length;
        const late = list.filter(r => r.isLate).length;
        const hours = list.reduce((sum, r) => sum + (r.durationMinutes ?? 0), 0);
        setPresentDays(present);
        setLateDays(late);
        setTotalHours(Math.round(hours / 60));
      } else {
        setError("Failed to load attendance history.");
      }
    } catch {
      // Fallback to local demo data if backend unavailable
      setError("Server unreachable – showing demo data.");
      const demo: AttendanceRecord[] = [
        { id: "d1", checkInTime: new Date().toISOString(), checkOutTime: new Date(Date.now() - 1000 * 60 * 480).toISOString(), durationMinutes: 480, status: "PRESENT", isLate: false, isFlagged: false, trustScoreSnapshot: 98.5 },
        { id: "d2", checkInTime: new Date(Date.now() - 86400000).toISOString(), durationMinutes: 460, status: "PRESENT", isLate: true, isFlagged: false, trustScoreSnapshot: 91.0 },
        { id: "d3", checkInTime: new Date(Date.now() - 86400000 * 2).toISOString(), durationMinutes: 495, status: "PRESENT", isLate: false, isFlagged: false, trustScoreSnapshot: 99.0 },
      ];
      setRecords(demo);
      setPresentDays(3);
      setTotalHours(24);
      setLateDays(1);
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  const attendanceRate = records.length > 0 ? Math.round((presentDays / records.length) * 100) : 0;

  return (
    <div className="w-full max-w-lg mx-auto flex flex-col gap-6 pb-28">

      {/* Header */}
      <div className="flex items-center justify-between pt-2">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">My Attendance</h2>
          <p className="text-sm text-white/50">Last 30 days — real-time data</p>
        </div>
        <button onClick={fetchHistory}
          className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors">
          <RefreshCw className={`w-5 h-5 text-white/60 ${loading ? "animate-spin" : ""}`} />
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-3">
        <div className="glass-card p-4 flex flex-col gap-1">
          <span className="text-white/40 text-[10px] font-semibold uppercase tracking-wider">Rate</span>
          <div className="flex items-baseline gap-0.5">
            <span className="text-2xl font-bold text-white">{loading ? "--" : attendanceRate}</span>
            <span className="text-sm text-white/50">%</span>
          </div>
          <div className={`text-[10px] font-medium ${attendanceRate >= 90 ? "text-teal-secondary" : attendanceRate >= 75 ? "text-orange-400" : "text-red-fraud"}`}>
            {attendanceRate >= 90 ? "On Track" : attendanceRate >= 75 ? "Below Avg" : "Low"}
          </div>
        </div>

        <div className="glass-card p-4 flex flex-col gap-1">
          <span className="text-white/40 text-[10px] font-semibold uppercase tracking-wider">Hours</span>
          <div className="flex items-baseline gap-0.5">
            <span className="text-2xl font-bold text-white">{loading ? "--" : totalHours}</span>
            <span className="text-sm text-white/50">hr</span>
          </div>
          <div className="text-[10px] text-blue-accent font-medium">{records.length} sessions</div>
        </div>

        <div className="glass-card p-4 flex flex-col gap-1">
          <span className="text-white/40 text-[10px] font-semibold uppercase tracking-wider">Late</span>
          <div className="flex items-baseline gap-0.5">
            <span className="text-2xl font-bold text-white">{loading ? "--" : lateDays}</span>
            <span className="text-sm text-white/50">×</span>
          </div>
          <div className={`text-[10px] font-medium ${lateDays === 0 ? "text-teal-secondary" : lateDays > 3 ? "text-red-fraud" : "text-orange-400"}`}>
            {lateDays === 0 ? "Perfect" : lateDays > 3 ? "Flagged" : "Minor"}
          </div>
        </div>
      </div>

      {/* Loading / Error state */}
      {loading && (
        <div className="flex flex-col items-center gap-3 py-12 text-white/40">
          <Loader2 className="w-8 h-8 animate-spin text-blue-accent" />
          <span className="text-sm">Loading your records...</span>
        </div>
      )}

      {!loading && error && (
        <div className="flex items-center gap-3 p-3 rounded-xl border border-orange-500/20 bg-orange-500/5 text-orange-400 text-xs">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          {error}
        </div>
      )}

      {/* Records list */}
      {!loading && records.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-white/90 text-sm">Recent Check-ins</h3>
            <span className="text-xs text-white/30">{records.length} records</span>
          </div>

          <div className="flex flex-col gap-3">
            {records.map((record) => (
              <div key={record.id}
                className="glass-card p-4 border-white/5 hover:bg-white/[0.03] transition-colors">

                {/* Row 1: Date + Status */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-white">{formatDate(record.checkInTime)}</span>
                    {record.status === "PRESENT" && !record.isLate && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-teal-secondary/10 text-teal-secondary border border-teal-secondary/20">Present</span>
                    )}
                    {record.isLate && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-orange-500/10 text-orange-400 border border-orange-500/20">Late</span>
                    )}
                    {record.status === "ABSENT" && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-red-fraud/10 text-red-fraud border border-red-fraud/20">Absent</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {record.isFlagged && <AlertTriangle className="w-4 h-4 text-orange-400" />}
                    {!record.isFlagged && record.status !== "ABSENT" && <CheckCircle2 className="w-4 h-4 text-teal-secondary/50" />}
                  </div>
                </div>

                {/* Row 2: Times + Duration */}
                <div className="grid grid-cols-2 gap-3 text-xs text-white/50">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3 h-3 opacity-50" />
                    <span>{formatTime(record.checkInTime)} → {record.checkOutTime ? formatTime(record.checkOutTime) : "Active"}</span>
                  </div>
                  <div className="flex items-center gap-1.5 justify-end">
                    <span className="text-white/40">Duration:</span>
                    <span className={record.durationMinutes ? "text-white/70" : "text-teal-secondary"}>{record.durationMinutes ? formatDuration(record.durationMinutes) : "In Progress"}</span>
                  </div>
                </div>

                {/* Trust score row */}
                {record.trustScoreSnapshot != null && (
                  <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between gap-2">
                    <span className="text-[10px] text-white/30 uppercase tracking-wider">Trust Score</span>
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-1 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${record.trustScoreSnapshot >= 90 ? "bg-teal-secondary" : record.trustScoreSnapshot >= 70 ? "bg-orange-400" : "bg-red-fraud"}`}
                          style={{ width: `${record.trustScoreSnapshot}%` }}
                        />
                      </div>
                      <span className={`text-[10px] font-bold ${record.trustScoreSnapshot >= 90 ? "text-teal-secondary" : record.trustScoreSnapshot >= 70 ? "text-orange-400" : "text-red-fraud"}`}>
                        {record.trustScoreSnapshot.toFixed(1)}
                      </span>
                    </div>
                  </div>
                )}

                {/* Flag reason */}
                {record.isFlagged && record.flagReason && (
                  <div className="mt-2 p-2 rounded-lg bg-orange-500/10 border border-orange-500/20 text-[10px] text-orange-400">
                    ⚠ {record.flagReason}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {!loading && records.length === 0 && !error && (
        <div className="flex flex-col items-center py-16 text-center gap-3">
          <Calendar className="w-12 h-12 text-white/10" />
          <p className="text-white/50 text-sm">No attendance records in the last 30 days.</p>
          <Link href="/verify" className="text-xs text-blue-accent hover:text-blue-accent/80 transition-colors">
            Start your first check-in →
          </Link>
        </div>
      )}

      {/* Fixed bottom action button */}
      <div className="fixed bottom-6 left-0 right-0 px-4 flex justify-center z-50">
        <Link
          href="/verify"
          className="w-full max-w-lg py-4 rounded-xl bg-gradient-to-r from-blue-accent to-teal-secondary text-navy-base font-bold shadow-[0_4px_30px_rgba(20,184,166,0.35)] flex items-center justify-center gap-2 hover:opacity-90 transition-opacity text-sm">
          Check In / Check Out
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </div>
  );
}
