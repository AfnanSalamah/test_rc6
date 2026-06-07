import { useState } from "react";
import {
  Search,
  Filter,
  Plus,
  MapPin,
  Mail,
  Phone,
  X,
  CalendarClock,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { candidates as seedCandidates } from "../data/mockData";
import { Card, CardContent, CardHeader } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { StarRating } from "../components/ui/StarRating";

const EMPTY_CANDIDATE_FORM = {
  name: "",
  email: "",
  phone: "",
  location: "",
  experience: "",
  skills: "",
  languages: "",
  availability: "",
  compensation: "",
};

function CandidateProfile({ candidate, onClose }) {
  const navigate = useNavigate();
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-end z-50">
      <div className="w-full max-w-2xl h-full bg-white overflow-y-auto shadow-2xl">
        <div className="p-6 border-b border-slate-100 flex items-start justify-between sticky top-0 bg-white z-10">
          <div className="flex items-center gap-4">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-white text-xl font-bold"
              style={{
                background: "linear-gradient(135deg, #0A4174, #4E8EA2)",
              }}
            >
              {candidate.name.charAt(0)}
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800">
                {candidate.name}
              </h2>
              <div className="flex items-center gap-2 mt-1">
                <Badge label={candidate.status} />
                <StarRating rating={candidate.rating} />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate("/hr/scheduling")}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-semibold shadow-md hover:opacity-90 transition-all"
              style={{
                background: "linear-gradient(135deg, #001D39, #0A4174)",
              }}
            >
              <CalendarClock size={15} /> Schedule Interview
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-100 rounded-xl"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Contact Info */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Mail, label: "Email", value: candidate.email },
              { icon: Phone, label: "Phone", value: candidate.phone },
              { icon: MapPin, label: "Location", value: candidate.location },
            ].map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl"
              >
                <Icon size={16} className="text-blue-500 mt-0.5" />
                <div>
                  <p className="text-xs text-slate-400">{label}</p>
                  <p className="text-sm font-medium text-slate-700">{value}</p>
                </div>
              </div>
            ))}
            <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl">
              <div>
                <p className="text-xs text-slate-400">Experience</p>
                <p className="text-sm font-medium text-slate-700">
                  {candidate.experience}
                </p>
              </div>
            </div>
          </div>

          {/* Skills */}
          <div>
            <h3 className="font-semibold text-slate-700 mb-3">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {candidate.skills.map((s) => (
                <span
                  key={s}
                  className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-xl text-sm font-medium"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div>
            <h3 className="font-semibold text-slate-700 mb-3">Languages</h3>
            <div className="flex flex-wrap gap-2">
              {candidate.languages.map((l) => (
                <span
                  key={l}
                  className="px-3 py-1.5 bg-teal-50 text-teal-700 rounded-xl text-sm font-medium"
                >
                  {l}
                </span>
              ))}
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Availability", value: candidate.availability },
              {
                label: "Travel Willingness",
                value: candidate.travelWillingness,
              },
              { label: "Expected Compensation", value: candidate.compensation },
              { label: "Current Stage", value: candidate.stage },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="p-4 border border-slate-100 rounded-xl"
              >
                <p className="text-xs text-slate-400 mb-1">{label}</p>
                <p className="text-sm font-semibold text-slate-800">{value}</p>
              </div>
            ))}
          </div>

          {/* Instructor Info */}
          <div className="p-4 bg-blue-50 rounded-2xl">
            <h3 className="font-semibold text-slate-700 mb-3">
              Instructor / Training Profile
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  label: "Courses Taught",
                  value: candidate.skills.slice(0, 2).join(", "),
                },
                { label: "Teaching Experience", value: candidate.experience },
                { label: "Delivery Mode", value: "Online & In-person" },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="text-xs text-slate-500">{label}</p>
                  <p className="text-sm font-medium text-slate-700 mt-0.5">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Candidates() {
  const [candidateList, setCandidateList] = useState(seedCandidates);
  const [search, setSearch] = useState("");
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterRating, setFilterRating] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ ...EMPTY_CANDIDATE_FORM });

  const toList = (s) =>
    s
      .split(",")
      .map((x) => x.trim())
      .filter(Boolean);

  function handleSubmit() {
    if (!formData.name.trim()) return;

    const newCandidate = {
      id: `cand-${Date.now()}`,
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      location: formData.location.trim() || "—",
      skills: toList(formData.skills),
      languages: toList(formData.languages),
      experience: formData.experience.trim() || "—",
      availability: formData.availability.trim() || "Immediate",
      status: "New",
      rating: 0,
      compensation: formData.compensation.trim() || "Negotiable",
      travelWillingness: "Not specified",
      roleId: "1",
      stage: "New",
    };

    setCandidateList((prev) => [newCandidate, ...prev]); // prepend → first row
    setFormData({ ...EMPTY_CANDIDATE_FORM }); // reset inputs
    setShowForm(false); // close modal
  }

  const filtered = candidateList.filter((c) => {
    const matchSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.skills.some((s) => s.toLowerCase().includes(search.toLowerCase())) ||
      c.location.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "All" || c.status === filterStatus;
    const matchRating =
      filterRating === "All" || c.rating >= parseInt(filterRating);
    return matchSearch && matchStatus && matchRating;
  });

  const statuses = [
    "All",
    ...Array.from(new Set(candidateList.map((c) => c.status))),
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Candidates</h1>
          <p className="text-slate-500 text-sm mt-1">
            {candidateList.length} candidates in database
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-medium"
          style={{ background: "linear-gradient(135deg, #0A4174, #4E8EA2)" }}
        >
          <Plus size={16} /> Add Candidate
        </button>
      </div>

      {/* Search & Filters */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, skill, or location..."
            className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-300 bg-white"
          />
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl text-sm text-slate-600 hover:bg-slate-50 bg-white"
        >
          <Filter size={16} /> Filters
        </button>
      </div>

      {showFilters && (
        <Card>
          <CardContent className="py-4">
            <div className="flex flex-wrap gap-6">
              <div>
                <p className="text-xs font-medium text-slate-500 mb-2">
                  Status
                </p>
                <div className="flex flex-wrap gap-2">
                  {statuses.slice(0, 6).map((s) => (
                    <button
                      key={s}
                      onClick={() => setFilterStatus(s)}
                      className={`px-3 py-1 rounded-full text-xs transition-all ${filterStatus === s ? "text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
                      style={
                        filterStatus === s ? { background: "#4E8EA2" } : {}
                      }
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 mb-2">
                  Min Rating
                </p>
                <div className="flex gap-2">
                  {["All", "3", "4", "5"].map((r) => (
                    <button
                      key={r}
                      onClick={() => setFilterRating(r)}
                      className={`px-3 py-1 rounded-full text-xs transition-all ${filterRating === r ? "text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
                      style={
                        filterRating === r ? { background: "#4E8EA2" } : {}
                      }
                    >
                      {r === "All" ? "All" : `${r}★+`}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Candidates Table */}
      <Card>
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100">
              {[
                "Candidate",
                "Contact",
                "Skills",
                "Languages",
                "Experience",
                "Availability",
                "Status",
                "Rating",
              ].map((h) => (
                <th
                  key={h}
                  className="px-5 py-3 text-left text-xs font-medium text-slate-500 uppercase"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => (
              <tr
                key={c.id}
                className="border-b border-slate-50 hover:bg-slate-50 transition-colors cursor-pointer"
                onClick={() => setSelectedCandidate(c)}
              >
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                      style={{
                        background: "linear-gradient(135deg, #0A4174, #4E8EA2)",
                      }}
                    >
                      {c.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-800">
                        {c.name}
                      </p>
                      <p className="text-xs text-slate-400">{c.location}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <p className="text-xs text-slate-600 flex items-center gap-1">
                    <Mail size={10} />
                    {c.email}
                  </p>
                  <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                    <Phone size={10} />
                    {c.phone}
                  </p>
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex flex-wrap gap-1">
                    {c.skills.slice(0, 2).map((s) => (
                      <span
                        key={s}
                        className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full"
                      >
                        {s}
                      </span>
                    ))}
                    {c.skills.length > 2 && (
                      <span className="text-xs text-slate-400">
                        +{c.skills.length - 2}
                      </span>
                    )}
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex flex-wrap gap-1">
                    {c.languages.slice(0, 2).map((l) => (
                      <span
                        key={l}
                        className="text-xs bg-teal-50 text-teal-700 px-2 py-0.5 rounded-full"
                      >
                        {l}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-5 py-3.5 text-sm text-slate-600">
                  {c.experience}
                </td>
                <td className="px-5 py-3.5 text-sm text-slate-600">
                  {c.availability}
                </td>
                <td className="px-5 py-3.5">
                  <Badge label={c.status} />
                </td>
                <td className="px-5 py-3.5">
                  <StarRating rating={c.rating} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="py-12 text-center text-slate-400">
            No candidates match your search.
          </div>
        )}
      </Card>

      {selectedCandidate && (
        <CandidateProfile
          candidate={selectedCandidate}
          onClose={() => setSelectedCandidate(null)}
        />
      )}

      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <CardHeader className="flex flex-row items-center justify-between">
              <h2 className="font-semibold text-slate-800 text-lg">
                Add New Candidate
              </h2>
              <button
                onClick={() => setShowForm(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    label: "Full Name",
                    key: "name",
                    placeholder: "Ahmed Al-Rashidi",
                    span: 2,
                  },
                  {
                    label: "Email",
                    key: "email",
                    placeholder: "ahmed@email.com",
                    span: 1,
                  },
                  {
                    label: "Phone",
                    key: "phone",
                    placeholder: "+966 50 000 0000",
                    span: 1,
                  },
                  {
                    label: "Location",
                    key: "location",
                    placeholder: "Riyadh, KSA",
                    span: 1,
                  },
                  {
                    label: "Experience",
                    key: "experience",
                    placeholder: "5 years",
                    span: 1,
                  },
                  {
                    label: "Skills (comma-separated)",
                    key: "skills",
                    placeholder: "Python, ML, ...",
                    span: 2,
                  },
                  {
                    label: "Languages",
                    key: "languages",
                    placeholder: "Arabic, English",
                    span: 2,
                  },
                  {
                    label: "Availability",
                    key: "availability",
                    placeholder: "Immediate",
                    span: 1,
                  },
                  {
                    label: "Expected Compensation",
                    key: "compensation",
                    placeholder: "$100,000",
                    span: 1,
                  },
                ].map((f) => (
                  <div key={f.key} style={{ gridColumn: `span ${f.span}` }}>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      {f.label}
                    </label>
                    <input
                      value={formData[f.key]}
                      onChange={(e) =>
                        setFormData({ ...formData, [f.key]: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                      placeholder={f.placeholder}
                    />
                  </div>
                ))}
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={() => {
                    setFormData({ ...EMPTY_CANDIDATE_FORM });
                    setShowForm(false);
                  }}
                  className="px-4 py-2 text-sm text-slate-600 border border-slate-200 rounded-xl hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={!formData.name.trim()}
                  className="px-4 py-2 text-sm text-white rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{
                    background: "linear-gradient(135deg, #0A4174, #4E8EA2)",
                  }}
                >
                  Add Candidate
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
