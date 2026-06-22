function Svg({ size = 16, color = "currentColor", sw = 1.7, children }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ flexShrink: 0, display: "block" }}
    >
      {children}
    </svg>
  );
}

function LetterBadge({ label, size = 16, color = "currentColor", sw = 1.7 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      style={{ flexShrink: 0, display: "block" }}
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" stroke={color} strokeWidth={sw} />
      <text
        x="12"
        y="16.2"
        textAnchor="middle"
        fontFamily="'JetBrains Mono', monospace"
        fontSize={label.length > 2 ? 7 : 8.5}
        fontWeight="700"
        fill={color}
      >
        {label}
      </text>
    </svg>
  );
}

const TECH_KEYS = {
  react: "react",
  javascript: "js",
  typescript: "ts",
  redux: "redux",
  angular: "angular",
  html: "html",
  css: "css",
  "node.js": "node",
  node: "node",
  sql: "sql",
  "ibm datastage": "datastage",
  datastage: "datastage",
  "git / github": "git",
  git: "git",
  github: "git",
  jira: "jira",
  agile: "agile",
};

const TECH_BRAND_COLORS = {
  react:     "#61DAFB",
  js:        "#F7DF1E",
  ts:        "#3178C6",
  redux:     "#764ABC",
  angular:   "#DD0031",
  html:      "#E34F26",
  css:       "#1572B6",
  node:      "#339933",
  sql:       "#4479A1",
  datastage: "#054ADA",
  git:       "#F05032",
  jira:      "#0052CC",
  agile:     "#0BAF6B",
};

export function TechIcon({ name, size = 16, sw = 1.7 }) {
  const key = TECH_KEYS[String(name || "").toLowerCase().trim()] || "default";
  const color = TECH_BRAND_COLORS[key] || "#9098A4";
  const p = { size, color, sw };
  switch (key) {
    case "react":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0, display: "block" }}>
          <circle cx="12" cy="12" r="1.7" fill={color} />
          <g stroke={color} strokeWidth={sw} fill="none">
            <ellipse cx="12" cy="12" rx="10" ry="3.9" />
            <ellipse cx="12" cy="12" rx="10" ry="3.9" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="10" ry="3.9" transform="rotate(120 12 12)" />
          </g>
        </svg>
      );
    case "js":
      return <LetterBadge label="JS" {...p} />;
    case "ts":
      return <LetterBadge label="TS" {...p} />;
    case "redux":
      return (
        <Svg {...p}>
          <path d="M12 3 21 8 12 13 3 8z" />
          <path d="M3 12 12 17 21 12" />
          <path d="M3 16 12 21 21 16" />
        </Svg>
      );
    case "angular":
      return (
        <Svg {...p}>
          <path d="M12 3 20 6 18.6 18 12 21 5.4 18 4 6z" />
          <path d="M9.4 15 12 8 14.6 15" />
          <path d="M10.2 13h3.6" />
        </Svg>
      );
    case "html":
      return (
        <Svg {...p}>
          <path d="M9 8 5 12 9 16" />
          <path d="M15 8 19 12 15 16" />
          <path d="M13.4 6 10.6 18" />
        </Svg>
      );
    case "css":
      return (
        <Svg {...p}>
          <path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z" />
        </Svg>
      );
    case "node":
      return (
        <Svg {...p}>
          <path d="M12 3 20 7.5v9L12 21 4 16.5v-9z" />
          <path d="M12 8v8" />
        </Svg>
      );
    case "sql":
      return (
        <Svg {...p}>
          <ellipse cx="12" cy="6" rx="7" ry="3" />
          <path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
          <path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" />
        </Svg>
      );
    case "datastage":
      return (
        <Svg {...p}>
          <circle cx="4.5" cy="12" r="2" />
          <path d="M6.5 12h2.5" />
          <rect x="9" y="9" width="6" height="6" rx="1.2" />
          <path d="M15 12h2.5" />
          <circle cx="19.5" cy="12" r="2" />
        </Svg>
      );
    case "git":
      return (
        <Svg {...p}>
          <line x1="6" y1="3.5" x2="6" y2="15" />
          <circle cx="18" cy="6" r="3" />
          <circle cx="6" cy="18" r="3" />
          <path d="M18 9a9 9 0 0 1-9 9" />
        </Svg>
      );
    case "jira":
      return (
        <Svg {...p}>
          <rect x="4" y="5" width="4" height="10" rx="1" />
          <rect x="10" y="5" width="4" height="14" rx="1" />
          <rect x="16" y="5" width="4" height="7" rx="1" />
        </Svg>
      );
    case "agile":
      return (
        <Svg {...p}>
          <path d="M3.5 12a8.5 8.5 0 0 1 14.2-6.3L20.5 8" />
          <path d="M20.5 3v5h-5" />
          <path d="M20.5 12a8.5 8.5 0 0 1-14.2 6.3L3.5 16" />
          <path d="M3.5 21v-5h5" />
        </Svg>
      );
    default:
      return (
        <Svg {...p}>
          <circle cx="12" cy="12" r="3" />
        </Svg>
      );
  }
}

const INTEREST_KEYS = {
  gaming: "gaming",
  travelling: "travel",
  traveling: "travel",
  travel: "travel",
  streaming: "streaming",
};

const INTEREST_BRAND_COLORS = {
  gaming:    "#9146FF",  // Twitch purple
  travel:    "#00A699",  // Airbnb teal
  streaming: "#E50914",  // Netflix red
};

export function InterestIcon({ name, size = 15, sw = 1.7 }) {
  const key = INTEREST_KEYS[String(name || "").toLowerCase().trim()] || "default";
  const color = INTEREST_BRAND_COLORS[key] || "#9098A4";
  const p = { size, color, sw };
  switch (key) {
    case "gaming":
      return (
        <Svg {...p}>
          <rect x="2" y="7" width="20" height="10" rx="5" />
          <line x1="6.5" y1="12" x2="9.5" y2="12" />
          <line x1="8" y1="10.5" x2="8" y2="13.5" />
          <circle cx="15.5" cy="11" r="1" fill={color} stroke="none" />
          <circle cx="18" cy="13" r="1" fill={color} stroke="none" />
        </Svg>
      );
    case "travel":
      return (
        <Svg {...p}>
          <path d="M22 2 11 13" />
          <path d="M22 2 15 22l-4-9-9-4z" />
        </Svg>
      );
    case "streaming":
      return (
        <Svg {...p}>
          <circle cx="12" cy="12" r="9" />
          <path d="M10 8.5 16 12l-6 3.5z" fill={color} stroke="none" />
        </Svg>
      );
    default:
      return (
        <Svg {...p}>
          <circle cx="12" cy="12" r="3" />
        </Svg>
      );
  }
}

export function EmailIcon({ size = 14, color = "currentColor", sw = 1.7 }) {
  return (
    <Svg size={size} color={color} sw={sw}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M2 7l10 7 10-7" />
    </Svg>
  );
}

export function PhoneIcon({ size = 14, color = "currentColor", sw = 1.7 }) {
  return (
    <Svg size={size} color={color} sw={sw}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.07 11a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3 .18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 7.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 15l.01 1.92z" />
    </Svg>
  );
}

export function LocationIcon({ size = 14, color = "currentColor", sw = 1.7 }) {
  return (
    <Svg size={size} color={color} sw={sw}>
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
      <circle cx="12" cy="9" r="2.5" />
    </Svg>
  );
}

export function GitHubIcon({ size = 14, color = "currentColor", sw = 1.7 }) {
  return (
    <Svg size={size} color={color} sw={sw}>
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </Svg>
  );
}

export function LinkedInIcon({ size = 14, color = "currentColor", sw = 1.7 }) {
  return (
    <Svg size={size} color={color} sw={sw}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </Svg>
  );
}

export function GlobeIcon({ size = 14, color = "currentColor", sw = 1.7 }) {
  return (
    <Svg size={size} color={color} sw={sw}>
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </Svg>
  );
}

export function ReactAtom({ size = 28, color = "currentColor", spin = true }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="-11.5 -10.23 23 20.46"
      fill="none"
      style={{
        animation: spin ? "atomSpin 14s linear infinite" : "none",
        flexShrink: 0,
      }}
      aria-hidden="true"
    >
      <circle cx="0" cy="0" r="2.05" fill={color} />
      <g stroke={color} strokeWidth="1" fill="none">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  );
}
