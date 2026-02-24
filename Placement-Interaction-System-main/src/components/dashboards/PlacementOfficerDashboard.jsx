import { useState } from "react";
import PlacementReports from "@/components/PlacementReports";
import DriveManagement from "@/components/DriveManagement";
import DriveDetailsDialog from "@/components/DriveDetailsDialog";
import InterviewScheduling from "@/components/InterviewScheduling";
import ShortlistManagement from "@/components/ShortlistManagement";
import CommunicationsCenter from "@/components/CommunicationsCenter";
import OfferManagement from "@/components/OfferManagement";
import {
  BarChart3, TrendingUp, Users, Building2, Calendar,
  Download, FileText, CheckCircle, Clock, AlertTriangle,
  Filter, Plus, Eye
} from "lucide-react";

const StatCard = ({ label, value, change, icon: Icon, color }) => (
  <div className="db-stat-card" style={{ borderLeftColor: color }}>
    <div className="flex items-center justify-between">
      <div>
        <p className="text-xs mb-1" style={{ color: "var(--db-text-muted)" }}>{label}</p>
        <p className="text-2xl font-bold" style={{ color: "var(--db-text-primary)" }}>{value}</p>
        {change && (
          <p className="text-xs font-medium mt-0.5" style={{ color }}>{change}</p>
        )}
      </div>
      <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: `${color}18` }}>
        <Icon className="w-5 h-5" style={{ color }} />
      </div>
    </div>
  </div>
);

const PlacementOfficerDashboard = ({ activeTab = "dashboard", onTabChange }) => {
  const [selectedDrive, setSelectedDrive] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const placementStats = [
    { label: "Total Placements", value: "127", change: "↑ +15%", icon: CheckCircle, color: "#059669" },
    { label: "Active Drives", value: "8", change: "↑ +2", icon: Calendar, color: "#0D9488" },
    { label: "Participating Companies", value: "24", change: "↑ +6", icon: Building2, color: "#0891B2" },
    { label: "Average Package", value: "₹8.2 LPA", change: "↑ +12%", icon: TrendingUp, color: "#D97706" },
  ];

  const upcomingDrives = [
    { id: 1, company: "Microsoft", role: "Software Engineer", date: "2024-01-20", time: "10:00 AM", venue: "Auditorium A", registered: 156, status: "confirmed" },
    { id: 2, company: "Amazon", role: "SDE Intern", date: "2024-01-22", time: "2:00 PM", venue: "Hall B", registered: 203, status: "confirmed" },
    { id: 3, company: "Google", role: "Product Manager", date: "2024-01-25", time: "11:00 AM", venue: "Conference Room", registered: 89, status: "pending" },
  ];

  const recentPlacements = [
    { id: 1, student: "Arjun Patel", company: "TCS", package: "₹7.5 LPA", date: "2024-01-15" },
    { id: 2, student: "Sneha Gupta", company: "Infosys", package: "₹6.8 LPA", date: "2024-01-14" },
    { id: 3, student: "Vikram Singh", company: "Wipro", package: "₹7.2 LPA", date: "2024-01-13" },
    { id: 4, student: "Meera Reddy", company: "Cognizant", package: "₹6.5 LPA", date: "2024-01-12" },
  ];

  const pendingTasks = [
    { id: 1, task: "Review student profiles for Microsoft drive", priority: "high", dueDate: "2024-01-18" },
    { id: 2, task: "Coordinate with Amazon HR for venue setup", priority: "medium", dueDate: "2024-01-19" },
    { id: 3, task: "Generate placement report for December", priority: "low", dueDate: "2024-01-20" },
    { id: 4, task: "Update company database", priority: "medium", dueDate: "2024-01-21" },
  ];

  const priorityBadge = (p) => ({
    high: "db-badge-rejected",
    medium: "db-badge-pending",
    low: "db-badge-success",
  }[p] || "db-badge-pending");

  if (activeTab === "reports") return <PlacementReports />;
  if (activeTab === "drives") return <DriveManagement />;
  if (activeTab === "interview-scheduling") return <InterviewScheduling />;
  if (activeTab === "shortlist") return <ShortlistManagement />;
  if (activeTab === "communications") return <CommunicationsCenter />;
  if (activeTab === "offers") return <OfferManagement />;

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="db-hero-banner">
        <div className="relative z-10">
          <h1 className="text-2xl font-bold text-white mb-1">Placement Officer Dashboard</h1>
          <p className="text-white/80 text-sm mb-4">
            Track records, manage drives, and facilitate employer-student interactions.
          </p>
          <div className="flex gap-3">
            <button
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white bg-white/15 hover:bg-white/25 border border-white/20 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" /> Schedule Drive
            </button>
            <button
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white bg-white/15 hover:bg-white/25 border border-white/20 transition-colors"
              onClick={() => onTabChange && onTabChange("reports")}
            >
              <FileText className="w-3.5 h-3.5" /> Generate Report
            </button>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-white/5 -translate-y-20 translate-x-20" />
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {placementStats.map((s, i) => <StatCard key={i} {...s} />)}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming drives */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold" style={{ color: "var(--db-text-primary)" }}>Upcoming Placement Drives</h2>
            <div className="flex gap-2">
              <button className="db-btn-outline text-xs py-1.5">
                <Calendar className="w-3.5 h-3.5" /> Calendar View
              </button>
              <button className="db-btn-primary text-xs py-1.5">
                <Plus className="w-3.5 h-3.5" /> Schedule
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {upcomingDrives.map(drive => (
              <div key={drive.id} className="db-card p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold" style={{ color: "var(--db-text-primary)" }}>{drive.company}</h3>
                      <span className={drive.status === "confirmed" ? "db-badge-success" : "db-badge-pending"}>
                        {drive.status}
                      </span>
                    </div>
                    <p className="text-sm text-primary font-medium mb-2">{drive.role}</p>
                    <div className="flex flex-wrap gap-4 text-xs" style={{ color: "var(--db-text-muted)" }}>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(drive.date).toLocaleDateString()} at {drive.time}
                      </span>
                      <span className="flex items-center gap-1">
                        <Building2 className="w-3 h-3" />{drive.venue}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-3 h-3" />{drive.registered} registered
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3" style={{ borderTop: "1px solid var(--db-divider)" }}>
                  <p className="text-xs" style={{ color: "var(--db-text-secondary)" }}>
                    <span className="font-semibold text-primary">{drive.registered}</span> students registered
                  </p>
                  <div className="flex gap-2">
                    <button className="db-btn-outline text-xs py-1.5"
                      onClick={() => { setSelectedDrive(drive); setDetailsOpen(true); }}>
                      <Eye className="w-3.5 h-3.5" /> View Details
                    </button>
                    <button className="db-btn-primary text-xs py-1.5">Manage</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pending tasks */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold" style={{ color: "var(--db-text-primary)" }}>Pending Tasks</h2>
          <div className="space-y-3">
            {pendingTasks.map(task => (
              <div key={task.id} className="db-card p-4">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex-shrink-0">
                    {task.priority === "high"
                      ? <AlertTriangle className="w-4 h-4 text-red-500" />
                      : <Clock className="w-4 h-4 text-amber-500" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm" style={{ color: "var(--db-text-secondary)" }}>{task.task}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className={priorityBadge(task.priority)}>{task.priority} priority</span>
                      <p className="text-xs" style={{ color: "var(--db-text-muted)" }}>Due: {new Date(task.dueDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button className="db-btn-outline w-full justify-center text-sm py-2">View All Tasks</button>
        </div>
      </div>

      {/* Recent placements table */}
      <div className="db-card overflow-hidden">
        <div className="flex items-center justify-between p-5" style={{ borderBottom: "1px solid var(--db-divider)" }}>
          <h2 className="text-lg font-bold" style={{ color: "var(--db-text-primary)" }}>Recent Placements</h2>
          <div className="flex gap-2">
            <button className="db-btn-outline text-xs py-1.5"><Filter className="w-3.5 h-3.5" /> Filter</button>
            <button className="db-btn-outline text-xs py-1.5"><Download className="w-3.5 h-3.5" /> Export</button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--db-divider)", background: "var(--db-muted, rgba(0,0,0,0.03))" }}>
                <th className="text-left py-3 px-5 text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--db-text-muted)" }}>Student</th>
                <th className="text-left py-3 px-5 text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--db-text-muted)" }}>Company</th>
                <th className="text-left py-3 px-5 text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--db-text-muted)" }}>Package</th>
                <th className="text-left py-3 px-5 text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--db-text-muted)" }}>Date</th>
                <th className="text-right py-3 px-5 text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--db-text-muted)" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {recentPlacements.map(p => (
                <tr key={p.id} className="transition-colors" style={{ borderBottom: "1px solid var(--db-divider)" }}
                  onMouseEnter={e => e.currentTarget.style.background = "var(--db-row-hover)"}
                  onMouseLeave={e => e.currentTarget.style.background = ""}>
                  <td className="py-3.5 px-5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                        style={{ background: "linear-gradient(135deg, hsl(174 100% 27%), hsl(187 71% 50%))" }}>
                        {p.student.split(" ").map(n => n[0]).join("")}
                      </div>
                      <span className="text-sm font-medium" style={{ color: "var(--db-text-primary)" }}>{p.student}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-5 text-sm font-medium text-primary">{p.company}</td>
                  <td className="py-3.5 px-5 text-sm font-semibold text-emerald-500">{p.package}</td>
                  <td className="py-3.5 px-5 text-sm" style={{ color: "var(--db-text-muted)" }}>{new Date(p.date).toLocaleDateString()}</td>
                  <td className="py-3.5 px-5 text-right">
                    <button className="p-1.5 rounded-lg transition-colors hover:bg-primary/10" style={{ color: "var(--db-text-muted)" }}
                      onMouseEnter={e => e.currentTarget.style.color = "hsl(var(--primary))"}
                      onMouseLeave={e => e.currentTarget.style.color = "var(--db-text-muted)"}>
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 text-center" style={{ borderTop: "1px solid var(--db-divider)" }}>
          <button className="db-btn-outline text-sm py-2 px-6">View All Placements</button>
        </div>
      </div>

      <DriveDetailsDialog drive={selectedDrive} open={detailsOpen} onOpenChange={setDetailsOpen} />
    </div>
  );
};

export default PlacementOfficerDashboard;
