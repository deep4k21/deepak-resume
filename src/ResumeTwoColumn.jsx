import {
  FadeIn,
  SectionHeading,
  SkillChip,
  ExperienceEntry,
  InterestTag,
} from "./components";
import {
  EmailIcon,
  PhoneIcon,
  LocationIcon,
  GitHubIcon,
  LinkedInIcon,
  GlobeIcon,
} from "./icons";
import { RESUME as r } from "./resume-data";

export default function ResumeTwoColumn({ tweaks, forPrint = false }) {
  const accent = tweaks.accent;
  const dense = tweaks.density === "compact";
  const show = tweaks.sections;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "300px 1fr",
        background: "#fff",
        color: "#23272F",
        minHeight: "100%",
        width: "100%",
        fontFamily: "'Inter', -apple-system, system-ui, sans-serif",
        fontSize: dense ? 13 : 14,
        lineHeight: 1.55,
      }}
    >
      {/* ── Sidebar ── */}
      <aside
        style={{
          background: "#FBFAF6",
          borderRight: "1px solid rgba(15,20,28,0.08)",
          padding: dense ? "36px 26px" : "44px 30px",
          display: "flex",
          flexDirection: "column",
          gap: dense ? 26 : 32,
        }}
      >
        {/* Name + role */}
        <FadeIn>
          <h1
            style={{
              margin: 0,
              fontSize: dense ? 22 : 24,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
              color: "#181B22",
            }}
          >
            {r.name}
          </h1>
          <div
            style={{
              marginTop: 6,
              fontSize: dense ? 13 : 14,
              color: "#3D434C",
              fontWeight: 500,
            }}
          >
            {r.role}
            <span style={{ color: accent }}> · {r.yearsExperience}y</span>
          </div>
        </FadeIn>

        {/* Contact */}
        <FadeIn delay={80}>
          <SectionHeading accent={accent}>Contact</SectionHeading>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 7,
              fontSize: dense ? 12 : 12.5,
              color: "#3D434C",
              fontFamily: "'JetBrains Mono', monospace",
              letterSpacing: "-0.01em",
            }}
          >
            {[
              { icon: <EmailIcon color="#EA4335" />, text: r.contact.email },
              { icon: <PhoneIcon color="#34A853" />, text: r.contact.phone },
              { icon: <LocationIcon color="#EA4335" />, text: r.contact.location },
              { icon: <GitHubIcon color="#181717" />, text: r.contact.github },
              { icon: <LinkedInIcon color="#0A66C2" />, text: r.contact.linkedin },
              { icon: <GlobeIcon color="#5B21B6" />, text: r.contact.portfolio },
            ].map(({ icon, text }) => (
              <div key={text} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                {icon}
                {text}
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Skills */}
        {show.skills && (
          <FadeIn delay={140}>
            <SectionHeading accent={accent}>Skills</SectionHeading>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
              {r.skills.map((s) => (
                <SkillChip key={s.name} skill={s} accent={accent} dense={dense} />
              ))}
            </div>
          </FadeIn>
        )}

        {/* Education */}
        {show.education && (
          <FadeIn delay={200}>
            <SectionHeading accent={accent}>Education</SectionHeading>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {r.education.map((e, i) => (
                <div key={i}>
                  <div
                    style={{
                      fontWeight: 600,
                      fontSize: dense ? 12.5 : 13,
                      color: "#23272F",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {e.title}
                  </div>
                  <div
                    style={{
                      fontSize: 11.5,
                      color: "#5F6772",
                      marginTop: 2,
                      fontFamily: "'JetBrains Mono', monospace",
                    }}
                  >
                    {e.detail}
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        )}

        {/* Certifications */}
        {show.certifications && r.certifications && (
          <FadeIn delay={240}>
            <SectionHeading accent={accent}>Certifications</SectionHeading>
            <ul
              style={{
                margin: 0,
                paddingLeft: 16,
                display: "flex",
                flexDirection: "column",
                gap: 6,
                fontSize: dense ? 12 : 12.5,
                color: "#3D434C",
                lineHeight: 1.5,
              }}
            >
              {r.certifications.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </FadeIn>
        )}

        {/* Interests */}
        {show.interests && r.interests && (
          <FadeIn delay={280}>
            <SectionHeading accent={accent}>Interests</SectionHeading>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {r.interests.map((it) => (
                <InterestTag key={it} name={it} accent={accent} />
              ))}
            </div>
          </FadeIn>
        )}
      </aside>

      {/* ── Main content ── */}
      <main
        style={{
          padding: dense ? "44px 44px" : "52px 56px",
          display: "flex",
          flexDirection: "column",
          gap: dense ? 28 : 36,
          maxWidth: 720,
        }}
      >
        {/* Summary */}
        {show.summary && (
          <FadeIn delay={120}>
            <SectionHeading accent={accent}>Summary</SectionHeading>
            <p
              style={{
                margin: 0,
                fontSize: dense ? 14 : 15,
                lineHeight: 1.6,
                color: "#23272F",
                maxWidth: "62ch",
              }}
            >
              {r.summary}
            </p>
          </FadeIn>
        )}

        {/* Experience */}
        {show.experience && (
          <FadeIn delay={180}>
            <SectionHeading accent={accent}>Experience</SectionHeading>
            <div style={{ display: "flex", flexDirection: "column", gap: dense ? 18 : 22 }}>
              {r.experience.map((j, i) => (
                <ExperienceEntry
                  key={i}
                  job={j}
                  accent={accent}
                  dense={dense}
                  defaultOpen={i === 0}
                  forceOpen={forPrint}
                />
              ))}
            </div>
          </FadeIn>
        )}
      </main>
    </div>
  );
}
