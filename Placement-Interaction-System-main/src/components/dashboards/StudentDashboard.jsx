import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import StudentProfile from "@/components/StudentProfile";
import NotificationCenter from "@/components/NotificationCenter";
import JobDetailsDialog from "@/components/JobDetailsDialog";
import ApplicationDialog from "@/components/ApplicationDialog";
import { storage } from "@/services/storage";
import { toast } from "sonner";
import {
  Search, MapPin, Clock, Building2, CheckCircle, XCircle,
  AlertCircle, BriefcaseIcon, Bookmark, BookOpen, TrendingUp, Calendar, Filter
} from "lucide-react";

const StatusBadge = ({ status }) => {
  const map = {
    pending: "db-badge-pending",
    approved: "db-badge-success",
    rejected: "db-badge-rejected",
  };
  return (
    <span className={map[status] || "db-badge-pending"}>
      {status === "pending" && <AlertCircle className="w-3 h-3" />}
      {status === "approved" && <CheckCircle className="w-3 h-3" />}
      {status === "rejected" && <XCircle className="w-3 h-3" />}
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

const StatCard = ({ label, value, color, icon: Icon }) => (
  <div className="db-stat-card" style={{ borderLeftColor: color }}>
    <div className="flex items-center justify-between">
      <div>
        <p className="text-xs mb-1" style={{ color: "var(--db-text-secondary)" }}>{label}</p>
        <p className="text-2xl font-bold" style={{ color: "var(--db-text-primary)" }}>{value}</p>
      </div>
      <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: `${color}18` }}>
        <Icon className="w-5 h-5" style={{ color }} />
      </div>
    </div>
  </div>
);


const StudentDashboard = ({ activeTab = "dashboard", onTabChange }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [applicationOpen, setApplicationOpen] = useState(false);
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    setJobs(storage.getJobs());
    setApplications(storage.getApplications());
    setCurrentUser(storage.getCurrentUser());
  }, []);

  const handleApply = (job) => { setSelectedJob(job); setApplicationOpen(true); };

  const onApplicationSubmit = (applicationData) => {
    try {
      storage.addApplication({
        ...applicationData,
        jobId: selectedJob.id,
        studentId: currentUser?.id || 999,
        studentName: currentUser?.name || "Demo Student",
        jobTitle: selectedJob.title,
        company: selectedJob.company,
      });
      setApplications(storage.getApplications());
      setApplicationOpen(false);
      toast.success("Application submitted successfully!");
    } catch (error) {
      toast.error(error.message);
    }
  };

  const filteredJobs = jobs.filter(j =>
    j.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    j.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  /* ─── Applications tab ─── */
  if (activeTab === "profile") return <StudentProfile />;
  if (activeTab === "notifications") return <NotificationCenter />;

  if (activeTab === "applications") return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold" style={{ color: "var(--db-text-primary)" }}>My Applications</h2>
      <div className="space-y-3">
        {applications.map(app => (
          <div key={app.id} className="db-card p-5">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold" style={{ color: "var(--db-text-primary)" }}>{app.position}</h3>
                <p className="text-sm text-primary font-medium mt-0.5">{app.company}</p>
                <p className="text-xs mt-2" style={{ color: "var(--db-text-muted)" }}>
                  Applied: {new Date(app.appliedDate).toLocaleDateString()}
                </p>
              </div>
              <StatusBadge status={app.status} />
            </div>
          </div>
        ))}
        {applications.length === 0 && (
          <div className="db-card p-10 text-center text-sm" style={{ color: "var(--db-text-muted)" }}>
            No applications yet. Start applying!
          </div>
        )}
      </div>
    </div>
  );


  /* ─── Dashboard tab ─── */
  const TEAL = "hsl(174 100% 27%)";
  const GREEN = "#10B981";
  const AMBER = "#F59E0B";

  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <div className="db-hero-banner">
        <div className="relative z-10">
          <h1 className="text-2xl font-bold text-white mb-1">
            Welcome back, {currentUser?.name?.split(" ")[0] || "Alex"}! 👋
          </h1>
          <p className="text-white/80 text-sm mb-4">
            Ready to find your dream job? Let's explore new opportunities.
          </p>
          <div className="flex flex-wrap gap-4 text-xs text-white/90">
            <span className="flex items-center gap-1.5"><BookOpen className="w-3.5 h-3.5" /> Computer Science Engineering</span>
            <span className="flex items-center gap-1.5"><TrendingUp className="w-3.5 h-3.5" /> CGPA: 8.5</span>
            <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> Final Year</span>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-white/5 -translate-y-20 translate-x-20" />
      </div>

      {/* KPI stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Applications" value={applications.length || 12} color={TEAL} icon={BriefcaseIcon} />
        <StatCard label="Interviews" value={3} color={GREEN} icon={CheckCircle} />
        <StatCard label="Pending" value={5} color={AMBER} icon={AlertCircle} />
        <StatCard label="Offers" value={1} color={GREEN} icon={TrendingUp} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Job listings */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold" style={{ color: "var(--db-text-primary)" }}>Available Jobs</h2>
            <button className="db-btn-outline text-xs py-1.5">
              <Filter className="w-3.5 h-3.5" /> Filter
            </button>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search jobs, companies, skills…"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border focus:outline-none focus:ring-2 focus:ring-primary/20"
              style={{ background: "var(--db-input-bg)", borderColor: "var(--db-input-border)", color: "var(--db-text-primary)" }}
            />

          </div>

          {/* Job cards */}
          <div className="space-y-3">
            {filteredJobs.map(job => (
              <div
                key={job.id}
                className="db-card-lift p-5"
                onClick={() => { setSelectedJob(job); setDetailsOpen(true); }}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "var(--db-nav-hover-bg)", border: "1px solid var(--db-card-border)" }}>
                      <Building2 className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm" style={{ color: "var(--db-text-primary)" }}>{job.title}</h3>
                      <p className="text-xs" style={{ color: "var(--db-text-muted)" }}>{job.company}</p>
                    </div>

                  </div>
                  <button
                    className="text-slate-400 hover:text-primary transition-colors p-1"
                    onClick={e => e.stopPropagation()}
                  >
                    <Bookmark className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-3">
                  <span className="db-badge-role"><MapPin className="w-3 h-3" />{job.location}</span>
                  <span className="db-badge-role"><BriefcaseIcon className="w-3 h-3" />{job.type}</span>
                  <span className="db-badge-role"><Clock className="w-3 h-3" />{job.salary}</span>
                </div>

                <div className="flex items-center justify-between pt-3" style={{ borderTop: "1px solid var(--db-divider)" }}>
                  <p className="text-xs" style={{ color: "var(--db-text-muted)" }}>
                    Posted {new Date(job.posted).toLocaleDateString()}
                  </p>
                  <button
                    className="db-btn-primary py-1.5 text-xs"
                    onClick={e => { e.stopPropagation(); handleApply(job); }}
                  >
                    Apply Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Application status sidebar */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold" style={{ color: "var(--db-text-primary)" }}>Recent Applications</h2>
            <button
              className="text-xs text-primary hover:underline"
              onClick={() => onTabChange && onTabChange("applications")}
            >
              View all
            </button>
          </div>

          <div className="space-y-3">
            {applications.slice(0, 4).map(app => (
              <div key={app.id} className="db-card p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate" style={{ color: "var(--db-text-primary)" }}>{app.position}</p>
                    <p className="text-xs truncate" style={{ color: "var(--db-text-secondary)" }}>{app.company}</p>
                    <p className="text-xs mt-1" style={{ color: "var(--db-text-muted)" }}>{app.lastUpdate}</p>
                  </div>
                  <StatusBadge status={app.status} />
                </div>
              </div>
            ))}
            {applications.length === 0 && (
              <div className="db-card p-6 text-center text-xs" style={{ color: "var(--db-text-muted)" }}>
                No applications yet.
              </div>
            )}
          </div>

          <button
            className="db-btn-outline w-full justify-center text-sm py-2"
            onClick={() => onTabChange && onTabChange("applications")}
          >
            View All Applications
          </button>
        </div>
      </div>

      <JobDetailsDialog
        job={selectedJob}
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
        onApply={job => { setSelectedJob(job); setApplicationOpen(true); }}
      />
      <ApplicationDialog
        job={selectedJob}
        open={applicationOpen}
        onOpenChange={setApplicationOpen}
        onSubmit={onApplicationSubmit}
      />
    </div>
  );
};

export default StudentDashboard;
