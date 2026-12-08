import { AppIcon } from "../components/common/AppIcon";
import { useState, useEffect, useRef } from "react";
import { useNavigate, Link, useSearchParams } from "react-router-dom";
import api from "../api/api";
import { useInterview } from "../context/InterviewContext";
import ThemeToggle from "../components/ThemeToggle";

const MANUAL_QUESTION_BANK = [
  { id: "manual-basic-1", type: "text", difficulty: "Basic", question: "Tell me about yourself and your background." },
  { id: "manual-basic-2", type: "text", difficulty: "Basic", question: "Why do you want to work in this role?" },
  { id: "manual-basic-3", type: "text", difficulty: "Basic", question: "What are your greatest strengths?" },
  { id: "manual-basic-4", type: "text", difficulty: "Basic", question: "What is your biggest weakness, and how are you improving it?" },
  { id: "manual-basic-5", type: "text", difficulty: "Basic", question: "Why should we hire you?" },
  { id: "manual-basic-6", type: "text", difficulty: "Basic", question: "What motivates you to do your best work?" },
  { id: "manual-basic-7", type: "text", difficulty: "Basic", question: "Where do you see yourself in three years?" },
  { id: "manual-basic-8", type: "text", difficulty: "Basic", question: "How do you stay organized and manage your daily tasks?" },
  { id: "manual-basic-9", type: "text", difficulty: "Basic", question: "How do you prefer to receive feedback?" },
  { id: "manual-basic-10", type: "text", difficulty: "Basic", question: "What do you know about our company?" },

  { id: "manual-medium-1", type: "text", difficulty: "Medium", question: "Describe a challenging project you worked on and your contribution." },
  { id: "manual-medium-2", type: "text", difficulty: "Medium", question: "Tell me about a time you had to learn something quickly." },
  { id: "manual-medium-3", type: "text", difficulty: "Medium", question: "How do you handle conflicts in a team?" },
  { id: "manual-medium-4", type: "text", difficulty: "Medium", question: "Describe a mistake you made and what you learned from it." },
  { id: "manual-medium-5", type: "text", difficulty: "Medium", question: "How do you prioritize tasks when everything feels urgent?" },
  { id: "manual-medium-6", type: "text", difficulty: "Medium", question: "Tell me about a time you disagreed with a teammate or manager." },
  { id: "manual-medium-7", type: "text", difficulty: "Medium", question: "How do you handle tight deadlines without compromising quality?" },
  { id: "manual-medium-8", type: "text", difficulty: "Medium", question: "Describe a situation where you improved a process or solved a recurring problem." },
  { id: "manual-medium-9", type: "text", difficulty: "Medium", question: "How do you explain a complex technical concept to a non-technical person?" },
  { id: "manual-medium-10", type: "text", difficulty: "Medium", question: "Tell me about a time you had to take initiative without being asked." },
  { id: "manual-medium-11", type: "text", difficulty: "Medium", question: "How do you ensure code quality and maintainability in your work?" },
  { id: "manual-medium-12", type: "text", difficulty: "Medium", question: "How do you test an application or API before deployment?" },

  { id: "manual-hard-1", type: "text", difficulty: "Hard", question: "Design a scalable system for handling high-traffic requests. Explain the trade-offs." },
  { id: "manual-hard-2", type: "text", difficulty: "Hard", question: "How would you migrate a monolithic application to microservices without downtime?" },
  { id: "manual-hard-3", type: "text", difficulty: "Hard", question: "How would you investigate latency that appears only during peak traffic?" },
  { id: "manual-hard-4", type: "text", difficulty: "Hard", question: "Describe how you would design a distributed caching layer for global users." },
  { id: "manual-hard-5", type: "text", difficulty: "Hard", question: "How do you maintain data consistency across distributed services?" },
  { id: "manual-hard-6", type: "text", difficulty: "Hard", question: "What trade-offs would you consider when choosing availability over consistency?" },
  { id: "manual-hard-7", type: "text", difficulty: "Hard", question: "How would you plan a zero-downtime database migration?" },
  { id: "manual-hard-8", type: "text", difficulty: "Hard", question: "Describe your approach to incident management and a postmortem." },
  { id: "manual-hard-9", type: "text", difficulty: "Hard", question: "How would you improve the performance of a slow application in production?" },
  { id: "manual-hard-10", type: "text", difficulty: "Hard", question: "How would you secure an application that processes sensitive customer data?" },
];

function getQuestionDifficulty(question) {
  const text = question.toLowerCase();
  const hardMarkers = [
    "scalable", "microservice", "distributed", "architecture", "migration", "downtime",
    "complex", "security", "latency", "peak traffic", "incident", "postmortem", "trade-off",
    "consistency", "availability", "performance optimization", "high-traffic", "caching layer"
  ];
  if (hardMarkers.some(marker => text.includes(marker))) return "Hard";

  const mediumMarkers = [
    "challenging", "project", "deadline", "team", "conflict", "debug", "production",
    "code quality", "maintainability", "system design", "api", "database", "mentor",
    "disagree", "technical debt", "learn something quickly", "prioritize", "mistake"
  ];
  if (mediumMarkers.some(marker => text.includes(marker))) return "Medium";

  return "Basic";
}

function sortInterviewQuestions(questions) {
  const difficultyRank = { Basic: 0, Medium: 1, Hard: 2 };
  return [...questions]
    .map(question => ({
      ...question,
      difficulty: question.difficulty || getQuestionDifficulty(question.question || ""),
    }))
    .sort((a, b) => {
      const aText = (a.question || "").toLowerCase();
      const bText = (b.question || "").toLowerCase();
      const aIntroduction = aText.includes("tell me about yourself") ? 0 : 1;
      const bIntroduction = bText.includes("tell me about yourself") ? 0 : 1;
      if (aIntroduction !== bIntroduction) return aIntroduction - bIntroduction;
      return difficultyRank[a.difficulty] - difficultyRank[b.difficulty];
    });
}

const STEPS = [
  {
    name: "role",
    label: "Job Role",
    subtitle: "What position are you interviewing for?",
    options: [
      { value: "Software Engineer",   icon: "code" },
      { value: "Frontend Developer",  icon: "layout" },
      { value: "Backend Developer",   icon: "terminal" },
      { value: "Full Stack Developer",icon: "layers" },
      { value: "Data Analyst",        icon: "bar-chart" },
      { value: "DevOps Engineer",     icon: "zap" },
    ],
  },
  {
    name: "count",
    label: "Number of Questions",
    subtitle: "How many questions would you like?",
    options: [
      { value: "5",  icon: "clock", desc: "~5 min" },
      { value: "8",  icon: "target", desc: "~8 min" },
      { value: "10", icon: "trophy", desc: "~12 min" },
    ],
  },
  { name: "questions", label: "Choose Questions", subtitle: "Select the questions you want to answer.", isQuestionStep: true },
  { name: "_miccheck", label: "Mic Check", subtitle: "Let's make sure your microphone is working.", isMicCheck: true },
];

// ── Mic visualiser pulse ──────────────────────────────────────────────────────
function MicRing({ active }) {
  return (
    <div style={{ position: "relative", width: 100, height: 100, display: "flex", alignItems: "center", justifyContent: "center" }}>
      {active && [1, 2, 3].map(i => (
        <div key={i} style={{
          position: "absolute", width: 100, height: 100, borderRadius: "50%",
          border: "2px solid var(--accent-border)",
          animation: `mcRipple 1.8s ease-out ${i * 0.4}s infinite`,
        }} />
      ))}
      <div style={{
        width: 72, height: 72, borderRadius: "50%",
        background: active
          ? "var(--accent-gradient)"
          : "var(--accent-soft)",
        border: "2px solid var(--accent-border)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 28,
        boxShadow: active ? "0 0 30px var(--accent-border)" : "none",
        transition: "all 0.35s cubic-bezier(0.4,0,0.2,1)",
        position: "relative", zIndex: 1,
      }}>
        <AppIcon name="mic" size={24} color={active ? "#fff" : "var(--accent)"} />
      </div>
    </div>
  );
}

export default function VoiceSetup() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const selectionMode = searchParams.get("mode") === "manual" ? "manual" : "ai";
  const setupSteps = selectionMode === "manual"
    ? STEPS.filter(stepItem => stepItem.name !== "count")
    : STEPS.filter(stepItem => stepItem.name !== "questions");
  const { setInterviewData } = useInterview();

  const [step, setStep]   = useState(0);
  const [form, setForm]   = useState({ role: "", count: "8", selectedQuestionIds: [] });
  const [availableQuestions, setAvailableQuestions] = useState([]);
  const [questionSearch, setQuestionSearch] = useState("");
  const [questionsLoading, setQuestionsLoading] = useState(false);
  const [questionsError, setQuestionsError] = useState("");
  const [micState, setMicState] = useState("idle"); // idle | listening | success | error
  const [micText, setMicText]   = useState("");
  const srRef = useRef(null);

  const current  = setupSteps[step];
  const isLast   = step === setupSteps.length - 1;
  const filteredQuestions = availableQuestions.filter(question => {
    const searchText = questionSearch.trim().toLowerCase();
    if (!searchText) return true;
    return `${question.question || ""} ${question.difficulty || getQuestionDifficulty(question.question || "")}`
      .toLowerCase()
      .includes(searchText);
  });

  const selectedCount = form.selectedQuestionIds.length;
  const requiredCount = selectionMode === "manual" ? selectedCount : (parseInt(form.count) || 8);
  const canNext  = current.isMicCheck
    ? micState === "success"
    : current.isQuestionStep
      ? selectedCount > 0
      : !!form[current.name];

  const select = (v) => setForm(p => ({ ...p, [current.name]: v }));

  // ── Mic check ──────────────────────────────────────────────────────────────
  const startMicTest = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { setMicState("error"); return; }
    const sr = new SR();
    srRef.current = sr;
    sr.lang = "en-US"; sr.continuous = false; sr.interimResults = true;
    sr.onstart  = () => setMicState("listening");
    sr.onresult = (e) => {
      const t = Array.from(e.results).map(r => r[0].transcript).join("");
      setMicText(t);
    };
    sr.onend = () => {
      setMicState(prev => prev === "listening" ? "success" : prev);
    };
    sr.onerror = () => setMicState("error");
    sr.start();
    setTimeout(() => { try { sr.stop(); } catch {} }, 5000);
  };
  const stopMicTest = () => { try { srRef.current?.stop(); } catch {} };

  useEffect(() => () => { try { srRef.current?.stop(); } catch {} }, []);

  useEffect(() => {
    if (!form.role) return;
    let cancelled = false;
    setQuestionsLoading(true);
    setQuestionsError("");
    api.post("/generate-questions", {
      role: form.role,
      experience: "Fresher",
      language: "English",
      difficulty: "Medium",
      company: null,
    }).then(response => {
      if (cancelled) return;
      const generatedText = (response.data.questions || []).filter(q => q.type === "text");
      const supplement = [
        "Tell me about yourself and your background.",
        `What are your core strengths as a ${form.role}?`,
        "Describe a challenging project you worked on.",
        "How do you handle tight deadlines?",
        "Where do you see yourself in 3 years?",
        "Tell me about a time you had to learn something quickly.",
        "How do you handle conflicts in a team?",
        "What motivates you to do your best work?",
        "Describe a mistake you made and what you learned from it.",
        "How do you prioritize tasks when everything feels urgent?",
      ].map((question, index) => ({ id: `voice-${index + 1}`, type: "text", question }));
      const textQuestions = [...generatedText];
      MANUAL_QUESTION_BANK.forEach(question => {
        if (!textQuestions.some(existing => existing.question.toLowerCase() === question.question.toLowerCase())) {
          textQuestions.push(question);
        }
      });
      supplement.forEach(question => {
        if (!textQuestions.some(existing => existing.question.toLowerCase() === question.question.toLowerCase())) {
          textQuestions.push(question);
        }
      });
      setAvailableQuestions(sortInterviewQuestions(textQuestions));
      setForm(previous => ({
        ...previous,
        selectedQuestionIds: selectionMode === "manual"
          ? []
          : textQuestions.slice(0, parseInt(previous.count) || 8).map(q => q.id),
      }));
    }).catch(() => {
      if (cancelled) return;
      const fallback = [
        "Tell me about yourself and your background.",
        `What are your core strengths as a ${form.role}?`,
        "Describe a challenging project you worked on.",
        "How do you handle tight deadlines?",
        "Where do you see yourself in 3 years?",
        "Tell me about a time you had to learn something quickly.",
        "How do you handle conflicts in a team?",
        "What motivates you to do your best work?",
        "Describe a mistake you made and what you learned from it.",
        "How do you prioritize tasks when everything feels urgent?",
      ].map((question, index) => ({ id: `voice-${index + 1}`, type: "text", question }));
      const expandedFallback = [...MANUAL_QUESTION_BANK, ...fallback];
      setAvailableQuestions(sortInterviewQuestions(expandedFallback));
      setForm(previous => ({
        ...previous,
        selectedQuestionIds: selectionMode === "manual"
          ? []
          : fallback.slice(0, parseInt(previous.count) || 8).map(q => q.id),
      }));
      setQuestionsError("Using the built-in question bank because the AI question service was unavailable.");
    }).finally(() => {
      if (!cancelled) setQuestionsLoading(false);
    });
    return () => { cancelled = true; };
  }, [form.role, form.count, selectionMode]);

  const toggleQuestion = (questionId) => {
    setForm(previous => {
      const selected = previous.selectedQuestionIds;
      if (selected.includes(questionId)) {
        return { ...previous, selectedQuestionIds: selected.filter(id => id !== questionId) };
      }
      if (selectionMode !== "manual" && selected.length >= requiredCount) return previous;
      return { ...previous, selectedQuestionIds: [...selected, questionId] };
    });
  };

  const launch = () => {
    setInterviewData(p => ({
      ...p,
      role: form.role,
      experience: "Fresher",
      difficulty: "Medium",
      voiceCount: selectionMode === "manual"
        ? form.selectedQuestionIds.length
        : (parseInt(form.count) || 8),
      language: "English",
      company: "",
      pressureMode: false,
      selectionMode,
      voiceQuestions: selectionMode === "manual"
        ? availableQuestions.filter(q => form.selectedQuestionIds.includes(q.id))
        : [],
    }));
    navigate("/voice-interview");
  };

  const next = () => {
    if (!canNext) return;
    if (isLast) { launch(); return; }
    setStep(s => s + 1);
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      padding: "40px 20px", background: "var(--bg)", position: "relative", overflow: "hidden",
    }}>
      {/* Top navigation bar */}
      <div style={{ position: "fixed", top: 16, left: 0, right: 0, zIndex: 50, display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 24px", pointerEvents: "none" }}>
        <Link
          to="/voice"
          style={{
            pointerEvents: "all",
            display: "inline-flex", alignItems: "center", gap: 7,
            fontSize: 13, fontWeight: 700, color: "var(--text-muted)",
            textDecoration: "none",
            background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 99, padding: "6px 14px",
            transition: "all 0.2s",
          }}
          onMouseEnter={e => { e.currentTarget.style.color = "#10b981"; e.currentTarget.style.borderColor = "rgba(16,185,129,0.4)"; }}
          onMouseLeave={e => { e.currentTarget.style.color = "var(--text-muted)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; }}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back
        </Link>
        <div style={{ pointerEvents: "all" }}><ThemeToggle /></div>
      </div>

      <style>{`
        @keyframes mcRipple {
          0%   { transform: scale(1);   opacity: 0.5; }
          100% { transform: scale(2.2); opacity: 0; }
        }
        @keyframes vsSlideIn {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* BG glow */}
      <div style={{
        position: "absolute", top: "20%", left: "50%", transform: "translateX(-50%)",
        width: 500, height: 500, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(16,185,129,0.08) 0%, transparent 70%)",
        filter: "blur(60px)", pointerEvents: "none",
      }} />

      <div style={{ width: "100%", maxWidth: 580, position: "relative" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            marginBottom: 10, padding: "6px 12px", borderRadius: 99,
            background: selectionMode === "manual" ? "rgba(124,58,237,0.10)" : "rgba(16,185,129,0.10)",
            border: `1px solid ${selectionMode === "manual" ? "rgba(124,58,237,0.25)" : "rgba(16,185,129,0.25)"}`,
            color: selectionMode === "manual" ? "#a78bfa" : "#10b981",
            fontSize: 12, fontWeight: 800,
          }}>
            {selectionMode === "manual" ? "Manual Question Selection" : "AI-Generated Interview"}
          </div>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            marginBottom: 12,
            fontSize: 12, fontWeight: 800, color: "#10b981",
            letterSpacing: "0.14em", textTransform: "uppercase",
          }}>
            <span style={{ width: 18, height: 1.5, background: "#10b981", display: "inline-block", borderRadius: 2 }} />
            <span>Step {step + 1} of {setupSteps.length}</span>
            <span style={{ width: 18, height: 1.5, background: "#10b981", display: "inline-block", borderRadius: 2 }} />
          </div>
          <h1 style={{
            fontSize: "clamp(20px, 3vw, 30px)", fontWeight: 900,
            letterSpacing: "-0.5px", fontFamily: "'Sora', sans-serif", marginBottom: 6,
          }}>
            {current.label}
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: 14 }}>{current.subtitle}</p>
        </div>

        {/* Step progress */}
        <div style={{ display: "flex", gap: 4, marginBottom: 28 }}>
          {setupSteps.map((_, i) => (
            <div key={i} style={{
              flex: 1, height: 3, borderRadius: 99,
              background: i <= step
                ? "linear-gradient(90deg, #10b981, #06b6d4)"
                : "rgba(255,255,255,0.06)",
              transition: "background 0.4s",
            }} />
          ))}
        </div>

        {/* Card */}
        <div className="glass" style={{
          padding: 32, marginBottom: 20, borderRadius: 20,
          borderColor: "rgba(16,185,129,0.15)",
          animation: "vsSlideIn 0.35s ease both",
          animationKey: step,
        }}>

          {/* ── Option step ── */}
          {!current.isMicCheck && !current.isQuestionStep && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              {current.options.map(({ value, icon, desc }) => {
                const sel = form[current.name] === value;
                return (
                  <button
                    key={value}
                    onClick={() => select(value)}
                    type="button"
                    style={{
                      display: "flex", alignItems: "center", gap: 10,
                      padding: "12px 20px", borderRadius: 14,
                      border: sel
                        ? "2px solid var(--accent-strong)"
                        : "1px solid var(--accent-border)",
                      background: sel ? "var(--accent-soft)" : "var(--card)",
                      color: sel ? "var(--accent)" : "var(--text-muted)",
                      cursor: "pointer",
                      fontSize: 14, fontWeight: 600,
                      transition: "all 0.2s",
                      boxShadow: sel ? "0 0 0 1px var(--accent-strong)" : "none",
                    }}
                  >
                    <AppIcon name={icon} size={16} />
                    <span>{value}</span>
                    {desc && <span style={{ fontSize: 11, opacity: 0.6 }}>({desc})</span>}
                  </button>
                );
              })}
            </div>
          )}

          {/* ── Question selection step ── */}
          {current.isQuestionStep && (
            <div>
              {questionsLoading ? (
                <div style={{ textAlign: "center", color: "var(--text-muted)", padding: "28px 12px" }}>
                  Loading interview questions…
                </div>
              ) : (
                <>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                    <span style={{ fontSize: 13, color: "var(--text-muted)" }}>
                      Choose one or more questions
                    </span>
                    <span style={{ fontSize: 13, fontWeight: 800, color: selectedCount > 0 ? "#10b981" : "#f59e0b" }}>
                      {selectedCount} selected
                    </span>
                  </div>
                  {questionsError && (
                    <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 12 }}>{questionsError}</div>
                  )}
                  <div style={{ position: "relative", marginBottom: 12 }}>
                    <span style={{ position: "absolute", left: 13, top: "50%", transform: "translateY(-50%)", zIndex: 1, pointerEvents: "none" }}>
                      <AppIcon name="search" size={16} color="var(--text-muted)" />
                    </span>
                    <input
                      type="text"
                      value={questionSearch}
                      onChange={event => setQuestionSearch(event.target.value)}
                      placeholder="Search questions or difficulty (Basic, Medium, Hard)"
                      style={{
                        width: "100%", boxSizing: "border-box",
                        padding: "12px 42px 12px 40px", borderRadius: 12,
                        border: "1px solid var(--border-hover)",
                        background: "var(--card)", color: "var(--text)",
                        fontSize: 13, outline: "none",
                      }}
                    />
                    {questionSearch && (
                      <button
                        type="button"
                        onClick={() => setQuestionSearch("")}
                        aria-label="Clear search"
                        style={{
                          position: "absolute", right: 8, top: "50%", transform: "translateY(-50%)",
                          width: 28, height: 28, borderRadius: 8, border: "none",
                          background: "rgba(255,255,255,0.06)", color: "var(--text-muted)", cursor: "pointer",
                        }}
                      >×</button>
                    )}
                  </div>
                  {filteredQuestions.length === 0 && (
                    <div style={{ padding: "28px 12px", textAlign: "center", color: "var(--text-muted)", fontSize: 13 }}>
                      No questions match “{questionSearch}”
                    </div>
                  )}
                  <div style={{ display: "flex", flexDirection: "column", gap: 9, maxHeight: 330, overflowY: "auto", paddingRight: 4 }}>
                    {filteredQuestions.map((question, index) => {
                      const selected = form.selectedQuestionIds.includes(question.id);
                      return (
                        <button
                          key={question.id}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => toggleQuestion(question.id)}
                          style={{
                            width: "100%", textAlign: "left", cursor: "pointer",
                            display: "flex", alignItems: "flex-start", gap: 12,
                            padding: "12px 14px", borderRadius: 12,
                            border: selected ? "1px solid #10b981" : "1px solid rgba(255,255,255,0.08)",
                            background: selected ? "rgba(16,185,129,0.08)" : "var(--card)",
                            color: "var(--text)", transition: "all 0.2s",
                          }}
                        >
                          <span style={{
                            width: 20, height: 20, borderRadius: 6, flexShrink: 0,
                            display: "grid", placeItems: "center", marginTop: 1,
                            background: selected ? "#10b981" : "var(--bg-secondary, #f1f5f9)",
                            border: selected ? "1px solid #10b981" : "1px solid #94a3b8",
                            color: selected ? "#fff" : "#475569", fontSize: 12, fontWeight: 900,
                          }}>{selected ? "✓" : index + 1}</span>
                          <div style={{ minWidth: 0, flex: 1 }}>
                            <div style={{ fontSize: 13, lineHeight: 1.55 }}>{question.question}</div>
                            <span style={{
                              display: "inline-flex", marginTop: 7, padding: "2px 8px", borderRadius: 99,
                              fontSize: 10, fontWeight: 800,
                              color: question.difficulty === "Hard" ? "#ef4444" : question.difficulty === "Medium" ? "#f59e0b" : "#10b981",
                              background: question.difficulty === "Hard" ? "rgba(239,68,68,0.10)" : question.difficulty === "Medium" ? "rgba(245,158,11,0.10)" : "rgba(16,185,129,0.10)",
                            }}>{question.difficulty || getQuestionDifficulty(question.question)}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          )}

          {/* ── Mic check step ── */}
          {current.isMicCheck && (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>

              {micState === "error" ? (
                <div style={{
                  padding: "20px 24px", borderRadius: 14, textAlign: "center",
                  background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.25)",
                }}>
                  <div style={{ marginBottom: 8, display: "flex", justifyContent: "center" }}><AppIcon name="alert-triangle" size={32} color="#ef4444" /></div>
                  <div style={{ fontWeight: 700, color: "#ef4444", marginBottom: 6 }}>Microphone not detected</div>
                  <div style={{ fontSize: 13, color: "var(--text-muted)", lineHeight: 1.6 }}>
                    Your browser may not support speech recognition,<br/>or mic permission was denied.
                    <br /><strong style={{ color: "var(--text)" }}>Please use Chrome or Edge.</strong>
                  </div>
                </div>
              ) : (
                <>
                  <MicRing active={micState === "listening"} />

                  <div style={{ textAlign: "center" }}>
                    {micState === "idle"    && <p style={{ color: "var(--text-muted)", fontSize: 14 }}>Click the button below and say something.</p>}
                    {micState === "listening" && <p style={{ color: "#10b981", fontSize: 14, fontWeight: 600 }}>Listening — speak now…</p>}
                    {micState === "success"  && <p style={{ color: "#10b981", fontSize: 14, fontWeight: 600 }}>Mic is working perfectly!</p>}
                  </div>

                  {micText && (
                    <div style={{
                      padding: "14px 18px", borderRadius: 12, width: "100%",
                      background: "rgba(16,185,129,0.06)", border: "1px solid rgba(16,185,129,0.2)",
                      fontSize: 14, color: "var(--text-dim)", lineHeight: 1.7, fontStyle: "italic",
                    }}>
                      "{micText}"
                    </div>
                  )}

                  {micState !== "success" ? (
                    <button
                      className="btn"
                      onClick={micState === "listening" ? stopMicTest : startMicTest}
                      style={{
                        background: micState === "listening"
                          ? "linear-gradient(135deg, #ef4444, #dc2626)"
                          : "linear-gradient(135deg, #10b981, #059669)",
                        color: "#fff", border: "none",
                        padding: "13px 32px", fontSize: 14, fontWeight: 700,
                        boxShadow: micState === "listening"
                          ? "0 4px 20px rgba(239,68,68,0.4)"
                          : "0 4px 20px rgba(16,185,129,0.4)",
                      }}
                    >
                      {micState === "listening" ? "Stop" : "Test Microphone"}
                    </button>
                  ) : (
                    <div style={{
                      padding: "10px 20px", borderRadius: 99,
                      background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)",
                      fontSize: 13, color: "#10b981", fontWeight: 700,
                    }}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><AppIcon name="check-circle" size={14} color="#10b981" /> Ready to start your interview!</span>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>

        {/* Navigation */}
        <div style={{ display: "flex", gap: 12 }}>
          {step > 0 && (
            <button
              className="btn btn-outline"
              style={{ flex: 0, padding: "13px 24px", fontSize: 14 }}
              onClick={() => setStep(s => s - 1)}
              type="button"
            >← Back</button>
          )}
          <button
            className="btn"
            style={{
              flex: 1, fontSize: 15, padding: "14px 28px",
              opacity: canNext ? 1 : 0.4,
              background: isLast
                ? "linear-gradient(135deg, #10b981, #059669)"
                : "linear-gradient(135deg, #7c3aed, #5b21b6)",
              color: "#fff", border: "none",
              boxShadow: isLast
                ? "0 4px 24px rgba(16,185,129,0.4)"
                : "0 4px 24px rgba(124,58,237,0.35)",
            }}
            onClick={next}
            disabled={!canNext}
            type="button"
          >
            {isLast
              ? "Begin Voice Interview"
              : `Next: ${setupSteps[step + 1]?.label} →`}
          </button>
        </div>

        {/* Dots */}
        <div style={{ display: "flex", gap: 6, justifyContent: "center", marginTop: 20 }}>
          {setupSteps.map((_, i) => (
            <div key={i} style={{
              width: i === step ? 20 : 6, height: 6, borderRadius: 99,
              background: i <= step ? "#10b981" : "rgba(255,255,255,0.1)",
              transition: "all 0.3s",
            }} />
          ))}
        </div>

      </div>
    </div>
  );
}
