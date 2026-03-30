import { useState, useEffect, useRef } from "react";

const NAVY = "#1d1c3c";
const RED = "#e4022b";
const GRAY = "#f3f4f5";
const MUTED = "#5a5a72";
const WHITE = "#ffffff";

const courses = [
  { num: "01", modules: 8, color: "#1d1c3c", title: "Writing About Reading", desc: "From reader response to text-based evidence — build the bridge between comprehension and composition across every content area.", hours: "~4 hrs", tags: ["Writing", "Comprehension", "Cross-Curricular"], highlights: ["8 video lessons with expert instruction", "Text-based evidence strategies for every subject", "Culminating action plan for immediate classroom use"] },
  { num: "02", modules: 6, color: "#b34500", title: "The Hochman Method", subtitle: "Rebooting Student Writing", desc: "Five research-backed strategies that move students from sentence to paragraph — with precision, structure, and confidence.", hours: "~3 hrs", tags: ["Writing", "Sentence-Level", "Research-Based"], highlights: ["Because/But/So and Single-Paragraph Outline strategies", "Scaffolds for emergent through proficient writers", "Classroom-ready activities for every module"] },
  { num: "03", modules: 5, color: "#007f7f", title: "Teaching Grammar Through the Writer's Eye", desc: "Reframe grammar as a craft tool — not a correction exercise. Teach students to revise with intention and write with control.", hours: "~2.5 hrs", tags: ["Grammar", "Revision", "Craft"], highlights: ["Five color-coded revision steps", "Grammar taught through writing, not about writing", "SPO process: Stimulus to Notes to Outline to Draft to Revise"] },
  { num: "04", modules: 4, color: "#5c3d8f", title: "Reading Like a Writer", desc: "Teach students to notice craft moves in mentor texts and transfer those techniques into their own writing with purpose.", hours: "~2.5 hrs", tags: ["Reading", "Mentor Texts", "Craft Moves"], highlights: ["Mentor text selection and analysis frameworks", "Craft-move identification across genres", "Student writing portfolios tied to reading"] },
  { num: "05", modules: null, color: "#a50020", title: "Poetry Power", subtitle: "Turning Reluctant Writers into Confident Creators", desc: "Use poetry as a gateway to confident, expressive writing — lowering the barrier for reluctant writers while building voice, craft, and creativity.", hours: "Self-paced", tags: ["Poetry", "Voice", "Reluctant Writers"], highlights: ["Low-stakes entry points for hesitant writers", "Poetry as a bridge to all forms of writing", "Building creative confidence through structured play"] },
];

const included = [
  { icon: "\uD83C\uDFAC", label: "Video Lessons", detail: "Expert-led instruction in every module" },
  { icon: "\uD83D\uDCD6", label: "Reading Content", detail: "Research-grounded articles and guides" },
  { icon: "\uD83C\uDFAF", label: "Classroom Activities", detail: "Ready-to-use tasks with step-by-step directions" },
  { icon: "\u2705", label: "Module Quizzes", detail: "Built-in knowledge checks with feedback" },
  { icon: "\uD83D\uDCCB", label: "Culminating Deliverable", detail: "A tangible product teachers bring to practice" },
  { icon: "\uD83D\uDCD3", label: "Course Journal Prompts", detail: "Ongoing reflection throughout every module" },
];

function FadeIn({ children, delay = 0 }) {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setV(true); }, { threshold: 0.1 });
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  return <div ref={ref} style={{ opacity: v ? 1 : 0, transform: v ? "translateY(0)" : "translateY(20px)", transition: `opacity 0.5s ease ${delay}s, transform 0.5s ease ${delay}s` }}>{children}</div>;
}

function CourseCard({ course, isActive, onClick }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div onClick={onClick} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{ cursor: "pointer", background: isActive ? WHITE : hovered ? "#fafbfc" : "transparent", border: isActive ? `2px solid ${course.color}` : "2px solid transparent", borderRadius: 12, padding: "16px 18px", transition: "all 0.3s ease", boxShadow: isActive ? "0 4px 20px rgba(0,0,0,0.08)" : "none", position: "relative", overflow: "hidden" }}>
      {isActive && <div style={{ position: "absolute", top: 0, left: 0, width: 4, height: "100%", background: course.color, borderRadius: "2px 0 0 2px" }} />}
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
        <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 28, height: 28, borderRadius: "50%", fontSize: 11, fontWeight: 700, background: isActive ? course.color : "rgba(0,0,0,0.06)", color: isActive ? WHITE : MUTED, transition: "all 0.3s ease" }}>{course.num}</span>
        <span style={{ fontSize: 11, fontWeight: 600, color: isActive ? course.color : MUTED, letterSpacing: 0.5 }}>{course.modules ? `${course.modules} Modules` : "Coming Soon"}</span>
      </div>
      <h3 style={{ fontFamily: "'Merriweather', Georgia, serif", fontSize: 15, fontWeight: 400, color: NAVY, lineHeight: 1.35 }}>{course.title}</h3>
    </div>
  );
}

function CourseDetail({ course }) {
  return (
    <div style={{ background: WHITE, borderRadius: 14, padding: "32px 28px", boxShadow: "0 2px 20px rgba(0,0,0,0.06)", border: "1px solid #eef0f3" }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 14 }}>
        {course.tags.map((t, i) => (
          <span key={i} style={{ fontSize: 10, fontWeight: 600, color: course.color, background: `${course.color}12`, padding: "3px 10px", borderRadius: 20, letterSpacing: 0.5 }}>{t}</span>
        ))}
        <span style={{ fontSize: 10, fontWeight: 600, color: MUTED, background: "#eef0f3", padding: "3px 10px", borderRadius: 20 }}>{course.hours}</span>
      </div>
      <h3 style={{ fontFamily: "'Merriweather', Georgia, serif", fontSize: 22, fontWeight: 300, color: NAVY, marginBottom: 4, lineHeight: 1.3 }}>{course.title}</h3>
      {course.subtitle && <p style={{ fontFamily: "'Merriweather', Georgia, serif", fontSize: 14, color: MUTED, fontWeight: 300, marginBottom: 12 }}>{course.subtitle}</p>}
      <p style={{ fontSize: 14, color: MUTED, lineHeight: 1.7, marginBottom: 20 }}>{course.desc}</p>
      <div style={{ borderTop: "1px solid #eef0f3", paddingTop: 16 }}>
        <p style={{ fontSize: 11, fontWeight: 700, color: NAVY, letterSpacing: 1, textTransform: "uppercase", marginBottom: 10 }}>What Teachers Will Learn</p>
        {course.highlights.map((h, i) => (
          <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 8 }}>
            <span style={{ color: course.color, fontSize: 14, marginTop: 1, flexShrink: 0 }}>{"\u2192"}</span>
            <span style={{ fontSize: 13, color: "#3a3a50", lineHeight: 1.5 }}>{h}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function HubSpotForm() {
  const containerRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Load HubSpot forms script
    if (window.hbspt) {
      createForm();
      return;
    }
    const script = document.createElement("script");
    script.src = "//js.hsforms.net/forms/embed/v2.js";
    script.charset = "utf-8";
    script.async = true;
    script.onload = () => createForm();
    document.head.appendChild(script);

    function createForm() {
      if (containerRef.current && window.hbspt) {
        containerRef.current.innerHTML = "";
        window.hbspt.forms.create({
          portalId: "8760587",
          formId: "18715c9c-3b96-48bd-8161-bdd373441f90",
          region: "na1",
          target: containerRef.current,
          onFormReady: () => setLoaded(true),
        });
      }
    }
  }, []);

  return (
    <div>
      {!loaded && (
        <div style={{ textAlign: "center", padding: "24px 0", color: MUTED, fontSize: 13 }}>
          Loading form...
        </div>
      )}
      <div ref={containerRef} />
    </div>
  );
}

export default function App() {
  const [activeCourse, setActiveCourse] = useState(0);
  const formRef = useRef(null);
  const scrollToForm = () => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div style={{ fontFamily: "'Barlow', system-ui, sans-serif", color: NAVY, background: GRAY, minHeight: "100vh" }}>
      <link href="https://fonts.googleapis.com/css2?family=Merriweather:ital,wght@0,300;0,400;0,700&family=Barlow:wght@300;400;500;600;700&display=swap" rel="stylesheet" />

      {/* NAV */}
      <nav style={{ background: NAVY, padding: "12px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 100 }}>
        <img src="data:image/png;base64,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" alt="Generation Ready" style={{ height: 28, filter: "brightness(0) invert(1)", objectFit: "contain" }} />
        <button onClick={scrollToForm} style={{ background: RED, color: WHITE, border: "none", padding: "7px 18px", borderRadius: 4, fontFamily: "Barlow, sans-serif", fontWeight: 600, fontSize: 12, cursor: "pointer" }}>Get Early Access</button>
      </nav>

      {/* FAMIS STRIP */}
      <div style={{ background: RED, color: WHITE, textAlign: "center", padding: "8px 20px", fontSize: 12, fontWeight: 600 }}>{"\u23F0"} FAMIS closes April 16 — a great way to use remaining PD funds</div>

      {/* HERO */}
      <section style={{ background: NAVY, padding: "56px 28px 48px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -100, right: -100, width: 400, height: 400, borderRadius: "50%", background: RED, opacity: 0.04 }} />
        <div style={{ position: "absolute", bottom: -80, left: "30%", width: 250, height: 250, borderRadius: "50%", background: "rgba(255,255,255,0.02)" }} />
        <div style={{ maxWidth: 800, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32, flexWrap: "wrap" }}>
            <span style={{ background: "rgba(228,2,43,0.15)", border: "1px solid rgba(228,2,43,0.25)", borderRadius: 20, padding: "4px 14px", fontSize: 11, fontWeight: 700, color: RED, letterSpacing: 1.2, textTransform: "uppercase" }}>Early Access</span>
            <span style={{ background: "rgba(255,255,255,0.1)", borderRadius: 20, padding: "4px 14px", fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.6)" }}>K–5 Literacy · Self-Paced · Canvas LMS</span>
          </div>
          <div style={{ marginBottom: 28 }}>
            <p style={{ fontFamily: "'Merriweather', Georgia, serif", fontSize: "clamp(14px, 2.5vw, 18px)", fontWeight: 300, color: "rgba(255,255,255,0.4)", marginBottom: 4 }}>Introducing</p>
            <h1 style={{ fontFamily: "'Merriweather', Georgia, serif", fontSize: "clamp(32px, 6vw, 52px)", fontWeight: 700, color: WHITE, lineHeight: 1.1, letterSpacing: -0.5 }}>
              The Literacy<br /><span style={{ color: RED }}>Course Catalog</span>
            </h1>
          </div>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.55)", lineHeight: 1.65, maxWidth: 520, marginBottom: 28 }}>
            Five self-paced courses covering writing, reading, grammar, and poetry — built for K–5 educators who want professional learning that works on their schedule.
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
            <button onClick={scrollToForm} style={{ background: RED, color: WHITE, border: "none", padding: "14px 28px", borderRadius: 6, fontFamily: "Barlow, sans-serif", fontWeight: 600, fontSize: 15, cursor: "pointer" }}>Request Access {"\u2192"}</button>
            <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
              <span style={{ fontFamily: "'Merriweather', Georgia, serif", fontSize: 28, fontWeight: 700, color: WHITE }}>$500</span>
              <span style={{ fontSize: 13, color: "rgba(255,255,255,0.4)" }}>all 5 courses · introductory</span>
            </div>
          </div>
        </div>
      </section>

      {/* COURSE EXPLORER */}
      <section style={{ background: WHITE, padding: "56px 28px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <FadeIn>
            <p style={{ color: RED, fontSize: 11, letterSpacing: 2, textTransform: "uppercase", fontWeight: 700, marginBottom: 6 }}>EXPLORE THE COURSES</p>
            <h2 style={{ fontFamily: "'Merriweather', Georgia, serif", fontSize: 28, fontWeight: 300, color: NAVY, marginBottom: 6 }}>Five courses. One catalog.</h2>
            <p style={{ fontSize: 14, color: MUTED, marginBottom: 32, maxWidth: 500 }}>Select a course to see what's inside. All five are included at the introductory price.</p>
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "minmax(200px, 280px) 1fr", gap: 20, alignItems: "start" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {courses.map((c, i) => (
                <FadeIn key={i} delay={i * 0.05}><CourseCard course={c} isActive={activeCourse === i} onClick={() => setActiveCourse(i)} /></FadeIn>
              ))}
            </div>
            <FadeIn delay={0.1}><CourseDetail course={courses[activeCourse]} /></FadeIn>
          </div>
        </div>
      </section>

      {/* INSIDE EVERY COURSE */}
      <section style={{ background: GRAY, padding: "56px 28px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <FadeIn>
            <p style={{ color: RED, fontSize: 11, letterSpacing: 2, textTransform: "uppercase", fontWeight: 700, marginBottom: 6 }}>INSIDE EVERY COURSE</p>
            <h2 style={{ fontFamily: "'Merriweather', Georgia, serif", fontSize: 24, fontWeight: 300, color: NAVY, marginBottom: 28 }}>Built for real classrooms, not checkboxes.</h2>
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
            {included.map((item, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <div style={{ background: WHITE, borderRadius: 10, padding: "18px 20px", display: "flex", gap: 14, alignItems: "flex-start" }}>
                  <span style={{ fontSize: 22, flexShrink: 0, marginTop: -2 }}>{item.icon}</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14, color: NAVY, marginBottom: 2 }}>{item.label}</div>
                    <div style={{ fontSize: 12, color: MUTED, lineHeight: 1.45 }}>{item.detail}</div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* HOW TO PURCHASE */}
      <section style={{ background: WHITE, padding: "56px 28px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ textAlign: "center", marginBottom: 36 }}>
              <p style={{ color: RED, fontSize: 11, letterSpacing: 2, textTransform: "uppercase", fontWeight: 700, marginBottom: 6 }}>PO-FRIENDLY PURCHASING</p>
              <h2 style={{ fontFamily: "'Merriweather', Georgia, serif", fontSize: 24, fontWeight: 300, color: NAVY }}>Three steps. No credit card.</h2>
            </div>
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {[
              { n: "1", title: "Request Access", desc: "Fill out the form below. We respond within one business day with a quote." },
              { n: "2", title: "Submit a PO", desc: "Your business office sends a purchase order or pays the invoice directly. $500 for all five." },
              { n: "3", title: "Teachers Start Learning", desc: "We send Canvas enrollment codes. Teachers self-enroll and begin at their own pace." },
            ].map((s, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div style={{ textAlign: "center", padding: "24px 16px" }}>
                  <div style={{ width: 44, height: 44, borderRadius: "50%", background: NAVY, color: WHITE, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 18, margin: "0 auto 14px", fontFamily: "'Merriweather', Georgia, serif" }}>{s.n}</div>
                  <h4 style={{ fontWeight: 700, fontSize: 15, color: NAVY, marginBottom: 6 }}>{s.title}</h4>
                  <p style={{ fontSize: 13, color: MUTED, lineHeight: 1.55 }}>{s.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section style={{ background: NAVY, padding: "52px 28px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 300, height: 300, borderRadius: "50%", background: RED, opacity: 0.04 }} />
        <FadeIn>
          <div style={{ position: "relative", zIndex: 1 }}>
            <p style={{ fontSize: 12, letterSpacing: 2, textTransform: "uppercase", color: "rgba(255,255,255,0.4)", fontWeight: 600, marginBottom: 12 }}>INTRODUCTORY PRICING FOR GR PARTNERS</p>
            <div style={{ fontFamily: "'Merriweather', Georgia, serif", fontSize: 56, fontWeight: 700, color: WHITE, marginBottom: 4, lineHeight: 1 }}><span style={{ color: RED }}>$</span>500</div>
            <p style={{ fontFamily: "'Merriweather', Georgia, serif", fontSize: 16, color: "rgba(255,255,255,0.5)", fontWeight: 300, marginBottom: 8 }}>All five literacy courses · Unlimited teacher access</p>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.35)", marginBottom: 28, maxWidth: 440, margin: "0 auto 28px" }}>One purchase gives your entire K–5 teaching staff access to every course — video lessons, activities, quizzes, and culminating deliverables included.</p>
            <button onClick={scrollToForm} style={{ background: RED, color: WHITE, border: "none", padding: "14px 32px", borderRadius: 6, fontFamily: "Barlow, sans-serif", fontWeight: 600, fontSize: 15, cursor: "pointer" }}>Request Early Access {"\u2192"}</button>
          </div>
        </FadeIn>
      </section>

      {/* SOCIAL PROOF */}
      <section style={{ background: WHITE, padding: "32px 28px", textAlign: "center", borderBottom: "1px solid #eef0f3" }}>
        <p style={{ fontFamily: "'Merriweather', Georgia, serif", fontSize: 15, color: MUTED, fontWeight: 300, lineHeight: 1.7 }}>
          Generation Ready has partnered with over <strong style={{ color: NAVY }}>7,500 schools</strong> across <strong style={{ color: NAVY }}>30+ years</strong>, delivering more than <strong style={{ color: NAVY }}>225,000 coaching days</strong> of professional learning.
        </p>
      </section>

      {/* FORM */}
      <section ref={formRef} style={{ background: GRAY, padding: "56px 28px" }}>
        <div style={{ maxWidth: 520, margin: "0 auto" }}>
          <FadeIn>
            <p style={{ color: RED, fontSize: 11, letterSpacing: 2, textTransform: "uppercase", fontWeight: 700, marginBottom: 6 }}>GET STARTED</p>
            <h2 style={{ fontFamily: "'Merriweather', Georgia, serif", fontSize: 26, fontWeight: 300, color: NAVY, marginBottom: 6 }}>Request Early Access</h2>
            <p style={{ fontSize: 14, color: MUTED, marginBottom: 28, lineHeight: 1.6 }}>We'll follow up within one business day with a quote and invoice. Purchase by PO — no credit card needed.</p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div style={{ background: WHITE, borderRadius: 14, padding: "28px 24px", boxShadow: "0 2px 20px rgba(0,0,0,0.05)" }}>
              <HubSpotForm />
              <p style={{ fontSize: 11, color: MUTED, textAlign: "center", marginTop: 10 }}>$500 for all 5 courses · PO-friendly · No credit card required</p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: NAVY, padding: "24px 28px", textAlign: "center" }}>
        <img src="data:image/png;base64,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" alt="Generation Ready" style={{ height: 22, filter: "brightness(0) invert(1)", objectFit: "contain", marginBottom: 6 }} />
        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)" }}>generationready.com</div>
        <div style={{ fontSize: 9, color: "rgba(255,255,255,0.2)", marginTop: 8 }}>{"\u00A9"} {new Date().getFullYear()} Generation Ready. All rights reserved.</div>
      </footer>
    </div>
  );
}
