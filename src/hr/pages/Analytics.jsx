import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  CartesianGrid,
  Legend,
} from "recharts";
import { BarChart3, TrendingUp, Users, Clock } from "lucide-react";
import { Card, CardContent, CardHeader } from "../components/ui/Card";
import { monthlyHiringData, skillsData } from "../data/mockData";
import { useState } from "react";

const COLORS = [
  "#001D39",
  "#0A4174",
  "#49769F",
  "#4E8EA2",
  "#6EA2B3",
  "#7BBDE8",
  "#BDD8E9",
];

const funnelData = [
  { stage: "Applications", count: 200, fill: "#001D39" },
  { stage: "Screened", count: 120, fill: "#0A4174" },
  { stage: "Shortlisted", count: 60, fill: "#49769F" },
  { stage: "Interviewed", count: 30, fill: "#4E8EA2" },
  { stage: "Offered", count: 12, fill: "#6EA2B3" },
  { stage: "Hired", count: 8, fill: "#7BBDE8" },
];

const timeToHireData = [
  { role: "AI Engineer", days: 28 },
  { role: "Data Engineer", days: 22 },
  { role: "Cloud Architect", days: 18 },
  { role: "AI Instructor", days: 14 },
  { role: "Product Manager", days: 31 },
];

const sourcesData = [
  { name: "LinkedIn", value: 35, color: "#0A4174" },
  { name: "Referrals", value: 25, color: "#4E8EA2" },
  { name: "Talent Pool", value: 20, color: "#49769F" },
  { name: "Job Boards", value: 12, color: "#7BBDE8" },
  { name: "Direct", value: 8, color: "#BDD8E9" },
];

const talentPoolGrowth = [
  { month: "Jan", pool: 8 },
  { month: "Feb", pool: 14 },
  { month: "Mar", pool: 20 },
  { month: "Apr", pool: 28 },
  { month: "May", pool: 34 },
  { month: "Jun", pool: 40 },
];

export default function Analytics() {
  const [dateRange, setDateRange] = useState("2026");
  const [department, setDepartment] = useState("All");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className="p-2.5 rounded-2xl"
            style={{ background: "linear-gradient(135deg, #0A4174, #4E8EA2)" }}
          >
            <BarChart3 size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Analytics</h1>
            <p className="text-slate-500 text-sm">
              Executive hiring insights and trends
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 bg-white"
          >
            <option>2026</option>
            <option>2025</option>
          </select>
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 bg-white"
          >
            <option>All</option>
            <option>Technology</option>
            <option>Finance</option>
            <option>Education</option>
          </select>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-4 gap-4">
        {[
          {
            label: "Avg Time-to-Hire",
            value: "23 days",
            icon: Clock,
            trend: "-3 days vs last quarter",
          },
          {
            label: "Hire Success Rate",
            value: "87%",
            icon: TrendingUp,
            trend: "+5% vs last quarter",
          },
          {
            label: "Pipeline Conversion",
            value: "4.0%",
            icon: Users,
            trend: "+0.5% vs last quarter",
          },
          {
            label: "Talent Pool Growth",
            value: "+67%",
            icon: TrendingUp,
            trend: "YTD growth",
          },
        ].map((kpi) => (
          <Card key={kpi.label}>
            <CardContent className="py-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs text-slate-500">{kpi.label}</p>
                  <p className="text-2xl font-bold text-slate-800 mt-1">
                    {kpi.value}
                  </p>
                  <p className="text-xs text-emerald-600 mt-1">{kpi.trend}</p>
                </div>
                <kpi.icon size={18} className="text-blue-400" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Hiring Funnel */}
        <Card>
          <CardHeader>
            <h2 className="font-semibold text-slate-800">Hiring Funnel</h2>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {funnelData.map((d, i) => (
                <div key={d.stage} className="flex items-center gap-3">
                  <div className="w-28 text-xs text-right text-slate-500">
                    {d.stage}
                  </div>
                  <div className="flex-1 bg-slate-100 rounded-full h-7 overflow-hidden">
                    <div
                      className="h-full rounded-full flex items-center pl-3 transition-all"
                      style={{
                        width: `${(d.count / funnelData[0].count) * 100}%`,
                        background: d.fill,
                        minWidth: 40,
                      }}
                    >
                      <span className="text-white text-xs font-semibold">
                        {d.count}
                      </span>
                    </div>
                  </div>
                  <div className="text-xs text-slate-400 w-10 text-right">
                    {Math.round((d.count / funnelData[0].count) * 100)}%
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Time to Hire */}
        <Card>
          <CardHeader>
            <h2 className="font-semibold text-slate-800">
              Time-to-Hire by Role (Days)
            </h2>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart
                data={timeToHireData}
                layout="vertical"
                margin={{ left: 10 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis
                  dataKey="role"
                  type="category"
                  tick={{ fontSize: 11 }}
                  width={110}
                />
                <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
                <Bar dataKey="days" fill="#4E8EA2" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Trends */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <h2 className="font-semibold text-slate-800">
              Monthly Hiring Trends
            </h2>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={monthlyHiringData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="candidates"
                  stroke="#7BBDE8"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                  name="Candidates"
                />
                <Line
                  type="monotone"
                  dataKey="interviews"
                  stroke="#4E8EA2"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                  name="Interviews"
                />
                <Line
                  type="monotone"
                  dataKey="hired"
                  stroke="#0A4174"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                  name="Hired"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Candidate Sources */}
        <Card>
          <CardHeader>
            <h2 className="font-semibold text-slate-800">Candidate Sources</h2>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie
                  data={sourcesData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={70}
                  innerRadius={35}
                >
                  {sourcesData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-1 mt-2">
              {sourcesData.map((s) => (
                <div key={s.name} className="flex items-center gap-2 text-xs">
                  <div
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ background: s.color }}
                  />
                  <span className="text-slate-600 flex-1">{s.name}</span>
                  <span className="font-semibold text-slate-700">
                    {s.value}%
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 3 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <h2 className="font-semibold text-slate-800">Skills Demand</h2>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={skillsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis
                  dataKey="skill"
                  tick={{ fontSize: 10 }}
                  angle={-15}
                  textAnchor="end"
                  height={45}
                />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {skillsData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="font-semibold text-slate-800">Talent Pool Growth</h2>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={talentPoolGrowth}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
                <Line
                  type="monotone"
                  dataKey="pool"
                  stroke="#0A4174"
                  strokeWidth={3}
                  dot={{ r: 5, fill: "#0A4174" }}
                  name="Pool Size"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
