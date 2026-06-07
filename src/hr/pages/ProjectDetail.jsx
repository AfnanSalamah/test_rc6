import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Users,
  Briefcase,
  ChevronRight,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  FileText,
} from "lucide-react";
import { projects, roles, candidates } from "../data/mockData";
import { Card, CardContent, CardHeader } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { StarRating } from "../components/ui/StarRating";

const statusIcon = {
  Active: TrendingUp,
  Completed: CheckCircle,
  "On Hold": AlertCircle,
};

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center h-96 gap-4">
        <p className="text-slate-500 text-lg">Project not found.</p>
        <button
          onClick={() => navigate("/hr/projects")}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm"
          style={{ background: "linear-gradient(135deg, #0A4174, #4E8EA2)" }}
        >
          <ArrowLeft size={15} /> Back to Projects
        </button>
      </div>
    );
  }

  const projectRoles = roles.filter((r) => r.projectId === project.id);
  const projectCandidates = candidates.filter((c) =>
    projectRoles.some((r) => r.id === c.roleId),
  );
  const StatusIcon = statusIcon[project.status] ?? TrendingUp;

  return (
    <div className="space-y-6">
      {/* Back */}
      <button
        onClick={() => navigate("/hr/projects")}
        className="flex items-center gap-2 text-sm transition-colors"
        style={{ color: "#49769F" }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "#0A4174")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "#49769F")}
      >
        <ArrowLeft size={15} /> Back to Hiring Projects
      </button>

      {/* Hero banner */}
      <div
        className="rounded-2xl p-6 text-white"
        style={{
          background:
            "linear-gradient(135deg, #001D39 0%, #0A4174 60%, #4E8EA2 100%)",
        }}
      >
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Badge label={project.status} />
              <Badge label={project.priority} />
            </div>
            <h1 className="text-2xl font-bold">{project.name}</h1>
            <p className="text-blue-200 mt-1">
              {project.client} · {project.department}
            </p>
            <p className="text-blue-100 text-sm mt-3 max-w-2xl leading-relaxed">
              {project.description}
            </p>
          </div>
          <div className="text-right">
            <p className="text-blue-300 text-xs mb-1">Overall Progress</p>
            <p className="text-4xl font-bold">{project.progress}%</p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-5">
          <div className="h-2 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${project.progress}%`,
                background: "linear-gradient(90deg, #7BBDE8, #BDD8E9)",
              }}
            />
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-5">
          {[
            { icon: Briefcase, label: "Roles", value: project.roles },
            { icon: Users, label: "Candidates", value: project.candidates },
            { icon: MapPin, label: "Location", value: project.location },
            { icon: Calendar, label: "Timeline", value: project.timeline },
          ].map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="bg-white/10 rounded-xl px-4 py-3 backdrop-blur-sm"
            >
              <div className="flex items-center gap-2 mb-1">
                <Icon size={13} className="text-blue-300" />
                <span className="text-xs text-blue-300">{label}</span>
              </div>
              <p className="text-sm font-semibold text-white truncate">
                {value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left col */}
        <div className="lg:col-span-2 space-y-5">
          {/* Roles table */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <h2 className="font-semibold text-slate-800">
                Job Roles ({projectRoles.length})
              </h2>
              <button
                onClick={() => navigate("/hr/roles")}
                className="text-xs px-3 py-1.5 rounded-lg text-white transition-opacity hover:opacity-80"
                style={{ background: "#4E8EA2" }}
              >
                Manage Roles
              </button>
            </CardHeader>
            <CardContent className="p-0">
              {projectRoles.length === 0 ? (
                <div className="py-10 text-center text-slate-400 text-sm">
                  No roles assigned yet.
                </div>
              ) : (
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-100">
                      {[
                        "Role",
                        "Positions",
                        "Contract",
                        "Deadline",
                        "Status",
                        "",
                      ].map((h) => (
                        <th
                          key={h}
                          className="px-5 py-3 text-left text-xs font-medium text-slate-400 uppercase"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {projectRoles.map((role) => (
                      <tr
                        key={role.id}
                        className="border-b border-slate-50 transition-colors group"
                        style={{ cursor: "pointer" }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.background = "#EFF6FF")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.background = "")
                        }
                        onClick={() => navigate(`/hr/roles/${role.id}`)}
                      >
                        <td className="px-5 py-3">
                          <p className="text-sm font-medium text-slate-800 group-hover:text-blue-700 transition-colors">
                            {role.title}
                          </p>
                          <p className="text-xs text-slate-400 mt-0.5">
                            {role.location}
                          </p>
                        </td>
                        <td className="px-5 py-3 text-sm text-slate-600 text-center font-semibold">
                          {role.openPositions}
                        </td>
                        <td className="px-5 py-3 text-sm text-slate-600">
                          {role.contractType}
                        </td>
                        <td className="px-5 py-3 text-sm text-slate-600">
                          {role.deadline}
                        </td>
                        <td className="px-5 py-3">
                          <Badge label={role.status} />
                        </td>
                        <td className="px-5 py-3 text-slate-300 group-hover:text-blue-400 transition-colors">
                          <ChevronRight size={15} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </CardContent>
          </Card>

          {/* Candidates table */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <h2 className="font-semibold text-slate-800">
                Candidates ({projectCandidates.length})
              </h2>
              <button
                onClick={() => navigate("/hr/candidates")}
                className="text-xs px-3 py-1.5 rounded-lg text-white transition-opacity hover:opacity-80"
                style={{ background: "#4E8EA2" }}
              >
                View All
              </button>
            </CardHeader>
            <CardContent className="p-0">
              {projectCandidates.length === 0 ? (
                <div className="py-10 text-center text-slate-400 text-sm">
                  No candidates yet.
                </div>
              ) : (
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-100">
                      {["Candidate", "Role", "Stage", "Rating"].map((h) => (
                        <th
                          key={h}
                          className="px-5 py-3 text-left text-xs font-medium text-slate-400 uppercase"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {projectCandidates.slice(0, 8).map((c) => {
                      const role = projectRoles.find((r) => r.id === c.roleId);
                      return (
                        <tr
                          key={c.id}
                          className="border-b border-slate-50 transition-colors group"
                          style={{ cursor: "pointer" }}
                          onMouseEnter={(e) =>
                            (e.currentTarget.style.background = "#EFF6FF")
                          }
                          onMouseLeave={(e) =>
                            (e.currentTarget.style.background = "")
                          }
                          onClick={() => navigate("/hr/candidates")}
                        >
                          <td className="px-5 py-3">
                            <div className="flex items-center gap-2">
                              <div
                                className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                                style={{
                                  background:
                                    "linear-gradient(135deg, #0A4174, #4E8EA2)",
                                }}
                              >
                                {c.name.charAt(0)}
                              </div>
                              <div>
                                <p className="text-sm font-medium text-slate-800 group-hover:text-blue-700 transition-colors">
                                  {c.name}
                                </p>
                                <p className="text-xs text-slate-400">
                                  {c.location}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="px-5 py-3 text-xs text-slate-500 max-w-[140px]">
                            <span className="truncate block">
                              {role?.title ?? "—"}
                            </span>
                          </td>
                          <td className="px-5 py-3">
                            <Badge label={c.status} />
                          </td>
                          <td className="px-5 py-3">
                            <StarRating rating={c.rating} />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right sidebar */}
        <div className="space-y-5">
          {/* Hiring funnel */}
          <Card>
            <CardHeader>
              <h2 className="font-semibold text-slate-800">Hiring Funnel</h2>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                {
                  label: "Total Candidates",
                  count: projectCandidates.length,
                  color: "#7BBDE8",
                },
                {
                  label: "Shortlisted",
                  count: projectCandidates.filter(
                    (c) => c.status === "Shortlisted",
                  ).length,
                  color: "#4E8EA2",
                },
                {
                  label: "Interviewed",
                  count: projectCandidates.filter((c) =>
                    ["Interviewed", "Interview Scheduled"].includes(c.status),
                  ).length,
                  color: "#49769F",
                },
                {
                  label: "Offered",
                  count: projectCandidates.filter((c) =>
                    ["Offer Drafted", "Contract Sent"].includes(c.status),
                  ).length,
                  color: "#0A4174",
                },
                {
                  label: "Hired",
                  count: projectCandidates.filter((c) => c.status === "Hired")
                    .length,
                  color: "#001D39",
                },
              ].map(({ label, count, color }) => (
                <div key={label} className="flex items-center gap-3">
                  <span className="text-sm text-slate-500 w-32 flex-shrink-0">
                    {label}
                  </span>
                  <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: projectCandidates.length
                          ? `${(count / projectCandidates.length) * 100}%`
                          : "0%",
                        background: color,
                        minWidth: count > 0 ? 8 : 0,
                      }}
                    />
                  </div>
                  <span className="text-sm font-semibold text-slate-700 w-4 text-right">
                    {count}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Timeline */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Clock size={15} className="text-blue-500" />
                <h2 className="font-semibold text-slate-800">Timeline</h2>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                {
                  label: "Project Start",
                  value: project.timeline.split(" to ")[0],
                  done: true,
                },
                {
                  label: "Mid Review",
                  value: "In Progress",
                  done: project.progress >= 50,
                },
                {
                  label: "Project End",
                  value: project.timeline.split(" to ")[1] ?? "—",
                  done: project.progress === 100,
                },
              ].map(({ label, value, done }) => (
                <div key={label} className="flex items-start gap-3">
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: done ? "#4E8EA2" : "#e2e8f0" }}
                  >
                    {done && <CheckCircle size={12} className="text-white" />}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-700">
                      {label}
                    </p>
                    <p className="text-xs text-slate-400">{value}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Notes / Quick actions */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <FileText size={15} className="text-blue-500" />
                <h2 className="font-semibold text-slate-800">Quick Actions</h2>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              {[
                { label: "Add Candidate", to: "/hr/candidates" },
                { label: "Schedule Interview", to: "/hr/interviews" },
                { label: "Generate Job Description", to: "/hr/ai-assistant" },
                { label: "Create Offer", to: "/hr/offer-generator" },
              ].map(({ label, to }) => (
                <button
                  key={label}
                  onClick={() => navigate(to)}
                  className="w-full text-left px-3 py-2.5 rounded-xl text-sm text-slate-700 border border-slate-100 transition-all hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                >
                  {label}
                </button>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
