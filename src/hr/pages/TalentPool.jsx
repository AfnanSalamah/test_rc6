import { useState } from "react";
import {
  Search,
  Tag,
  UserCheck,
  Clock,
  Briefcase,
  ChevronRight,
  RefreshCw,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { candidates, talentPoolTags } from "../data/mockData";
import { Card, CardContent } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { StarRating } from "../components/ui/StarRating";

const poolCandidates = candidates.filter((c) =>
  ["Talent Pool", "Hired", "Recommended", "Contract Sent"].includes(c.status),
);

export default function TalentPool() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [selectedTags, setSelectedTags] = useState([]);
  const [filterAvail, setFilterAvail] = useState("All");
  const [reusedIds, setReusedIds] = useState(new Set());

  const toggleTag = (tag) =>
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );

  const filtered = poolCandidates.filter((c) => {
    const matchSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.skills.some((s) => s.toLowerCase().includes(search.toLowerCase()));
    const matchAvail =
      filterAvail === "All" || c.availability.includes(filterAvail);
    return matchSearch && matchAvail;
  });

  function handleReuse(e, candidateId) {
    e.stopPropagation(); // prevent card navigation
    setReusedIds((prev) => new Set(prev).add(candidateId));
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Talent Pool</h1>
        <p className="text-slate-500 text-sm mt-1">
          Click any card to view full candidate details · Reusable repository
          for future opportunities
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Pool Size", value: poolCandidates.length, icon: UserCheck },
          {
            label: "Immediately Available",
            value: poolCandidates.filter((c) => c.availability === "Immediate")
              .length,
            icon: Clock,
          },
          {
            label: "With Travel Willingness",
            value: poolCandidates.filter((c) => c.travelWillingness === "Yes")
              .length,
            icon: Briefcase,
          },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="py-4 flex items-center gap-3">
              <div className="p-2 rounded-xl bg-blue-50">
                <s.icon size={18} className="text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-800">{s.value}</p>
                <p className="text-sm text-slate-500">{s.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <div className="space-y-3">
        <div className="relative max-w-md">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search talent pool…"
            className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-300 bg-white"
          />
        </div>

        {/* Tags */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Tag size={14} className="text-slate-400" />
            <span className="text-xs font-medium text-slate-500">
              Filter by Tags
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {talentPoolTags.map((tag) => (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all border ${
                  selectedTags.includes(tag)
                    ? "text-white border-transparent"
                    : "bg-white border-slate-200 text-slate-600 hover:border-blue-300"
                }`}
                style={
                  selectedTags.includes(tag)
                    ? {
                        background: "linear-gradient(135deg, #0A4174, #4E8EA2)",
                      }
                    : {}
                }
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-2">
          {["All", "Immediate", "Within"].map((a) => (
            <button
              key={a}
              onClick={() => setFilterAvail(a)}
              className={`px-4 py-1.5 rounded-xl text-xs font-medium transition-all ${
                filterAvail === a
                  ? "text-white"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
              }`}
              style={filterAvail === a ? { background: "#4E8EA2" } : {}}
            >
              {a === "Within" ? "Within 30 days" : a}
            </button>
          ))}
        </div>
      </div>

      {/* Candidate Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((c) => {
          const reused = reusedIds.has(c.id);
          return (
            <div
              key={c.id}
              onClick={() => navigate(`/hr/talent-pool/${c.id}`)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) =>
                e.key === "Enter" && navigate(`/hr/talent-pool/${c.id}`)
              }
              className="group cursor-pointer outline-none"
            >
              <Card className="h-full transition-all duration-200 group-hover:shadow-lg group-hover:-translate-y-1 group-hover:border-blue-200">
                <CardContent className="py-5">
                  {/* Header row */}
                  <div className="flex items-start gap-3 mb-4">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-white text-lg font-bold flex-shrink-0"
                      style={{
                        background: "linear-gradient(135deg, #0A4174, #4E8EA2)",
                      }}
                    >
                      {c.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-1">
                        <p className="font-semibold text-slate-800 group-hover:text-blue-700 transition-colors leading-tight">
                          {c.name}
                        </p>
                        <ChevronRight
                          size={15}
                          className="text-slate-300 group-hover:text-blue-400 transition-colors flex-shrink-0 mt-0.5"
                        />
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {c.location}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <StarRating rating={c.rating} />
                        <Badge label={c.status} />
                      </div>
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {c.skills.slice(0, 4).map((s) => (
                      <span
                        key={s}
                        className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  {/* Languages */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {c.languages.map((l) => (
                      <span
                        key={l}
                        className="text-xs bg-teal-50 text-teal-700 px-2 py-0.5 rounded-full"
                      >
                        {l}
                      </span>
                    ))}
                  </div>

                  {/* Meta grid */}
                  <div className="grid grid-cols-2 gap-2 text-xs text-slate-500 border-t border-slate-100 pt-3 mt-2">
                    <div>
                      <span className="font-medium text-slate-600">Exp:</span>{" "}
                      {c.experience}
                    </div>
                    <div>
                      <span className="font-medium text-slate-600">Avail:</span>{" "}
                      {c.availability}
                    </div>
                    <div>
                      <span className="font-medium text-slate-600">
                        Travel:
                      </span>{" "}
                      {c.travelWillingness}
                    </div>
                    <div>
                      <span className="font-medium text-slate-600">Rate:</span>{" "}
                      {c.compensation}
                    </div>
                  </div>

                  {/* Reuse Candidate — stopPropagation so it doesn't trigger card navigation */}
                  <button
                    onClick={(e) => handleReuse(e, c.id)}
                    className={`w-full mt-4 py-2 rounded-xl text-sm font-medium border transition-all flex items-center justify-center gap-2 ${
                      reused
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : "text-blue-600 border-blue-200 hover:bg-blue-50"
                    }`}
                  >
                    <RefreshCw
                      size={13}
                      className={reused ? "text-emerald-500" : "text-blue-400"}
                    />
                    {reused ? "Added to Active Pool" : "Reuse Candidate"}
                  </button>
                </CardContent>
              </Card>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <Card>
          <CardContent className="py-16 text-center text-slate-400">
            No candidates match your filters.
          </CardContent>
        </Card>
      )}
    </div>
  );
}
