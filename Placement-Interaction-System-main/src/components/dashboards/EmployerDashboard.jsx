import { useState, useEffect } from "react";
import JobPostForm from "@/components/JobPostForm";
import ApplicantManagement from "@/components/ApplicantManagement";
import JobDetailsDialog from "@/components/JobDetailsDialog";
import CandidateDetailsDialog from "@/components/CandidateDetailsDialog";
import { storage } from "@/services/storage";
import { toast } from "sonner";
import {
  Plus, Users, Eye, Clock, CheckCircle, Star,
  MapPin, Calendar, Download, Filter, Search, Trash2,
  BriefcaseIcon, TrendingUp, AlertCircle
} from "lucide-react";

const StatCard = ({ label, value, icon: Icon, color }) => (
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

const statusClass = (status) => {
  const map = {
    pending: "db-badge-pending",
    shortlisted: "db-badge-success",
    interviewed: "db-badge-info",
    rejected: "db-badge-rejected",
    active: "db-badge-success",
    closed: "db-badge-rejected",
  };
  return map[status] || "db-badge-pending";
};

const EmployerDashboard = ({ activeTab = "dashboard", onTabChange }) => {
  const [showJobForm, setShowJobForm] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [jobDetailsOpen, setJobDetailsOpen] = useState(false);
  const [candidateDetailsOpen, setCandidateDetailsOpen] = useState(false);
  const [jobs, setJobs] = useState([]);

  useEffect(() => { setJobs(storage.getJobs()); }, []);

  const handleDeleteJob = (jobId) => {
    if (confirm("Are you sure you want to delete this job?")) {
      storage.deleteJob(jobId);
      setJobs(storage.getJobs());
      toast.success("Job deleted successfully");
    }
  };

  const handlePostJob = (jobData) => {
    storage.addJob(jobData);
    setJobs(storage.getJobs());
    setShowJobForm(false);
    toast.success("Job posted successfully");
  };

  const candidates = [
    { id: 1, name: "Priya Sharma", position: "Senior Software Engineer", university: "IIT Delhi", gpa: "8.9", skills: ["React", "Node.js", "Python", "AWS"], status: "pending", resumeScore: 92 },
    { id: 2, name: "Rahul Kumar", position: "Senior Software Engineer", university: "NIT Trichy", gpa: "8.7", skills: ["Java", "Spring", "MySQL", "Docker"], status: "shortlisted", resumeScore: 88 },
    { id: 3, name: "Anjali Patel", position: "Product Manager", university: "BITS Pilani", gpa: "9.1", skills: ["Strategy", "Analytics", "Figma", "SQL"], status: "interviewed", resumeScore: 95 },
  ];

  if (showJobForm) return <JobPostForm onClose={() => setShowJobForm(false)} onSubmit={handlePostJob} />;
  if (activeTab === "applicants") return <ApplicantManagement />;
  if (activeTab === "post-job") return <JobPostForm onClose={() => onTabChange && onTabChange("dashboard")} onSubmit={handlePostJob} />;

  const CYAN = "#0891B2";
  const GREEN = "#059669";
  const AMBER = "#D97706";

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="db-hero-banner">
        <div className="relative z-10">
          <h1 className="text-2xl font-bold text-white mb-1">Employer Dashboard</h1>
          <p className="text-white/80 text-sm mb-4">Manage your job postings and connect with top talent.</p>
          <button className="db-btn-outline text-sm" onClick={() => setShowJobForm(true)}
            style={{ background: "rgba(255,255,255,0.15)", borderColor: "rgba(255,255,255,0.3)", color: "#fff" }}
          >
            <Plus className="w-4 h-4" /> Post New Job
          </button>
        </div>
        <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-white/5 -translate-y-20 translate-x-20" />
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Active Jobs" value={jobs.length || 8} color={CYAN} icon={Eye} />
        <StatCard label="Total Applications" value={247} color={GREEN} icon={Users} />
        <StatCard label="Shortlisted" value={43} color={AMBER} icon={CheckCircle} />
        <StatCard label="Hired" value={12} color={GREEN} icon={Star} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Job postings */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold" style={{ color: "var(--db-text-primary)" }}>Job Postings</h2>
            <div className="flex gap-2">
              <button className="db-btn-outline text-xs py-1.5"><Filter className="w-3.5 h-3.5" /> Filter</button>
              <button className="db-btn-primary text-xs py-1.5" onClick={() => setShowJobForm(true)}>
                <Plus className="w-3.5 h-3.5" /> New Job
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {jobs.map(job => (
              <div key={job.id} className="db-card p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold" style={{ color: "var(--db-text-primary)" }}>{job.title}</h3>
                      <span className={statusClass(job.status)}>{job.status}</span>
                    </div>
                    <p className="text-xs" style={{ color: "var(--db-text-secondary)" }}>{job.department}</p>
                    <div className="flex flex-wrap gap-3 text-xs mt-2" style={{ color: "var(--db-text-muted)" }}>
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{job.location}</span>
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />Posted: {new Date(job.posted).toLocaleDateString()}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />Ends: {new Date(job.deadline).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3" style={{ borderTop: "1px solid var(--db-divider)" }}>
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <p className="text-lg font-bold text-primary">{job.applications}</p>
                      <p className="text-xs" style={{ color: "var(--db-text-muted)" }}>Applicants</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold" style={{ color: "var(--db-text-secondary)" }}>{job.salary}</p>
                      <p className="text-xs" style={{ color: "var(--db-text-muted)" }}>Salary Range</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="db-btn-outline text-xs py-1.5"
                      onClick={() => { setSelectedJob(job); setJobDetailsOpen(true); }}>
                      <Eye className="w-3.5 h-3.5" /> View
                    </button>
                    <button className="db-btn-outline text-xs py-1.5 text-red-500 border-red-200 hover:border-red-400"
                      onClick={() => handleDeleteJob(job.id)}>
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    <button className="db-btn-primary text-xs py-1.5"
                      onClick={() => onTabChange && onTabChange("applicants")}>
                      Manage
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent candidates */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold" style={{ color: "var(--db-text-primary)" }}>Recent Candidates</h2>
            <button className="text-xs text-primary hover:underline"
              onClick={() => onTabChange && onTabChange("applicants")}>View all</button>
          </div>

          <div className="space-y-3">
            {candidates.map(c => (
              <div key={c.id} className="db-card p-4">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                    style={{ background: "linear-gradient(135deg, hsl(174 100% 27%), hsl(187 71% 50%))" }}>
                    {c.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate" style={{ color: "var(--db-text-primary)" }}>{c.name}</p>
                    <p className="text-xs truncate" style={{ color: "var(--db-text-secondary)" }}>{c.university}</p>
                    <div className="flex gap-1.5 mt-1">
                      <span className="db-badge-role">GPA: {c.gpa}</span>
                      <span className="db-badge-role">Score: {c.resumeScore}%</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1 mb-3">
                  {c.skills.slice(0, 3).map(s => (
                    <span key={s} className="db-badge-role">{s}</span>
                  ))}
                  {c.skills.length > 3 && <span className="db-badge-role">+{c.skills.length - 3}</span>}
                </div>

                <div className="flex items-center justify-between">
                  <span className={statusClass(c.status)}>{c.status}</span>
                  <div className="flex gap-1">
                    <button className="p-1.5 rounded-lg transition-colors hover:bg-primary/10"
                      style={{ color: "var(--db-text-muted)" }}
                      onMouseEnter={e => e.currentTarget.style.color = "hsl(var(--primary))"}
                      onMouseLeave={e => e.currentTarget.style.color = "var(--db-text-muted)"}>
                      <Download className="w-3.5 h-3.5" />
                    </button>
                    <button className="db-btn-outline text-xs py-1"
                      onClick={() => { setSelectedCandidate(c); setCandidateDetailsOpen(true); }}>
                      View
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className="db-btn-outline w-full justify-center text-sm py-2"
            onClick={() => onTabChange && onTabChange("applicants")}>
            View All Candidates
          </button>
        </div>
      </div>

      <JobDetailsDialog job={selectedJob} open={jobDetailsOpen} onOpenChange={setJobDetailsOpen} />
      <CandidateDetailsDialog candidate={selectedCandidate} open={candidateDetailsOpen} onOpenChange={setCandidateDetailsOpen} />
    </div>
  );
};

export default EmployerDashboard;
