import { useState } from "react";
import {
  FileSignature,
  Download,
  Copy,
  RefreshCw,
  Edit3,
  Check,
} from "lucide-react";
import { Card, CardContent, CardHeader } from "../components/ui/Card";

const OFFER_TEMPLATES = {
  email: (data) => `Subject: Job Offer – ${data.role} at ${data.company}

Dear ${data.name},

We are delighted to extend this formal offer of employment for the position of **${data.role}** at ${data.company}.

After a thorough evaluation process, we believe you are an exceptional fit for our team, and we are confident that your expertise will make a significant contribution to our organization.

**Offer Details:**
• Position: ${data.role}
• Compensation: ${data.comp}
• Start Date: ${data.start}
• Employment Type: Full-time
• Location: Riyadh, Saudi Arabia

This offer is contingent upon successful completion of background verification and reference checks.

Please review the attached contract documents and return your signed acceptance by **${new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString()}**.

We look forward to welcoming you to the team!

Best regards,
HR Team | ${data.company}
hr@talentflow.com | +966 11 000 0000`,

  contract: (data) => `CONTRACTOR AGREEMENT

This Agreement is entered into as of ${new Date().toLocaleDateString()} between:

**Company:** ${data.company}
**Contractor:** ${data.name}

1. SCOPE OF SERVICES
   The Contractor agrees to provide professional services as ${data.role}, including all duties and responsibilities as outlined in the job description.

2. COMPENSATION
   The Company agrees to pay ${data.comp} as compensation for services rendered.

3. TERM
   This agreement commences on ${data.start} and continues for a period of 12 months, with mutual option to renew.

4. CONFIDENTIALITY
   The Contractor agrees to maintain strict confidentiality of all proprietary information, client data, and business processes.

5. INTELLECTUAL PROPERTY
   All work product created during the engagement shall be the exclusive property of ${data.company}.

6. TERMINATION
   Either party may terminate this agreement with 30 days written notice.

Agreed and accepted:

___________________          ___________________
${data.name}                 Authorized Signatory
Contractor                   ${data.company}
Date: ___________            Date: ___________`,
};

export default function OfferGenerator() {
  const [form, setForm] = useState({
    name: "Layla Mansouri",
    role: "AI Instructor – Machine Learning",
    company: "SDAIA",
    comp: "$700/day",
    start: "2026-07-01",
    type: "email",
  });
  const [content, setContent] = useState("");
  const [generated, setGenerated] = useState(false);
  const [editing, setEditing] = useState(false);
  const [copied, setCopied] = useState(false);

  const generate = () => {
    const data = {
      name: form.name,
      role: form.role,
      comp: form.comp,
      start: form.start,
      company: form.company,
    };
    const text =
      form.type === "email"
        ? OFFER_TEMPLATES.email(data)
        : OFFER_TEMPLATES.contract(data);
    setContent(text);
    setGenerated(true);
    setEditing(false);
  };

  const copy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div
          className="p-2.5 rounded-2xl"
          style={{ background: "linear-gradient(135deg, #0A4174, #4E8EA2)" }}
        >
          <FileSignature size={20} className="text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Offer Generator</h1>
          <p className="text-slate-500 text-sm">
            Generate professional offers, contracts, and agreements
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form */}
        <Card>
          <CardHeader>
            <h2 className="font-semibold text-slate-800">Document Details</h2>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Document Type */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Document Type
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { value: "email", label: "Offer Email" },
                  { value: "contract", label: "Contractor Agreement" },
                ].map((t) => (
                  <button
                    key={t.value}
                    onClick={() => setForm({ ...form, type: t.value })}
                    className={`py-2 rounded-xl text-sm font-medium border transition-all ${form.type === t.value ? "text-white border-transparent" : "border-slate-200 text-slate-600 hover:border-blue-200"}`}
                    style={
                      form.type === t.value
                        ? {
                            background:
                              "linear-gradient(135deg, #0A4174, #4E8EA2)",
                          }
                        : {}
                    }
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {[
              {
                label: "Candidate Name",
                key: "name",
                placeholder: "Full name",
              },
              {
                label: "Role / Position",
                key: "role",
                placeholder: "Job title",
              },
              { label: "Company Name", key: "company", placeholder: "Company" },
              {
                label: "Compensation",
                key: "comp",
                placeholder: "$100,000 or $500/day",
              },
              {
                label: "Start Date",
                key: "start",
                placeholder: "2026-07-01",
                type: "date",
              },
            ].map((f) => (
              <div key={f.key}>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  {f.label}
                </label>
                <input
                  type={f.type || "text"}
                  value={form[f.key]}
                  onChange={(e) =>
                    setForm({ ...form, [f.key]: e.target.value })
                  }
                  placeholder={f.placeholder}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                />
              </div>
            ))}

            <button
              onClick={generate}
              className="w-full py-2.5 rounded-xl text-white font-medium text-sm flex items-center justify-center gap-2 mt-2"
              style={{
                background: "linear-gradient(135deg, #0A4174, #4E8EA2)",
              }}
            >
              <FileSignature size={16} />
              Generate Document
            </button>
          </CardContent>
        </Card>

        {/* Output */}
        <div className="lg:col-span-2 space-y-4">
          {generated ? (
            <>
              <div className="flex items-center justify-between">
                <h2 className="font-semibold text-slate-800">
                  Generated Document
                </h2>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      generate();
                    }}
                    title="Regenerate"
                    className="p-2 rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50"
                  >
                    <RefreshCw size={16} />
                  </button>
                  <button
                    onClick={() => setEditing(!editing)}
                    className={`p-2 rounded-xl border transition-all ${editing ? "border-blue-300 bg-blue-50 text-blue-600" : "border-slate-200 text-slate-500 hover:bg-slate-50"}`}
                  >
                    <Edit3 size={16} />
                  </button>
                  <button
                    onClick={copy}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 text-sm"
                  >
                    {copied ? (
                      <Check size={16} className="text-emerald-500" />
                    ) : (
                      <Copy size={16} />
                    )}
                    {copied ? "Copied!" : "Copy"}
                  </button>
                  <button
                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-white text-sm"
                    style={{
                      background: "linear-gradient(135deg, #0A4174, #4E8EA2)",
                    }}
                  >
                    <Download size={16} />
                    Export
                  </button>
                </div>
              </div>

              <Card>
                <CardContent className="py-6">
                  {editing ? (
                    <textarea
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      className="w-full h-[500px] text-sm font-mono text-slate-700 focus:outline-none resize-none"
                    />
                  ) : (
                    <pre className="whitespace-pre-wrap text-sm text-slate-700 font-sans leading-relaxed">
                      {content}
                    </pre>
                  )}
                </CardContent>
              </Card>
            </>
          ) : (
            <Card className="h-full flex items-center justify-center">
              <CardContent className="py-24 text-center">
                <div
                  className="p-5 rounded-3xl inline-flex mb-4"
                  style={{ background: "#BDD8E920" }}
                >
                  <FileSignature size={40} style={{ color: "#4E8EA2" }} />
                </div>
                <p className="text-slate-500 font-medium">
                  Fill in the details and click Generate
                </p>
                <p className="text-slate-400 text-sm mt-1">
                  Your professional document will appear here
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
