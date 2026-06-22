import { useState, useEffect } from "react";
import { TechIcon, InterestIcon } from "./icons";

export function SkillChip({ skill, accent, dense }) {
  const [hover, setHover] = useState(false);
  return (
    <span
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        gap: 6,
        padding: "6px 10px",
        height: 34,
        borderRadius: 999,
        background: hover ? `${accent}14` : "rgba(15,20,28,0.04)",
        border: `1px solid ${hover ? accent + "55" : "rgba(15,20,28,0.08)"}`,
        fontSize: 12,
        color: hover ? accent : "#23272F",
        fontWeight: 500,
        transition: "all 180ms ease",
        cursor: "default",
        fontFamily: "'JetBrains Mono', monospace",
        letterSpacing: "-0.01em",
        whiteSpace: "nowrap",
        overflow: "hidden",
      }}
    >
      <TechIcon name={skill.name} size={dense ? 14 : 15} sw={1.7} />
      {skill.name}
    </span>
  );
}

export function ExperienceEntry({ job, accent, dense, defaultOpen = false, forceOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const isOpen = forceOpen || open;
  return (
    <div
      style={{
        borderLeft: `2px solid ${isOpen ? accent : "rgba(15,20,28,0.08)"}`,
        paddingLeft: dense ? 14 : 18,
        marginLeft: 4,
        position: "relative",
        transition: "border-color 200ms ease",
      }}
    >
      <span
        style={{
          position: "absolute",
          left: -5,
          top: dense ? 8 : 10,
          width: 8,
          height: 8,
          borderRadius: 999,
          background: isOpen ? accent : "#fff",
          border: `2px solid ${accent}`,
          transition: "background 200ms ease",
        }}
      />
      <button
        onClick={() => setOpen((v) => !v)}
        style={{
          display: "flex",
          width: "100%",
          alignItems: "baseline",
          justifyContent: "space-between",
          gap: 16,
          background: "none",
          border: "none",
          padding: 0,
          textAlign: "left",
          cursor: "pointer",
          color: "inherit",
          fontFamily: "inherit",
        }}
      >
        <div style={{ minWidth: 0, flex: 1 }}>
          <div
            style={{
              fontWeight: 600,
              fontSize: dense ? 15 : 16,
              color: "#23272F",
              letterSpacing: "-0.01em",
            }}
          >
            {job.role}
            <span style={{ color: accent, fontWeight: 600 }}>{"  ·  "}{job.company}</span>
          </div>
          <div
            style={{
              fontSize: dense ? 11.5 : 12.5,
              color: "#5F6772",
              marginTop: 3,
              fontFamily: "'JetBrains Mono', monospace",
              letterSpacing: "-0.01em",
            }}
          >
            {job.period}  ·  {job.location}
          </div>
        </div>
        <span
          aria-hidden="true"
          style={{
            color: accent,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 13,
            transform: isOpen ? "rotate(90deg)" : "rotate(0deg)",
            transition: "transform 220ms ease",
            display: "inline-block",
            lineHeight: 1,
          }}
        >
          ›
        </span>
      </button>
      <div
        style={{
          fontSize: dense ? 13 : 13.5,
          color: "#3D434C",
          marginTop: 6,
          lineHeight: 1.55,
        }}
      >
        {job.summary}
      </div>
      <div
        style={{
          maxHeight: isOpen ? 800 : 0,
          opacity: isOpen ? 1 : 0,
          overflow: "hidden",
          transition: "max-height 380ms ease, opacity 280ms ease, margin-top 280ms ease",
          marginTop: isOpen ? (dense ? 8 : 10) : 0,
        }}
      >
        <ul
          style={{
            margin: 0,
            paddingLeft: 18,
            display: "flex",
            flexDirection: "column",
            gap: dense ? 5 : 7,
            fontSize: dense ? 12.5 : 13.5,
            color: "#3D434C",
            lineHeight: 1.55,
          }}
        >
          {job.bullets.map((b, i) => (
            <li key={i} style={{ paddingLeft: 2 }}>{b}</li>
          ))}
        </ul>
        {job.stack && job.stack.length > 0 && (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 6,
              marginTop: dense ? 8 : 10,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11,
              color: "#5F6772",
              letterSpacing: "-0.01em",
            }}
          >
            <span style={{ color: "#9098A4" }}>stack:</span>
            {job.stack.map((s, i) => (
              <span key={s} style={{ color: accent, fontWeight: 500 }}>
                {s}{i < job.stack.length - 1 ? "," : ""}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function SectionHeading({ children, accent, size = "md" }) {
  return (
    <h2
      style={{
        margin: 0,
        marginBottom: size === "lg" ? 14 : 10,
        fontSize: size === "lg" ? 13 : 11,
        fontFamily: "'JetBrains Mono', monospace",
        fontWeight: 600,
        textTransform: "uppercase",
        letterSpacing: "0.14em",
        color: accent,
        display: "flex",
        alignItems: "center",
        gap: 10,
      }}
    >
      <span
        style={{
          width: 14,
          height: 1.5,
          background: accent,
          display: "inline-block",
        }}
      />
      {children}
    </h2>
  );
}

export function FadeIn({ children, delay = 0, className = "" }) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShown(true), 40 + delay);
    return () => clearTimeout(t);
  }, [delay]);
  return (
    <div
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "translateY(0)" : "translateY(12px)",
        transition: "opacity 600ms ease, transform 600ms cubic-bezier(.2,.7,.3,1)",
      }}
    >
      {children}
    </div>
  );
}

export function InterestTag({ name, accent }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        fontSize: 11.5,
        padding: "5px 10px 5px 8px",
        borderRadius: 999,
        background: "rgba(15,20,28,0.04)",
        border: "1px solid rgba(15,20,28,0.07)",
        color: "#3D434C",
        fontFamily: "'JetBrains Mono', monospace",
        letterSpacing: "-0.01em",
      }}
    >
      <InterestIcon name={name} size={14} sw={1.7} />
      {name}
    </span>
  );
}
