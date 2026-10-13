import { AppIcon } from "../components/common/AppIcon";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { SUBJECTS, QUESTIONS } from "../data/subjectQuestions";

// ── Subject Card ──────────────────────────────────────────────────────────────
function SubjectCard({ subject }) {
  const [hovered, setHovered] = useState(false);
  const navigate = useNavigate();
  const qCount = QUESTIONS[subject.id]?.length ?? 0;

  return (
    <div
      onClick={() => navigate(`/question-bank/${subject.id}`)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "var(--card)",
        border: `1px solid ${hovered ? "var(--border-hover)" : "var(--glass-border)"}`,
        borderRadius: 20,
        padding: "24px 22px",
        cursor: "pointer",
        transition: "all 0.25s cubic-bezier(0.4,0,0.2,1)",
        transform: hovered ? "translateY(-5px)" : "none",
        boxShadow: hovered ? "0 14px 36px rgba(0,0,0,0.12)" : "0 2px 8px rgba(0,0,0,0.06)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Icon + Badge */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 16, position: "relative" }}>
        <div style={{
          width: 50, height: 50, borderRadius: 14,
          background: "var(--bg2)",
          border: "1px solid var(--glass-border)",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "var(--primary)",
          transition: "transform 0.25s",
          transform: hovered ? "scale(1.08)" : "none",
        }}>
          <AppIcon name={subject.icon} size={24} color="var(--primary)" />
        </div>
        <span style={{
          fontSize: 10, fontWeight: 700, padding: "4px 10px",
          borderRadius: 99, letterSpacing: "0.06em", textTransform: "uppercase",
          background: "var(--bg2)", color: "var(--text-muted)",
          border: "1px solid var(--glass-border)",
          alignSelf: "flex-start",
        }}>
          {subject.difficulty}
        </span>
      </div>

      {/* Name */}
      <h3 style={{
        fontSize: 16, fontWeight: 800, fontFamily: "'Sora', sans-serif",
        color: hovered ? "var(--violet-light)" : "var(--text)",
        marginBottom: 6, letterSpacing: "-0.3px",
        transition: "color 0.25s",
        lineHeight: 1.2,
      }}>
        {subject.shortName}
      </h3>
      <p style={{
        fontSize: 13, color: "var(--text)", marginBottom: 14, lineHeight: 1.55,
        display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden",
      }}>
        {subject.description}
      </p>

      {/* Tags row */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
        {subject.topics.slice(0, 3).map(t => (
          <span key={t} style={{
            fontSize: 10, fontWeight: 600, padding: "3px 9px", borderRadius: 99,
            background: "var(--bg2)", color: "var(--text-muted)",
            border: "1px solid var(--glass-border)",
          }}>{t}</span>
        ))}
        {subject.topics.length > 3 && (
          <span style={{ fontSize: 10, color: "var(--text-muted)", padding: "3px 6px" }}>
            +{subject.topics.length - 3} more
          </span>
        )}
      </div>

      {/* Footer */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        paddingTop: 12, borderTop: "1px solid var(--glass-border)",
        transition: "border-color 0.25s",
      }}>
        <span style={{ fontSize: 12, color: "var(--text-muted)", fontWeight: 500 }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}><AppIcon name="clipboard" size={12} /> <strong style={{ color: "var(--text)" }}>{qCount}</strong> Questions</span>
        </span>
        <span style={{
          fontSize: 12, fontWeight: 700, color: "var(--violet-light)",
          opacity: hovered ? 1 : 0,
          transform: hovered ? "translateX(0)" : "translateX(-8px)",
          transition: "all 0.2s",
        }}>
          Start →
        </span>
      </div>
    </div>
  );
}

// ── Stats strip ───────────────────────────────────────────────────────────────
function StatsStrip() {
  const totalQs = Object.values(QUESTIONS).reduce((sum, qs) => sum + qs.length, 0);
  const stats = [
    { val: SUBJECTS.length, label: "Subjects" },
    { val: totalQs + "+", label: "Questions" },
    { val: "100%", label: "Free & Offline" },
    { val: "Instant", label: "Results" },
  ];
  return (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
      {stats.map(({ val, label }) => (
        <div key={label} style={{
          background: "var(--card)", border: "1px solid var(--border)",
          borderRadius: 14, padding: "10px 18px", textAlign: "center", minWidth: 88,
          boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
        }}>
          <div style={{
            fontSize: 20, fontWeight: 900, fontFamily: "'Sora', sans-serif",
            background: "var(--accent-gradient)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            letterSpacing: "-0.5px",
          }}>{val}</div>
          <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2, fontWeight: 500 }}>{label}</div>
        </div>
      ))}
    </div>
  );
}

// ── Main QuestionBank landing page ────────────────────────────────────────────
export default function QuestionBank() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const difficulties = ["all", "Easy–Medium", "Medium", "Medium–Hard", "Hard"];

  const filtered = SUBJECTS.filter(s => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.shortName.toLowerCase().includes(search.toLowerCase()) ||
      s.topics.some(t => t.toLowerCase().includes(search.toLowerCase()));
    const matchFilter = filter === "all" || s.difficulty === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", color: "var(--text)" }}>
      <Navbar />
      <div style={{ paddingTop: 68 }}>
        {/* ── Hero ── */}
      <div style={{
        background: "linear-gradient(180deg, rgba(124,58,237,0.09) 0%, transparent 100%)",
        borderBottom: "1px solid var(--border)",
        padding: "36px 40px 24px",
        position: "relative", overflow: "hidden",
      }}>
        {/* Top glow line */}
        <div style={{
          position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
          width: 700, height: 2,
          background: "linear-gradient(90deg, transparent, var(--accent-border), transparent)",
        }} />

        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          {/* Breadcrumb */}
          <Link to="/" style={{
            fontSize: 13, color: "var(--text-muted)", textDecoration: "none",
            display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 20,
            transition: "color 0.15s",
          }}
            onMouseEnter={e => e.currentTarget.style.color = "var(--violet-light)"}
            onMouseLeave={e => e.currentTarget.style.color = "var(--text-muted)"}
          >
            ← Back to Home
          </Link>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 20, marginBottom: 20 }}>
            <div style={{ maxWidth: 640 }}>
              {/* Borderless Eyebrow */}
              <div className="glow-pill" style={{ marginBottom: 12 }}>
                <span style={{ width: 18, height: 1.5, background: "var(--violet-light)", display: "inline-block", borderRadius: 2 }} />
                <span>Subject-wise Question Bank</span>
              </div>
              <h1 style={{
                fontSize: "clamp(26px, 4vw, 42px)", fontWeight: 900,
                fontFamily: "'Sora', sans-serif", letterSpacing: "-1.5px",
                marginBottom: 10, lineHeight: 1.15,
              }}>
                Master Every{" "}
                <span style={{
                  background: "var(--accent-gradient)",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                }}>
                  CS Topic
                </span>
              </h1>
              <p style={{ color: "var(--text-muted)", fontSize: 15, lineHeight: 1.6, margin: 0 }}>
                Structured question banks for core CS subjects — browse & learn at your own pace,
                or take a timed test to check your readiness. No internet needed after load.
              </p>
            </div>

            <StatsStrip />
          </div>

          {/* Filters row */}
          <div style={{
            display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center",
            paddingTop: 16, borderTop: "1px solid var(--border)",
          }}>
            {/* Search */}
            <div style={{ position: "relative" }}>
              <input
                className="input"
                placeholder="Search subjects or topics…"
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{ paddingLeft: 38, width: 280, fontSize: 13 }}
              />
              <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", display: "flex", alignItems: "center", color: "var(--text-muted)" }}><AppIcon name="search" size={14} color="var(--text-muted)" /></span>
            </div>

            {/* Difficulty filter pills */}
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {difficulties.map(d => (
                <button key={d} onClick={() => setFilter(d)} style={{
                  padding: "7px 14px", borderRadius: 99, fontSize: 12, fontWeight: 600, cursor: "pointer",
                  border: `1px solid ${filter === d ? "var(--accent-strong)" : "var(--border)"}`,
                  background: filter === d ? "var(--accent-soft)" : "transparent",
                  color: filter === d ? "var(--accent)" : "var(--text-muted)",
                  transition: "all 0.2s",
                }}>
                  {d === "all" ? "All Levels" : d}
                </button>
              ))}
            </div>

            <div style={{ marginLeft: "auto", fontSize: 13, color: "var(--text-muted)" }}>
              Showing <strong style={{ color: "var(--text)" }}>{filtered.length}</strong> of {SUBJECTS.length} subjects
            </div>
          </div>
        </div>
      </div>

      {/* ── Subject Grid ── */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "36px 40px 80px" }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 0", color: "var(--text-muted)" }}>
            <div style={{ marginBottom: 12, display: "flex", justifyContent: "center" }}><AppIcon name="search" size={36} color="var(--text-muted)" /></div>
            <div style={{ fontWeight: 600, color: "var(--text-dim)" }}>No subjects match "{search}"</div>
          </div>
        ) : (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: 20,
          }}>
            {filtered.map((subject, i) => (
              <div key={subject.id} style={{ animation: `fade-up 0.4s ease both`, animationDelay: `${i * 0.06}s` }}>
                <SubjectCard subject={subject} />
              </div>
            ))}
          </div>
        )}

        {/* Coming soon footer */}
        <div style={{
          marginTop: 40, border: "1px dashed rgba(255,255,255,0.07)",
          borderRadius: 16, padding: "24px", textAlign: "center", color: "var(--text-muted)", fontSize: 13,
        }}>
          <div style={{ marginBottom: 8, display: "flex", justifyContent: "center" }}><AppIcon name="zap" size={22} color="var(--violet-light)" /></div>
          <div style={{ fontWeight: 600, color: "var(--text-dim)", marginBottom: 4 }}>More subjects coming soon</div>
          <div>Compiler Design, Computer Architecture, Discrete Maths, and more are on the way.</div>
        </div>
      </div>
    </div>
    </div>
  );
}
