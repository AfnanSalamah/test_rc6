import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  DollarSign,
  Calendar,
  Users,
  Globe,
  Briefcase,
  Plane,
  Clock,
  CheckCircle,
  Star,
} from "lucide-react";
import { roles, candidates } from "../data/mockData";
import { Card, CardContent, CardHeader } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { StarRating } from "../components/ui/StarRating";

export default function RoleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const role = roles.find((r) => r.id === id);

  if (!role) {
    return (
      <div className="flex flex-col items-center justify-center h-96 gap-4">
        <p className="text-slate-500 text-lg">Role not found.</p>
        <button
          onClick={() => navigate("/hr/roles")}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm"
          style={{ background: "linear-gradient(135deg, #0A4174, #4E8EA2)" }}
        >
          <ArrowLeft size={15} /> Back to Roles
        </button>
      </div>
    );
  }

  const roleCandidates = candidates.filter((c) => c.roleId === role.id);

  const details = [
    { icon: MapPin, label: "Location", value: role.location },
    { icon: Briefcase, label: "Contract Type", value: role.contractType },
    { icon: DollarSign, label: "Compensation", value: role.compensationRange },
    { icon: Calendar, label: "Deadline", value: role.deadline },
    { icon: Clock, label: "Availability", value: role.availability },
    { icon: Plane, label: "Travel Requirement", value: role.travelRequirement },
    { icon: Globe, label: "Languages", value: role.languages.join(", ") },
    { icon: Users, label: "Open Positions", value: String(role.openPositions) },
  ];

  return (
    <div className="space-y-6">
      {/* Back + Header */}
      <div>
        <button
          onClick={() => navigate("/hr/roles")}
          className="flex items-center gap-2 text-sm mb-4 transition-colors"
          style={{ color: "#49769F" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#0A4174")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#49769F")}
        >
          <ArrowLeft size={15} /> Back to Job Roles
        </button>

        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">{role.title}</h1>
            <div className="flex items-center gap-3 mt-2 flex-wrap">
              <Badge label={role.status} />
              <span className="text-sm text-slate-500 flex items-center gap-1">
                <MapPin size={13} /> {role.location}
              </span>
              <span className="text-sm text-slate-500 flex items-center gap-1">
                <Users size={13} /> {role.openPositions} open position
                {role.openPositions > 1 ? "s" : ""}
              </span>
            </div>
          </div>
          <button
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-medium"
            style={{ background: "linear-gradient(135deg, #0A4174, #4E8EA2)" }}
          >
            <CheckCircle size={15} /> Post Role
          </button>
        </div>
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Details */}
        <div className="lg:col-span-2 space-y-5">
          {/* Overview */}
          <Card>
            <CardHeader>
              <h2 className="font-semibold text-slate-800">Role Overview</h2>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {details.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="p-3 bg-slate-50 rounded-xl">
                    <div className="flex items-center gap-1.5 mb-1">
                      <Icon size={13} className="text-blue-500" />
                      <p className="text-xs text-slate-400 font-medium">
                        {label}
                      </p>
                    </div>
                    <p className="text-sm font-semibold text-slate-700">
                      {value}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Skills */}
          <Card>
            <CardHeader>
              <h2 className="font-semibold text-slate-800">Skills</h2>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">
                  Required
                </p>
                <div className="flex flex-wrap gap-2">
                  {role.requiredSkills.map((s) => (
                    <span
                      key={s}
                      className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-xl text-sm font-medium border border-blue-100"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              {role.preferredSkills.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">
                    Preferred
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {role.preferredSkills.map((s) => (
                      <span
                        key={s}
                        className="px-3 py-1.5 bg-slate-50 text-slate-600 rounded-xl text-sm border border-slate-200"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Candidates on this role */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <h2 className="font-semibold text-slate-800">
                Candidates ({roleCandidates.length})
              </h2>
              <button
                onClick={() => navigate("/hr/candidates")}
                className="text-xs px-3 py-1.5 rounded-lg text-white"
                style={{ background: "#4E8EA2" }}
              >
                View All
              </button>
            </CardHeader>
            <CardContent className="p-0">
              {roleCandidates.length === 0 ? (
                <div className="py-10 text-center text-slate-400 text-sm">
                  No candidates assigned yet.
                </div>
              ) : (
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-100">
                      {["Candidate", "Experience", "Status", "Rating"].map(
                        (h) => (
                          <th
                            key={h}
                            className="px-5 py-3 text-left text-xs font-medium text-slate-400 uppercase"
                          >
                            {h}
                          </th>
                        ),
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {roleCandidates.map((c) => (
                      <tr
                        key={c.id}
                        className="border-b border-slate-50 transition-colors"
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
                              <p className="text-sm font-medium text-slate-800">
                                {c.name}
                              </p>
                              <p className="text-xs text-slate-400">
                                {c.location}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3 text-sm text-slate-600">
                          {c.experience}
                        </td>
                        <td className="px-5 py-3">
                          <Badge label={c.status} />
                        </td>
                        <td className="px-5 py-3">
                          <StarRating rating={c.rating} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right: Sidebar info */}
        <div className="space-y-5">
          {/* Hiring status */}
          <Card>
            <CardHeader>
              <h2 className="font-semibold text-slate-800">Hiring Status</h2>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                {
                  label: "Applied",
                  count: roleCandidates.length,
                  color: "#7BBDE8",
                },
                {
                  label: "Shortlisted",
                  count: roleCandidates.filter(
                    (c) => c.status === "Shortlisted",
                  ).length,
                  color: "#4E8EA2",
                },
                {
                  label: "Interviewed",
                  count: roleCandidates.filter((c) =>
                    ["Interviewed", "Interview Scheduled"].includes(c.status),
                  ).length,
                  color: "#49769F",
                },
                {
                  label: "Hired",
                  count: roleCandidates.filter((c) => c.status === "Hired")
                    .length,
                  color: "#0A4174",
                },
              ].map(({ label, count, color }) => (
                <div key={label} className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">{label}</span>
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-24 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: roleCandidates.length
                            ? `${(count / roleCandidates.length) * 100}%`
                            : "0%",
                          background: color,
                        }}
                      />
                    </div>
                    <span className="text-sm font-semibold text-slate-700 w-4 text-right">
                      {count}
                    </span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* AI Job Description */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Star size={15} className="text-amber-400 fill-amber-400" />
                <h2 className="font-semibold text-slate-800">
                  AI Job Description
                </h2>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-slate-500 mb-3">
                Generate a professional job description for this role using AI.
              </p>
              <button
                onClick={() => navigate("/hr/ai-assistant")}
                className="w-full py-2.5 rounded-xl text-white text-sm font-medium"
                style={{
                  background: "linear-gradient(135deg, #0A4174, #4E8EA2)",
                }}
              >
                Generate with AI
              </button>
            </CardContent>
          </Card>

          {/* Quick info */}
          <Card>
            <CardHeader>
              <h2 className="font-semibold text-slate-800">Quick Info</h2>
            </CardHeader>
            <CardContent className="space-y-2">
              {[
                { label: "Posted by", value: "HR Admin" },
                {
                  label: "Project",
                  value:
                    roles.find((r) => r.id === role.id)?.projectId === "1"
                      ? "Digital Transformation"
                      : roles.find((r) => r.id === role.id)?.projectId === "2"
                        ? "Banking Modernization"
                        : "AI Academy",
                },
                { label: "Deadline", value: role.deadline },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between text-sm">
                  <span className="text-slate-400">{label}</span>
                  <span className="font-medium text-slate-700">{value}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
