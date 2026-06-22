import { useState, useEffect } from "react";
import ResumeTwoColumn from "./ResumeTwoColumn";

const TWEAKS = {
  accent: "#5B21B6",
  density: "comfortable",
  spin: true,
  sections: {
    summary: true,
    experience: true,
    skills: true,
    education: true,
    certifications: true,
    interests: true,
  },
};

const PRINT_TWEAKS = {
  ...TWEAKS,
  density: "compact",
};

export default function App() {
  const [printMode, setPrintMode] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("print-mode", printMode);
  }, [printMode]);

  return (
    <>
      {/* Canvas view */}
      <div className="canvas-only">
        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-start",
            padding: "48px 24px 80px",
            gap: 16,
          }}
        >
          <div
            style={{
              width: 820,
              maxWidth: "100%",
              borderRadius: 12,
              overflow: "hidden",
              boxShadow: "0 16px 64px rgba(15,20,28,0.10), 0 2px 0 rgba(15,20,28,0.04)",
            }}
          >
            <ResumeTwoColumn tweaks={TWEAKS} />
          </div>
        </div>
      </div>

      {/* Print view */}
      <div className="print-page">
        <ResumeTwoColumn tweaks={PRINT_TWEAKS} forPrint />
      </div>

      {/* Print toggle */}
      <button
        className="print-toggle no-print"
        onClick={() => setPrintMode((v) => !v)}
        title={printMode ? "Back to canvas" : "Switch to print preview"}
      >
        <span className="dot" style={{ background: TWEAKS.accent }} />
        {printMode ? "← Back to canvas" : "Print preview"}
        {printMode && (
          <span
            onClick={(e) => {
              e.stopPropagation();
              window.print();
            }}
            style={{
              marginLeft: 4,
              paddingLeft: 10,
              borderLeft: "1px solid rgba(15,20,28,0.1)",
              color: TWEAKS.accent,
              fontWeight: 600,
            }}
          >
            Print →
          </span>
        )}
      </button>
    </>
  );
}
