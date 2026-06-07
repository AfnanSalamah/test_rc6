import { useState } from "react";
import { candidates } from "../data/mockData";
import { StarRating } from "../components/ui/StarRating";

const STAGES = [
  "New",
  "Resume Reviewed",
  "Shortlisted",
  "Interview Scheduled",
  "Interviewed",
  "Recommended",
  "Offer Drafted",
  "Contract Sent",
  "Hired",
  "Rejected",
  "Talent Pool",
];

const stageColors = {
  New: "#7BBDE8",
  "Resume Reviewed": "#6EA2B3",
  Shortlisted: "#4E8EA2",
  "Interview Scheduled": "#49769F",
  Interviewed: "#3d6b8a",
  Recommended: "#2d5a7d",
  "Offer Drafted": "#1d4a6e",
  "Contract Sent": "#0f3b5f",
  Hired: "#0A4174",
  Rejected: "#ef4444",
  "Talent Pool": "#6EA2B3",
};

export default function Pipeline() {
  const [board, setBoard] = useState(() => {
    const map = {};
    STAGES.forEach((s) => {
      map[s] = [];
    });
    candidates.forEach((c) => {
      const stage = STAGES.includes(c.stage) ? c.stage : "New";
      map[stage].push(c);
    });
    return map;
  });

  const [dragging, setDragging] = useState(null);

  const handleDragStart = (candidateId, fromStage) => {
    setDragging({ candidateId, fromStage });
  };

  const handleDrop = (toStage) => {
    if (!dragging || dragging.fromStage === toStage) {
      setDragging(null);
      return;
    }
    const { candidateId, fromStage } = dragging;
    setBoard((prev) => {
      const fromList = prev[fromStage].filter((c) => c.id !== candidateId);
      const candidate = prev[fromStage].find((c) => c.id === candidateId);
      const toList = [...prev[toStage], { ...candidate, stage: toStage }];
      return { ...prev, [fromStage]: fromList, [toStage]: toList };
    });
    setDragging(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Hiring Pipeline</h1>
        <p className="text-slate-500 text-sm mt-1">
          Drag and drop candidates across hiring stages
        </p>
      </div>

      {/* Kanban Board */}
      <div className="overflow-x-auto pb-4">
        <div className="flex gap-4 min-w-max">
          {STAGES.map((stage) => (
            <div
              key={stage}
              className="w-56 flex-shrink-0"
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handleDrop(stage)}
            >
              {/* Stage Header */}
              <div className="mb-3 flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ background: stageColors[stage] }}
                />
                <h3 className="text-xs font-semibold text-slate-700 uppercase tracking-wide">
                  {stage}
                </h3>
                <span className="ml-auto text-xs bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded-full">
                  {board[stage]?.length || 0}
                </span>
              </div>

              {/* Drop Zone */}
              <div className="min-h-24 space-y-2 rounded-2xl p-2 bg-slate-50/80 border border-slate-100">
                {board[stage]?.map((candidate) => (
                  <div
                    key={candidate.id}
                    draggable
                    onDragStart={() => handleDragStart(candidate.id, stage)}
                    className="bg-white rounded-xl p-3 shadow-sm border border-slate-100 cursor-grab active:cursor-grabbing hover:shadow-md transition-all"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                        style={{
                          background: `linear-gradient(135deg, ${stageColors[stage]}, #001D39)`,
                        }}
                      >
                        {candidate.name.charAt(0)}
                      </div>
                      <p className="text-xs font-semibold text-slate-800 leading-tight truncate">
                        {candidate.name}
                      </p>
                    </div>
                    <p className="text-xs text-slate-500 mb-2 truncate">
                      {candidate.skills[0]}
                    </p>
                    <div className="flex flex-wrap gap-1 mb-2">
                      {candidate.skills.slice(0, 2).map((s) => (
                        <span
                          key={s}
                          className="text-xs bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded-full"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                    <StarRating rating={candidate.rating} />
                  </div>
                ))}

                {board[stage]?.length === 0 && (
                  <div className="flex items-center justify-center h-16 text-xs text-slate-300 italic">
                    Drop here
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-3">
        {STAGES.map((s) => (
          <div
            key={s}
            className="flex items-center gap-1.5 text-xs text-slate-600"
          >
            <div
              className="w-2.5 h-2.5 rounded-full"
              style={{ background: stageColors[s] }}
            />
            {s} ({board[s]?.length || 0})
          </div>
        ))}
      </div>
    </div>
  );
}
