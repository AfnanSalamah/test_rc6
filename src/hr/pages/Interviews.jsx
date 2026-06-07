import { useState } from "react";
import { Calendar, Clock, User, Plus, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { interviews } from "../data/mockData";
import { Card, CardContent, CardHeader } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { StarRating } from "../components/ui/StarRating";

const recommendationColors = {
  "Strong Hire": "bg-emerald-100 text-emerald-700",
  Hire: "bg-blue-100 text-blue-700",
  Maybe: "bg-amber-100 text-amber-700",
  "No Hire": "bg-red-100 text-red-700",
  Pending: "bg-slate-100 text-slate-600",
};

function InterviewCard({ interview, onClick }) {
  return (
    <div
      onClick={onClick}
      className="group cursor-pointer"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onClick()}
    >
      <Card className="h-full transition-all duration-200 group-hover:shadow-lg group-hover:-translate-y-1 group-hover:border-blue-200">
        <CardContent className="py-5">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1 min-w-0 pr-2">
              <h3 className="font-semibold text-slate-800 group-hover:text-blue-700 transition-colors">
                {interview.candidateName}
              </h3>
              <p className="text-sm text-slate-500 mt-0.5 truncate">
                {interview.roleTitle}
              </p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <Badge label={interview.status} />
              <ChevronRight
                size={15}
                className="text-slate-300 group-hover:text-blue-400 transition-colors"
              />
            </div>
          </div>

          <div className="space-y-2 mb-4">
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <User size={14} className="text-slate-400 flex-shrink-0" />
              {interview.interviewer}
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <Calendar size={14} className="text-slate-400 flex-shrink-0" />
              {interview.date}
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <Clock size={14} className="text-slate-400 flex-shrink-0" />
              {interview.time}
            </div>
          </div>

          {interview.status === "Completed" && (
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <StarRating rating={interview.rating} />
              <span
                className={`text-xs px-2.5 py-1 rounded-full font-medium ${recommendationColors[interview.recommendation] || recommendationColors["Pending"]}`}
              >
                {interview.recommendation}
              </span>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default function Interviews() {
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Interview Management
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Click any card to view full interview details
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-medium"
          style={{ background: "linear-gradient(135deg, #0A4174, #4E8EA2)" }}
        >
          <Plus size={16} /> Schedule Interview
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Interviews", value: interviews.length },
          {
            label: "Scheduled",
            value: interviews.filter((i) => i.status === "Scheduled").length,
          },
          {
            label: "Completed",
            value: interviews.filter((i) => i.status === "Completed").length,
          },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="py-4 text-center">
              <p className="text-3xl font-bold text-slate-800">{s.value}</p>
              <p className="text-sm text-slate-500 mt-1">{s.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Cards grid — navigate to detail page on click */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {interviews.map((iv) => (
          <InterviewCard
            key={iv.id}
            interview={iv}
            onClick={() => navigate(`/hr/interviews/${iv.candidateId}`)}
          />
        ))}
      </div>

      {/* Schedule modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-lg">
            <CardHeader className="flex flex-row items-center justify-between">
              <h2 className="font-semibold text-slate-800 text-lg">
                Schedule Interview
              </h2>
              <button
                onClick={() => setShowForm(false)}
                className="text-slate-400 hover:text-slate-600 text-xl leading-none"
              >
                ✕
              </button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { label: "Candidate", placeholder: "Select candidate..." },
                  { label: "Role", placeholder: "Select role..." },
                  { label: "Interviewer", placeholder: "Interviewer name" },
                  { label: "Date", placeholder: "2026-06-15", type: "date" },
                  { label: "Time", placeholder: "10:00 AM", type: "time" },
                ].map((f) => (
                  <div key={f.label}>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      {f.label}
                    </label>
                    <input
                      type={f.type || "text"}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                      placeholder={f.placeholder}
                    />
                  </div>
                ))}
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2 text-sm text-slate-600 border border-slate-200 rounded-xl hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2 text-sm text-white rounded-xl"
                  style={{
                    background: "linear-gradient(135deg, #0A4174, #4E8EA2)",
                  }}
                >
                  Schedule
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
