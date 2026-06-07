import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, CartesianGrid, Legend,
} from "recharts";
import {
  FolderKanban, Briefcase, Users, UserCheck, Trophy, Star,
  Plus, ArrowRight, TrendingUp,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  kpiData, pipelineData, monthlyHiringData, statusData, skillsData,
  activityFeed, candidates, interviews,
} from "../data/mockData";
import { Card, CardContent, CardHeader } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { StarRating } from "../components/ui/StarRating";

const COLORS = ["#7BBDE8", "#4E8EA2", "#49769F", "#0A4174", "#6EA2B3", "#BDD8E9"];

function KPICard({ label, value, icon: Icon, color, trend }) {
  return (
    <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500 mb-1">{label}</p>
          <p className="text-3xl font-bold text-slate-800">{value}</p>
          {trend && (
            <p className="text-xs text-emerald-600 flex items-center gap-1 mt-1">
              <TrendingUp size={12} /> {trend}
            </p>
          )}
        </div>
        <div className="p-3 rounded-lg" style={{ background: color + "20" }}>
          <Icon size={22} style={{ color }} />
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const navigate = useNavigate();

  const kpis = [
    { label: "Active Projects", value: kpiData.activeProjects, icon: FolderKanban, color: "#0A4174", trend: "+1 this month" },
    { label: "Open Roles", value: kpiData.openRoles, icon: Briefcase, color: "#49769F", trend: "+2 this week" },
    { label: "Total Candidates", value: kpiData.totalCandidates, icon: Users, color: "#001D39", trend: "+5 this week" },
    { label: "Shortlisted", value: kpiData.shortlisted, icon: UserCheck, color: "#49769F", trend: "" },
    { label: "Hired", value: kpiData.hired, icon: Trophy, color: "#0A4174", trend: "" },
    { label: "Talent Pool", value: kpiData.talentPool, icon: Star, color: "#001D39", trend: "" },
  ];

  const recentCandidates = candidates.slice(0, 6);
  const upcomingInterviews = interviews.filter((i) => i.status === "Scheduled");

  return (
    <div className="space-y-6">
      {/* Welcome header */}
      <div className="rounded-xl p-6 flex items-center justify-between border border-slate-100"
        style={{ background: "linear-gradient(135deg, #001D39 0%, #0A4174 100%)" }}>
        <div>
          <div className="flex items-center gap-3 mb-2">
            <img src="/logo.png" alt="TalentFlow" className="w-10 h-10 object-contain rounded-lg bg-white/15 p-1" />
            <div>
              <h1 className="text-2xl font-bold text-white">Welcome back, HR Admin</h1>
              <p className="text-blue-200 text-sm">AI-Powered Hiring &amp; Talent Pool Management</p>
            </div>
          </div>
          <p className="text-blue-100 mt-2 text-sm">
            You have {upcomingInterviews.length} upcoming interviews and {kpiData.openRoles} open roles today.
          </p>
        </div>
        <div className="hidden md:flex gap-2">
          {[
            { label: "Create Project", to: "/hr/projects", icon: FolderKanban },
            { label: "Add Candidate", to: "/hr/candidates", icon: Users },
          ].map(({ label, to, icon: Icon }) => (
            <button key={to} onClick={() => navigate(to)}
              className="flex items-center gap-2 px-4 py-2 bg-white/15 hover:bg-white/25 text-white rounded-lg text-sm transition-all border border-white/20">
              <Icon size={15} /> {label}
            </button>
          ))}
        </div>
      </div>

      {/* KPI grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {kpis.map((kpi) => <KPICard key={kpi.label} {...kpi} />)}
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><h2 className="font-semibold text-slate-800">Hiring Pipeline Distribution</h2></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={pipelineData} margin={{ left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="stage" tick={{ fontSize: 10 }} angle={-30} textAnchor="end" height={50} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12 }} />
                <Bar dataKey="count" fill="#49769F" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><h2 className="font-semibold text-slate-800">Candidates by Status</h2></CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <ResponsiveContainer width="60%" height={200}>
                <PieChart>
                  <Pie data={statusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} innerRadius={40}>
                    {statusData.map((entry, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex-1 space-y-2">
                {statusData.map((s, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: COLORS[i % COLORS.length] }} />
                    <span className="text-slate-600 flex-1 truncate">{s.name}</span>
                    <span className="font-semibold text-slate-800">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><h2 className="font-semibold text-slate-800">Monthly Hiring Trends</h2></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={monthlyHiringData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12 }} />
                <Legend />
                <Line type="monotone" dataKey="candidates" stroke="#7BBDE8" strokeWidth={2} dot={{ r: 4 }} name="Candidates" />
                <Line type="monotone" dataKey="interviews" stroke="#49769F" strokeWidth={2} dot={{ r: 4 }} name="Interviews" />
                <Line type="monotone" dataKey="hired" stroke="#0A4174" strokeWidth={2} dot={{ r: 4 }} name="Hired" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><h2 className="font-semibold text-slate-800">Top Skills in Demand</h2></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={skillsData} layout="vertical" margin={{ left: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis dataKey="skill" type="category" tick={{ fontSize: 11 }} width={120} />
                <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12 }} />
                <Bar dataKey="count" fill="#0A4174" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent candidates */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <h2 className="font-semibold text-slate-800">Recent Candidates</h2>
            <button onClick={() => navigate("/hr/candidates")}
              className="text-sm text-blue-700 hover:text-blue-800 flex items-center gap-1">
              View all <ArrowRight size={14} />
            </button>
          </CardHeader>
          <CardContent className="p-0">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-100">
                  {["Name", "Role", "Skills", "Status", "Rating"].map((h) => (
                    <th key={h} className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentCandidates.map((c) => (
                  <tr key={c.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-semibold"
                          style={{ background: "linear-gradient(135deg, #0A4174, #49769F)" }}>
                          {c.name.charAt(0)}
                        </div>
                        <span className="text-sm font-medium text-slate-800">{c.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-3 text-sm text-slate-600">{c.skills[0]}</td>
                    <td className="px-6 py-3">
                      <div className="flex gap-1 flex-wrap">
                        {c.skills.slice(0, 2).map((s) => (
                          <span key={s} className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded">{s}</span>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-3"><Badge label={c.status} /></td>
                    <td className="px-6 py-3"><StarRating rating={c.rating} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>

        {/* Side column */}
        <div className="space-y-6">
          <Card>
            <CardHeader><h2 className="font-semibold text-slate-800">Upcoming Interviews</h2></CardHeader>
            <CardContent className="space-y-3">
              {upcomingInterviews.map((iv) => (
                <div key={iv.id} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg cursor-pointer hover:bg-slate-100 transition-colors"
                  onClick={() => navigate(`/hr/interviews/${iv.candidateId}`)}>
                  <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ background: "#0A4174" }} />
                  <div>
                    <p className="text-sm font-medium text-slate-800">{iv.candidateName}</p>
                    <p className="text-xs text-slate-500">{iv.roleTitle}</p>
                    <p className="text-xs mt-0.5" style={{ color: "#0A4174" }}>{iv.date} · {iv.time}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><h2 className="font-semibold text-slate-800">Recent Activity</h2></CardHeader>
            <CardContent className="space-y-3">
              {activityFeed.slice(0, 4).map((a) => (
                <div key={a.id} className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: "#49769F" }} />
                  <div>
                    <p className="text-xs text-slate-700">{a.message}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{a.time}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Quick actions */}
      <Card>
        <CardContent className="py-5">
          <h2 className="font-semibold text-slate-800 mb-4">Quick Actions</h2>
          <div className="flex flex-wrap gap-3">
            {[
              { label: "Create Project", to: "/hr/projects", color: "#0A4174" },
              { label: "Create Role", to: "/hr/roles", color: "#49769F" },
              { label: "Add Candidate", to: "/hr/candidates", color: "#001D39" },
              { label: "Generate Job Description", to: "/hr/ai-assistant", color: "#49769F" },
            ].map(({ label, to, color }) => (
              <button key={to} onClick={() => navigate(to)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-white text-sm font-medium transition-all hover:opacity-90"
                style={{ background: color }}>
                <Plus size={16} /> {label}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
