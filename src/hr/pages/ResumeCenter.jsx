import { useState, useRef } from "react";
import {
  Upload,
  FileText,
  Brain,
  CheckCircle,
  Star,
  Loader,
  X,
  AlertCircle,
} from "lucide-react";
import { resumes as seedResumes } from "../data/mockData";
import { Card, CardContent, CardHeader } from "../components/ui/Card";

const MAX_SIZE_MB = 10;
const ACCEPTED = [".pdf", ".docx"];

// Pools used to fabricate realistic AI analysis for newly-uploaded files
const SKILL_POOL = [
  "Python",
  "React",
  "TypeScript",
  "AWS",
  "Machine Learning",
  "SQL",
  "Docker",
  "Kubernetes",
  "Leadership",
  "Agile",
  "NLP",
  "Data Analysis",
];
const ROLE_POOL = [
  "Software Engineer",
  "Data Scientist",
  "Product Manager",
  "Cloud Architect",
  "ML Engineer",
  "Technical Lead",
];
const LEVELS = ["Junior", "Mid-Level", "Senior", "Lead"];

function pickSome(arr, n) {
  return [...arr].sort(() => 0.5 - Math.random()).slice(0, n);
}

function buildAnalysis(file) {
  const baseName = file.name
    .replace(/\.(pdf|docx)$/i, "")
    .replace(/[_-]+/g, " ");
  const candidateName =
    baseName
      .split(" ")
      .filter(Boolean)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ") || "New Candidate";
  const skills = pickSome(SKILL_POOL, 5);
  return {
    id: `upload-${Date.now()}`,
    candidateName,
    fileName: file.name,
    uploadDate: new Date().toISOString().split("T")[0],
    aiSummary: `AI-parsed summary for ${candidateName}. The candidate demonstrates strong proficiency in ${skills.slice(0, 3).join(", ")}, with relevant industry experience. The resume highlights measurable achievements and a solid technical foundation aligned with current open roles.`,
    extractedSkills: skills,
    experienceLevel: LEVELS[Math.floor(Math.random() * LEVELS.length)],
    suggestedRoles: pickSome(ROLE_POOL, 3),
    matchScore: Math.floor(Math.random() * 25) + 72, // 72–96
  };
}

export default function ResumeCenter() {
  const [resumeList, setResumeList] = useState(seedResumes);
  const [dragging, setDragging] = useState(false);
  const [selected, setSelected] = useState(seedResumes[0]);
  const [uploading, setUploading] = useState(false);
  const [uploadName, setUploadName] = useState("");
  const [error, setError] = useState(null);

  const fileInputRef = useRef(null);

  // ── validation ────────────────────────────────────────────────────────────
  function validate(file) {
    const ext = "." + (file.name.split(".").pop() || "").toLowerCase();
    if (!ACCEPTED.includes(ext))
      return `Invalid file type "${ext}". Only PDF and DOCX are allowed.`;
    if (file.size > MAX_SIZE_MB * 1024 * 1024)
      return `File is too large (${(file.size / 1024 / 1024).toFixed(1)} MB). Max ${MAX_SIZE_MB} MB.`;
    return null;
  }

  // ── core upload simulation ─────────────────────────────────────────────────
  function handleFileUpload(file) {
    setError(null);
    const err = validate(file);
    if (err) {
      setError(err);
      setTimeout(() => setError(null), 4000);
      return;
    }

    // eslint-disable-next-line no-console
    console.log("[ResumeCenter] Uploading file:", {
      name: file.name,
      type: file.type,
      sizeKB: (file.size / 1024).toFixed(1),
      lastModified: new Date(file.lastModified).toISOString(),
    });

    setUploading(true);
    setUploadName(file.name);

    // Simulate network upload + AI parsing
    setTimeout(() => {
      const newResume = buildAnalysis(file);
      // eslint-disable-next-line no-console
      console.log("[ResumeCenter] AI analysis complete:", newResume);
      setResumeList((prev) => [newResume, ...prev]);
      setSelected(newResume);
      setUploading(false);
      setUploadName("");
    }, 2200);
  }

  // ── input change (from buttons) ────────────────────────────────────────────
  function onInputChange(e) {
    const file = e.target.files?.[0];
    if (file) handleFileUpload(file);
    e.target.value = ""; // reset so same file can be re-selected
  }

  // ── drag handlers ──────────────────────────────────────────────────────────
  function onDragOver(e) {
    e.preventDefault();
    setDragging(true);
  }
  function onDragLeave(e) {
    e.preventDefault();
    setDragging(false);
  }
  function onDrop(e) {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFileUpload(file);
  }

  function openPicker() {
    fileInputRef.current?.click();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Resume Center</h1>
        <p className="text-slate-500 text-sm mt-1">
          Upload, analyze and manage candidate resumes with AI
        </p>
      </div>

      {/* Hidden native file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.docx"
        className="hidden"
        onChange={onInputChange}
      />

      {/* Error toast */}
      {error && (
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
          <AlertCircle size={16} className="flex-shrink-0" />
          <span className="flex-1">{error}</span>
          <button
            onClick={() => setError(null)}
            className="text-red-400 hover:text-red-600"
          >
            <X size={15} />
          </button>
        </div>
      )}

      {/* Upload Zone */}
      <Card>
        <CardContent className="py-8">
          <div
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            onClick={!uploading ? openPicker : undefined}
            className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all ${uploading ? "cursor-wait" : "cursor-pointer"} ${
              dragging
                ? "border-blue-500 bg-blue-50 scale-[1.01]"
                : "border-slate-200 hover:border-blue-300 hover:bg-slate-50"
            }`}
          >
            {uploading ? (
              <div className="flex flex-col items-center">
                <div
                  className="p-4 rounded-2xl mb-4"
                  style={{
                    background: "linear-gradient(135deg, #BDD8E9, #7BBDE8)",
                  }}
                >
                  <Loader size={28} className="text-blue-700 animate-spin" />
                </div>
                <p className="text-slate-700 font-semibold text-lg">
                  Parsing resume…
                </p>
                <p className="text-slate-400 text-sm mt-1">{uploadName}</p>
                <div className="mt-4 w-56 h-1.5 bg-slate-100 rounded-full overflow-hidden mx-auto">
                  <div
                    className="h-full rounded-full animate-pulse"
                    style={{
                      width: "70%",
                      background: "linear-gradient(90deg, #7BBDE8, #0A4174)",
                    }}
                  />
                </div>
                <p className="text-xs text-slate-400 mt-2">
                  Running AI analysis · extracting skills
                </p>
              </div>
            ) : (
              <>
                <div className="flex justify-center mb-4">
                  <div
                    className="p-4 rounded-2xl"
                    style={{
                      background: "linear-gradient(135deg, #BDD8E9, #7BBDE8)",
                    }}
                  >
                    <Upload size={28} className="text-blue-700" />
                  </div>
                </div>
                <p className="text-slate-700 font-semibold text-lg">
                  {dragging
                    ? "Drop your file to upload"
                    : "Drag & Drop Resume Here"}
                </p>
                <p className="text-slate-400 text-sm mt-1">
                  Supports PDF and DOCX · Max {MAX_SIZE_MB} MB
                </p>
                <div className="flex gap-3 justify-center mt-4">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      openPicker();
                    }}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-medium transition-all hover:opacity-90"
                    style={{
                      background: "linear-gradient(135deg, #0A4174, #4E8EA2)",
                    }}
                  >
                    <FileText size={14} /> Upload PDF
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      openPicker();
                    }}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-slate-700 text-sm font-medium border border-slate-200 hover:bg-slate-50 transition-colors"
                  >
                    <FileText size={14} /> Upload DOCX
                  </button>
                </div>
              </>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Resume List */}
        <div className="space-y-3">
          <h2 className="font-semibold text-slate-700">
            Uploaded Resumes ({resumeList.length})
          </h2>
          {resumeList.map((r) => (
            <div
              key={r.id}
              onClick={() => setSelected(r)}
              className={`p-4 rounded-2xl border cursor-pointer transition-all ${selected?.id === r.id ? "border-blue-300 bg-blue-50" : "border-slate-100 bg-white hover:border-slate-200"}`}
            >
              <div className="flex items-start gap-3">
                <div className="p-2 bg-red-50 rounded-xl">
                  <FileText size={16} className="text-red-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 truncate">
                    {r.candidateName}
                  </p>
                  <p className="text-xs text-slate-400 truncate">
                    {r.fileName}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-slate-400">
                      Uploaded {r.uploadDate}
                    </span>
                    <span className="text-xs bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded-full font-medium">
                      {r.matchScore}% match
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Resume Analysis Panel */}
        {selected && (
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-slate-700">
                AI Analysis — {selected.candidateName}
              </h2>
              <div
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-white text-sm"
                style={{
                  background: "linear-gradient(135deg, #0A4174, #4E8EA2)",
                }}
              >
                <Brain size={14} />
                AI Powered
              </div>
            </div>

            {/* Match Score */}
            <Card>
              <CardContent className="py-5">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-sm font-medium text-slate-700">
                      Candidate Match Score
                    </p>
                    <p className="text-xs text-slate-400">
                      Based on active job roles
                    </p>
                  </div>
                  <div
                    className="text-3xl font-bold"
                    style={{ color: "#0A4174" }}
                  >
                    {selected.matchScore}%
                  </div>
                </div>
                <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${selected.matchScore}%`,
                      background: "linear-gradient(90deg, #7BBDE8, #0A4174)",
                    }}
                  />
                </div>
              </CardContent>
            </Card>

            {/* AI Summary */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Brain size={16} className="text-blue-600" />
                  <h3 className="font-semibold text-slate-800">
                    AI Resume Summary
                  </h3>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {selected.aiSummary}
                </p>
              </CardContent>
            </Card>

            <div className="grid grid-cols-2 gap-4">
              {/* Extracted Skills */}
              <Card>
                <CardHeader>
                  <h3 className="font-semibold text-slate-800 text-sm">
                    Extracted Skills
                  </h3>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {selected.extractedSkills.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Experience Level */}
              <Card>
                <CardHeader>
                  <h3 className="font-semibold text-slate-800 text-sm">
                    Experience Level
                  </h3>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <Star size={16} className="text-amber-400 fill-amber-400" />
                    <span className="font-semibold text-slate-800">
                      {selected.experienceLevel}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Suggested Roles */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-emerald-600" />
                  <h3 className="font-semibold text-slate-800">
                    Suggested Roles
                  </h3>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {selected.suggestedRoles.map((r) => (
                    <span
                      key={r}
                      className="px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-xl text-sm font-medium border border-emerald-100"
                    >
                      {r}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
