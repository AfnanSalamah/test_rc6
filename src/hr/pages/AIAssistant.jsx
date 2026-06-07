import { useState, useRef, useEffect } from "react";
import {
  Send,
  Bot,
  User,
  Sparkles,
  Briefcase,
  FileText,
  Users,
  Star,
  FileSignature,
} from "lucide-react";
import { Card } from "../components/ui/Card";

const capabilities = [
  {
    icon: Briefcase,
    label: "Generate Job Descriptions",
    prompt:
      "Generate a job description for a Senior AI Engineer role requiring Python, TensorFlow, and MLOps skills.",
  },
  {
    icon: FileText,
    label: "Resume Summary",
    prompt:
      "Summarize a resume for a Data Engineer with 7 years of experience in Apache Spark and Kafka.",
  },
  {
    icon: Users,
    label: "Candidate Fit Analysis",
    prompt:
      "Analyze the fit of a candidate with Python, ML, and NLP skills for an AI Instructor role requiring Arabic language fluency.",
  },
  {
    icon: Star,
    label: "Interview Summary",
    prompt:
      "Summarize an interview where the candidate scored 5/5 on technical skills, 4/5 on communication, and was recommended as a Strong Hire.",
  },
  {
    icon: Users,
    label: "Candidate Ranking",
    prompt:
      "Rank 3 candidates for a Cloud Architect role: one has AWS+Azure, one has GCP only, one has all three clouds but less experience.",
  },
  {
    icon: FileSignature,
    label: "Offer Draft",
    prompt:
      "Draft a job offer email for Layla Mansouri for the AI Instructor role at $700/day, starting July 1st.",
  },
];

const responses = {
  default: `I'm TalentFlow AI, your intelligent HR assistant. I can help you with:

• **Job Description Generation** — Create professional, ATS-optimized job descriptions
• **Resume Analysis** — Extract skills, experience, and generate summaries
• **Candidate Fit Analysis** — Match candidates to roles based on skills and requirements
• **Interview Summaries** — Compile structured interview feedback
• **Candidate Ranking** — Score and rank candidates by role fit
• **Offer Generation** — Draft professional offer emails and contracts

How can I assist you today?`,

  jd: `## Senior AI Engineer — Job Description

**Company:** TalentFlow Client | **Location:** Riyadh, KSA | **Type:** Full-time

### Job Summary
We are seeking an exceptional Senior AI Engineer to join our rapidly growing AI division. You will design, build, and deploy production-grade machine learning systems and LLM-powered solutions at enterprise scale.

### Key Responsibilities
- Design and implement end-to-end ML pipelines using TensorFlow and PyTorch
- Fine-tune and deploy large language models (LLMs) for domain-specific applications
- Build robust MLOps infrastructure using Kubernetes, MLflow, and CI/CD pipelines
- Collaborate with product and data teams to translate business needs into AI solutions
- Mentor junior engineers and contribute to architecture decisions

### Qualifications
- 6+ years of experience in machine learning or AI engineering
- Deep expertise in Python, TensorFlow, PyTorch, and MLOps tooling
- Experience with LLM fine-tuning, RAG architectures, and prompt engineering
- Strong understanding of cloud ML platforms (AWS SageMaker, Azure ML, Vertex AI)
- Bachelor's or Master's in Computer Science, Data Science, or related field

### Languages: English required; Arabic is a strong asset
### Compensation: $120,000 – $160,000 annually`,

  resume: `## AI-Generated Resume Summary

**Candidate Profile:** Senior Data Engineer

**Experience Level:** Senior (7 years)

**Professional Summary:**
Highly experienced Data Engineer with 7 years of expertise in building scalable data pipelines using Apache Spark and Kafka. Proven track record in designing real-time streaming architectures and batch processing systems for enterprise clients. Strong background in cloud data platforms and modern ELT tooling.

**Key Skills Extracted:**
- Apache Spark, Kafka, dbt, Airflow
- Python, Scala, SQL
- Databricks, Snowflake, AWS Glue
- Data modeling, pipeline optimization

**Suggested Roles:**
✅ Data Engineering Lead
✅ Senior Data Engineer
✅ Platform Data Architect

**Match Score: 91%** for Data Engineering Lead role`,

  fit: `## Candidate Fit Analysis

**Candidate Skills:** Python, Machine Learning, NLP
**Target Role:** AI Instructor (Arabic-speaking required)

### Fit Assessment: ⭐⭐⭐⭐⭐ Excellent Match (94%)

| Criteria | Score | Notes |
|----------|-------|-------|
| Technical Skills | 5/5 | Python + ML + NLP — perfect alignment |
| Teaching Ability | Requires verification | Check teaching experience |
| Language Fit | ✅ Arabic fluent | Critical requirement met |
| Domain Expertise | 4/5 | Strong ML, NLP is bonus |

### Recommendation: **SHORTLIST** — Schedule technical interview + teaching demo

### Key Strengths:
- NLP expertise is rare and highly valued for AI instruction
- Arabic fluency is a hard requirement — candidate meets it
- ML background directly maps to curriculum needs

### Suggested Interview Questions:
1. "Explain transformer architecture to a non-technical audience"
2. "How would you structure an 8-week ML bootcamp?"
3. "Describe your experience teaching Arabic-speaking professionals"`,
};

function getAIResponse(message) {
  const msg = message.toLowerCase();
  if (
    msg.includes("job description") ||
    msg.includes("jd") ||
    msg.includes("generate")
  )
    return responses.jd;
  if (msg.includes("resume") || msg.includes("summarize") || msg.includes("cv"))
    return responses.resume;
  if (msg.includes("fit") || msg.includes("analyze") || msg.includes("match"))
    return responses.fit;
  return `I understand you're asking about: **"${message}"**

Based on your request, here's my analysis:

This is a great question for our HR workflow. Based on TalentFlow's candidate database and current open roles, I can provide:

1. **Targeted insights** from the 20 candidates in our system
2. **Role-specific recommendations** based on skills matching
3. **Market benchmarks** for compensation and availability

Would you like me to:
- Generate a detailed analysis report?
- Search the talent pool for matching candidates?
- Create a structured evaluation framework?

Just let me know how to proceed!`;
}

export default function AIAssistant() {
  const [messages, setMessages] = useState([
    { role: "assistant", content: responses.default, time: "Now" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = (text) => {
    if (!text.trim()) return;
    const userMsg = { role: "user", content: text, time: "Now" };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    setTimeout(() => {
      const aiMsg = {
        role: "assistant",
        content: getAIResponse(text),
        time: "Now",
      };
      setMessages((prev) => [...prev, aiMsg]);
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div
          className="p-2.5 rounded-2xl"
          style={{ background: "linear-gradient(135deg, #0A4174, #4E8EA2)" }}
        >
          <Sparkles size={20} className="text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-800">AI Assistant</h1>
          <p className="text-slate-500 text-sm">
            Powered by advanced AI for HR workflows
          </p>
        </div>
      </div>

      {/* Capabilities */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {capabilities.map(({ icon: Icon, label, prompt }) => (
          <button
            key={label}
            onClick={() => sendMessage(prompt)}
            className="p-3 bg-white border border-slate-100 rounded-2xl text-center hover:border-blue-200 hover:bg-blue-50 transition-all group"
          >
            <Icon
              size={20}
              className="mx-auto mb-2 text-blue-500 group-hover:text-blue-700"
            />
            <p className="text-xs text-slate-600 group-hover:text-blue-700 leading-tight">
              {label}
            </p>
          </button>
        ))}
      </div>

      {/* Chat */}
      <Card className="overflow-hidden">
        {/* Messages */}
        <div className="h-[500px] overflow-y-auto p-6 space-y-4 bg-slate-50/50">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
            >
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${msg.role === "assistant" ? "text-white" : "bg-slate-200"}`}
                style={
                  msg.role === "assistant"
                    ? {
                        background: "linear-gradient(135deg, #0A4174, #4E8EA2)",
                      }
                    : {}
                }
              >
                {msg.role === "assistant" ? (
                  <Bot size={16} />
                ) : (
                  <User size={16} className="text-slate-600" />
                )}
              </div>
              <div
                className={`max-w-2xl rounded-2xl px-4 py-3 ${msg.role === "assistant" ? "bg-white shadow-sm border border-slate-100" : "text-white"}`}
                style={
                  msg.role === "user"
                    ? {
                        background: "linear-gradient(135deg, #0A4174, #4E8EA2)",
                      }
                    : {}
                }
              >
                <div
                  className={`text-sm whitespace-pre-wrap leading-relaxed ${msg.role === "user" ? "text-white" : "text-slate-700"}`}
                >
                  {msg.content.split("\n").map((line, j) => {
                    if (line.startsWith("## "))
                      return (
                        <h3 key={j} className="font-bold text-base mb-2">
                          {line.slice(3)}
                        </h3>
                      );
                    if (line.startsWith("### "))
                      return (
                        <h4 key={j} className="font-semibold mb-1 mt-2">
                          {line.slice(4)}
                        </h4>
                      );
                    if (line.startsWith("- "))
                      return (
                        <p key={j} className="ml-3">
                          • {line.slice(2)}
                        </p>
                      );
                    if (line.startsWith("**") && line.endsWith("**"))
                      return (
                        <p key={j} className="font-semibold">
                          {line.slice(2, -2)}
                        </p>
                      );
                    return <p key={j}>{line}</p>;
                  })}
                </div>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex gap-3">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center text-white flex-shrink-0"
                style={{
                  background: "linear-gradient(135deg, #0A4174, #4E8EA2)",
                }}
              >
                <Bot size={16} />
              </div>
              <div className="bg-white rounded-2xl px-4 py-3 shadow-sm border border-slate-100 flex items-center gap-1">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-slate-100 bg-white">
          <div className="flex gap-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage(input);
                }
              }}
              placeholder="Ask anything about candidates, roles, or hiring..."
              className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
            />

            <button
              onClick={() => sendMessage(input)}
              disabled={!input.trim() || loading}
              className="px-4 py-2.5 rounded-xl text-white transition-all disabled:opacity-50"
              style={{
                background: "linear-gradient(135deg, #0A4174, #4E8EA2)",
              }}
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
}
