import { useState, useEffect, useRef } from "react";

const questions = [
  { id: "name", section: "Personal Info", type: "text", question: "Let's start with your name.", placeholder: "Your full name", hint: "First and last" },
  { id: "email", section: "Personal Info", type: "text", question: "What's your email address?", placeholder: "your@email.com", hint: "For onboarding materials" },
  { id: "age", section: "Personal Info", type: "text", question: "How old are you?", placeholder: "e.g. 32", hint: "Just a number is fine" },
  { id: "gender", section: "Personal Info", type: "choice", question: "How do you identify?", choices: ["Male", "Female", "Prefer not to say"] },
  { id: "occupation", section: "Personal Info", type: "choice", question: "What's your work situation like?", choices: ["Desk job (sedentary)", "On my feet all day", "Mixed / varies", "Student", "Other"] },
  { id: "timezone", section: "Personal Info", type: "text", question: "Where are you based?", placeholder: "e.g. New York, EST", hint: "City and timezone" },
  { id: "instagram", section: "Personal Info", type: "text", question: "What's your Instagram handle?", placeholder: "e.g. @yourhandle", hint: "So I can check in with you there" },

  { id: "weight", section: "Biometrics", type: "text", question: "What's your current body weight?", placeholder: "e.g. 185 lbs or 84 kg", hint: "Approximate is fine" },
  { id: "height", section: "Biometrics", type: "text", question: "How tall are you?", placeholder: "e.g. 5'11\" or 180 cm", hint: "" },
  { id: "body_fat", section: "Biometrics", type: "text", question: "Do you know your estimated body fat %?", placeholder: "e.g. ~15% — or leave blank if unsure", hint: "Skip if you don't know" },
  { id: "weight_history", section: "Biometrics", type: "textarea", question: "What's your weight been doing over the last 6–12 months?", placeholder: "e.g. Stable around 185, dropped from 195 a year ago...", hint: "" },
  { id: "photos", section: "Biometrics", type: "choice", question: "Are you comfortable submitting progress photos?", choices: ["Yes, no problem", "No, not yet", "Maybe after we've built some trust"] },

  { id: "training_years", section: "Training", type: "choice", question: "How many years have you been lifting consistently?", choices: ["Less than 1 year", "1–2 years", "3–5 years", "6–10 years", "10+ years"] },
  { id: "current_program", section: "Training", type: "textarea", question: "Walk me through your current program.", placeholder: "e.g. Push/pull/legs 5x week, following GZCLP, upper/lower split...", hint: "As much detail as you can" },
  { id: "weekly_frequency", section: "Training", type: "choice", question: "How many days per week are you currently training?", choices: ["2–3 days", "4 days", "5 days", "6+ days"] },
  { id: "session_length", section: "Training", type: "choice", question: "How long are your typical sessions?", choices: ["Under 45 min", "45–60 min", "60–90 min", "90+ min"] },
  { id: "equipment", section: "Training", type: "choice", question: "What equipment do you have access to?", choices: ["Full commercial gym", "Home gym (fully equipped)", "Home gym (basic)", "Bodyweight only", "Mix of gym + home"] },
  { id: "best_lifts", section: "Training", type: "textarea", question: "What are your current best lifts?", placeholder: "e.g. Squat 315x5, Bench 225x3, Deadlift 405x1...", hint: "Approximate 1RM or working weights" },
  { id: "weaknesses", section: "Training", type: "textarea", question: "What muscle groups or movements feel like your weakest points?", placeholder: "e.g. Upper chest, rear delts, hip flexibility limiting squats...", hint: "" },
  { id: "injuries", section: "Training", type: "textarea", question: "Any current or past injuries, pain, or limitations?", placeholder: "e.g. Lower back tightness, shoulder impingement history...", hint: "Be honest — this shapes your program" },


  { id: "track_macros", section: "Nutrition", type: "choice", question: "Do you currently track calories or macros?", choices: ["Yes, consistently", "Sometimes / loosely", "No, never tracked", "Used to but stopped"] },
  { id: "current_calories", section: "Nutrition", type: "textarea", question: "If you track — what are your approximate daily numbers?", placeholder: "e.g. ~2800 kcal, 200g protein, 300g carbs, 80g fat", hint: "Leave blank if you don't track" },
  { id: "meal_frequency", section: "Nutrition", type: "choice", question: "How many meals do you typically eat per day?", choices: ["1–2 meals", "3 meals", "4–5 meals", "6+ meals", "Varies a lot"] },
  { id: "restrictions", section: "Nutrition", type: "textarea", question: "Any dietary restrictions, allergies, or preferences?", placeholder: "e.g. No dairy, vegetarian, gluten intolerant, hate fish...", hint: "" },
  { id: "supplements", section: "Nutrition", type: "textarea", question: "What supplements are you currently taking?", placeholder: "e.g. Creatine 5g/day, whey protein, pre-workout...", hint: "" },

  { id: "alcohol", section: "Nutrition", type: "choice", question: "How often do you drink alcohol?", choices: ["Never", "Rarely (1–2x/month)", "Occasionally (1–2x/week)", "Frequently (3+x/week)"] },

  { id: "sleep_hours", section: "Lifestyle", type: "choice", question: "How many hours of sleep do you average per night?", choices: ["Under 5 hours", "5–6 hours", "6–7 hours", "7–8 hours", "8+ hours"] },
  { id: "sleep_quality", section: "Lifestyle", type: "choice", question: "How would you rate your sleep quality?", choices: ["Poor — wake often, feel unrested", "Average — decent but not great", "Good — usually solid", "Excellent — rarely have issues"] },
  { id: "stress", section: "Lifestyle", type: "choice", question: "How are your stress levels right now?", choices: ["Low — life is calm", "Moderate — manageable", "High — consistently stressed", "Very high — overwhelming at times"] },
  { id: "steps", section: "Lifestyle", type: "choice", question: "Rough daily step count?", choices: ["Under 3,000", "3,000–6,000", "6,000–10,000", "10,000+", "No idea"] },
  { id: "cardio", section: "Lifestyle", type: "textarea", question: "Do you do any cardio currently?", placeholder: "e.g. 20 min incline walk 3x/week, nothing, occasional cycling...", hint: "Type and frequency" },
  { id: "recovery_issues", section: "Lifestyle", type: "textarea", question: "Any ongoing recovery issues?", placeholder: "e.g. Always sore in lower body, feel drained mid-week...", hint: "Chronic fatigue, soreness, performance dips" },

  { id: "primary_goal", section: "Goals", type: "choice", question: "What's your primary goal right now?", choices: ["Build muscle (lean bulk)", "Lose body fat (cut)", "Body recomposition", "Improve strength/performance", "Contest prep (natural physique)"] },
  { id: "timeline", section: "Goals", type: "textarea", question: "Do you have a specific timeline or deadline?", placeholder: "e.g. Want to be stage-ready in 20 weeks, no rush but want steady progress...", hint: "" },

  { id: "why_now", section: "Goals", type: "textarea", question: "Why are you investing in coaching right now?", placeholder: "Be honest — this helps me understand where you're stuck...", hint: "" },
  { id: "past_coaching", section: "Goals", type: "textarea", question: "Have you worked with an online coach before?", placeholder: "e.g. Yes — felt like I got a generic template and was ignored between check-ins...", hint: "" },
  { id: "commitment", section: "Goals", type: "choice", question: "How committed are you to following the program consistently?", choices: ["10 — fully committed, this is priority", "8–9 — very committed with rare exceptions", "6–7 — committed but life gets in the way", "Below 6 — I struggle with consistency"] },

  { id: "anything_else", section: "Goals", type: "textarea", question: "Anything else I should know before we get started?", placeholder: "Open floor — history, lifestyle, goals, anything...", hint: "" },
];

const sectionColors = {
  "Personal Info": "#e8c547",
  "Biometrics":    "#47c5e8",
  "Training":      "#e87847",
  "Nutrition":     "#e847a8",
  "Lifestyle":     "#47e8b3",
  "Goals":         "#a747e8",
};

const sectionList = ["Personal Info", "Biometrics", "Training", "Nutrition", "Lifestyle", "Goals"];

export default function TypeformStyle() {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [animDir, setAnimDir] = useState("up");
  const [visible, setVisible] = useState(true);
  const inputRef = useRef(null);

  const q = questions[current];
  const accent = sectionColors[q?.section] || "#e8c547";
  const progress = ((current) / questions.length) * 100;

  useEffect(() => {
    setVisible(true);
    if (inputRef.current) inputRef.current.focus();
  }, [current]);

  const submitToFormspree = async (finalAnswers) => {
    setSubmitting(true);
    try {
      const payload = {};
      questions.forEach(q => {
        if (finalAnswers[q.id]) {
          payload[q.question] = finalAnswers[q.id];
        }
      });
      await fetch("https://formspree.io/f/mdajgjbe", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch (e) {
      console.error("Submission error:", e);
    }
    setSubmitting(false);
    setSubmitted(true);
  };

  const goNext = () => {
    if (current < questions.length - 1) {
      setAnimDir("up");
      setVisible(false);
      setTimeout(() => { setCurrent(c => c + 1); setVisible(true); }, 220);
    } else {
      submitToFormspree(answers);
    }
  };

  const goPrev = () => {
    if (current > 0) {
      setAnimDir("down");
      setVisible(false);
      setTimeout(() => { setCurrent(c => c - 1); setVisible(true); }, 220);
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && q.type !== "textarea") { e.preventDefault(); goNext(); }
  };

  const answered = Object.values(answers).filter(v => v && String(v).trim()).length;

  if (submitting) {
    return (
      <div style={{ minHeight: "100vh", background: "#080810", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Syne', sans-serif" }}>
        <style>{`@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Syne+Mono&display=swap'); * { box-sizing: border-box; margin: 0; padding: 0; }`}</style>
        <div style={{ textAlign: "center" }}>
          <div style={{ width: 48, height: 48, border: "3px solid #e8c547", borderTopColor: "transparent", borderRadius: "50%", margin: "0 auto 1.5rem", animation: "spin 0.8s linear infinite" }} />
          <p style={{ color: "#555", fontSize: "0.85rem", fontFamily: "'Syne', sans-serif", letterSpacing: "0.1em" }}>SUBMITTING...</p>
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div style={{ minHeight: "100vh", background: "#080810", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Syne', sans-serif", padding: "2rem" }}>
        <style>{`@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Syne+Mono&display=swap'); * { box-sizing: border-box; margin: 0; padding: 0; }`}</style>
        <div style={{ textAlign: "center", maxWidth: 520 }}>
          <div style={{ width: 72, height: 72, borderRadius: "50%", background: "linear-gradient(135deg, #e8c547, #e87847)", margin: "0 auto 2rem", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: "2rem" }}>◈</span>
          </div>
          <h1 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 800, color: "#fff", letterSpacing: "-0.02em", marginBottom: "1rem", lineHeight: 1.1 }}>
            You're in.
          </h1>
          <p style={{ fontSize: "1rem", color: "#666", lineHeight: 1.8, marginBottom: "2rem" }}>
            Your intake has been received. Expect to hear from Artie within 24–48 hours with your onboarding call details.
          </p>
          <div style={{ display: "inline-flex", gap: "2rem", background: "#0f0f1a", border: "1px solid #1e1e30", borderRadius: 12, padding: "1.25rem 2rem" }}>
            <div>
              <p style={{ fontSize: "0.65rem", color: "#444", letterSpacing: "0.15em", marginBottom: 4 }}>ANSWERED</p>
              <p style={{ fontSize: "1.8rem", fontWeight: 800, color: "#e8c547", lineHeight: 1 }}>{answered}</p>
            </div>
            <div style={{ width: 1, background: "#1e1e30" }} />
            <div>
              <p style={{ fontSize: "0.65rem", color: "#444", letterSpacing: "0.15em", marginBottom: 4 }}>TOTAL</p>
              <p style={{ fontSize: "1.8rem", fontWeight: 800, color: "#fff", lineHeight: 1 }}>{questions.length}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#080810", fontFamily: "'Syne', sans-serif", display: "flex", flexDirection: "column", color: "#fff" }} onKeyDown={handleKey}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Syne+Mono&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { display: none; }
        .tf-input { background: none; border: none; border-bottom: 2px solid #1e1e30; color: #fff; font-family: 'Syne', sans-serif; font-size: clamp(1rem, 2.5vw, 1.2rem); font-weight: 500; padding: 0.5rem 0; width: 100%; outline: none; transition: border-color 0.2s; caret-color: var(--accent); }
        .tf-input:focus { border-bottom-color: var(--accent); }
        .tf-input::placeholder { color: #333; }
        .tf-textarea { background: none; border: none; border-bottom: 2px solid #1e1e30; color: #fff; font-family: 'Syne', sans-serif; font-size: clamp(0.95rem, 2vw, 1.1rem); font-weight: 400; padding: 0.5rem 0; width: 100%; outline: none; resize: none; min-height: 80px; line-height: 1.7; transition: border-color 0.2s; caret-color: var(--accent); }
        .tf-textarea:focus { border-bottom-color: var(--accent); }
        .tf-textarea::placeholder { color: #333; }
        .choice-btn { display: flex; align-items: center; gap: 14px; background: #0d0d1a; border: 1.5px solid #1e1e30; border-radius: 8px; padding: 14px 18px; cursor: pointer; transition: all 0.15s; width: 100%; text-align: left; color: #888; font-family: 'Syne', sans-serif; font-size: 0.95rem; font-weight: 500; }
        .choice-btn:hover { border-color: var(--accent); color: #fff; background: #12121f; }
        .choice-btn.selected { border-color: var(--accent); color: #fff; background: #12121f; }
        .ok-btn { display: flex; align-items: center; gap: 8px; padding: 12px 24px; border: none; border-radius: 6px; cursor: pointer; font-family: 'Syne', sans-serif; font-size: 0.9rem; font-weight: 700; letter-spacing: 0.04em; transition: all 0.15s; }
        .ok-btn:hover { opacity: 0.85; transform: translateY(-1px); }
        .nav-btn { background: #0d0d1a; border: 1.5px solid #1e1e30; color: #555; width: 36px; height: 36px; border-radius: 6px; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.15s; font-size: 0.85rem; }
        .nav-btn:hover:not(:disabled) { border-color: #333; color: #888; }
        .nav-btn:disabled { opacity: 0.2; cursor: not-allowed; }
        .q-anim-up { animation: slideUp 0.22s ease; }
        .q-anim-down { animation: slideDown 0.22s ease; }
        @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideDown { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>

      {/* Top bar */}
      <div style={{ padding: "1.25rem 2rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0 }}>
        <div>
          <p style={{ fontSize: "0.6rem", letterSpacing: "0.2em", color: "#333", marginBottom: 1 }}>MONACO COACHING</p>
          <p style={{ fontSize: "0.75rem", fontWeight: 700, color: "#555", letterSpacing: "0.05em" }}>CLIENT INTAKE</p>
        </div>
        <div style={{ display: "flex", align: "center", gap: 16 }}>
          <p style={{ fontSize: "0.7rem", color: "#333", fontFamily: "'Syne Mono', monospace", alignSelf: "center" }}>
            {current + 1} <span style={{ color: "#222" }}>/ {questions.length}</span>
          </p>
          <div style={{ display: "flex", gap: 4, alignSelf: "center" }}>
            {sectionList.map(s => (
              <div key={s} style={{ width: 28, height: 3, borderRadius: 2, background: questions[current]?.section === s ? sectionColors[s] : (sectionList.indexOf(s) < sectionList.indexOf(questions[current]?.section) ? "#1e1e30" : "#111"), transition: "all 0.3s" }} />
            ))}
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ height: 2, background: "#0d0d1a", flexShrink: 0 }}>
        <div style={{ height: "100%", width: `${progress}%`, background: `linear-gradient(90deg, ${accent}88, ${accent})`, transition: "width 0.4s ease, background 0.3s" }} />
      </div>

      {/* Main question area */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
        <div style={{ maxWidth: 640, width: "100%", "--accent": accent }} className={visible ? (animDir === "up" ? "q-anim-up" : "q-anim-down") : ""}>

          {/* Section label */}
          <p style={{ fontSize: "0.65rem", color: accent, letterSpacing: "0.18em", fontWeight: 600, marginBottom: "1.25rem", display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: accent }} />
            {q.section.toUpperCase()}
          </p>

          {/* Question number + text */}
          <div style={{ marginBottom: "2rem" }}>
            <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
              <span style={{ fontFamily: "'Syne Mono', monospace", fontSize: "0.9rem", color: accent, opacity: 0.7, marginTop: 4, flexShrink: 0 }}>{String(current + 1).padStart(2, "0")} →</span>
              <h2 style={{ fontSize: "clamp(1.4rem, 3.5vw, 2rem)", fontWeight: 700, color: "#fff", lineHeight: 1.25, letterSpacing: "-0.02em" }}>
                {q.question}
              </h2>
            </div>
            {q.hint && <p style={{ fontSize: "0.8rem", color: "#333", marginTop: "0.75rem", marginLeft: "calc(0.9rem + 12px + 12px)", letterSpacing: "0.02em" }}>{q.hint}</p>}
          </div>

          {/* Input */}
          <div style={{ marginLeft: "calc(0.9rem + 12px + 12px)" }}>
            {q.type === "text" && (
              <input ref={inputRef} className="tf-input" placeholder={q.placeholder} value={answers[q.id] || ""} onChange={e => setAnswers({ ...answers, [q.id]: e.target.value })} style={{ "--accent": accent }} />
            )}
            {q.type === "textarea" && (
              <textarea ref={inputRef} className="tf-textarea" placeholder={q.placeholder} value={answers[q.id] || ""} onChange={e => setAnswers({ ...answers, [q.id]: e.target.value })} style={{ "--accent": accent }} rows={3} />
            )}
            {q.type === "choice" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 4 }}>
                {q.choices.map((c, i) => (
                  <button
                    key={c}
                    className={`choice-btn${answers[q.id] === c ? " selected" : ""}`}
                    style={{ "--accent": accent }}
                    onClick={() => { setAnswers({ ...answers, [q.id]: c }); setTimeout(goNext, 320); }}
                  >
                    <span style={{ width: 24, height: 24, borderRadius: 4, border: `1.5px solid ${answers[q.id] === c ? accent : "#1e1e30"}`, background: answers[q.id] === c ? accent : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "0.65rem", color: "#000", fontWeight: 700, transition: "all 0.15s" }}>
                      {answers[q.id] === c ? "✓" : String.fromCharCode(65 + i)}
                    </span>
                    {c}
                  </button>
                ))}
              </div>
            )}

            {/* OK button for text/textarea */}
            {(q.type === "text" || q.type === "textarea") && (
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: "1.5rem" }}>
                <button className="ok-btn" style={{ background: accent, color: "#000" }} onClick={goNext}>
                  {current === questions.length - 1 ? "Submit" : "OK"} <span style={{ fontSize: "0.8rem" }}>✓</span>
                </button>
                <p style={{ fontSize: "0.7rem", color: "#333" }}>press <span style={{ color: "#444" }}>Enter ↵</span></p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom nav */}
      <div style={{ padding: "1.25rem 2rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0, borderTop: "1px solid #0d0d1a" }}>
        <div style={{ display: "flex", gap: 6 }}>
          <button className="nav-btn" onClick={goPrev} disabled={current === 0}>↑</button>
          <button className="nav-btn" onClick={goNext} disabled={current === questions.length - 1 && !answers[q.id]}>↓</button>
        </div>
        <div style={{ display: "flex", align: "center", gap: 12 }}>
          <div style={{ display: "flex", gap: 3 }}>
            {Array.from({ length: Math.min(7, questions.length) }).map((_, i) => {
              const idx = Math.max(0, current - 3) + i;
              if (idx >= questions.length) return null;
              return <div key={idx} style={{ width: idx === current ? 16 : 5, height: 5, borderRadius: 3, background: idx === current ? accent : idx < current ? "#1e1e30" : "#111", transition: "all 0.3s" }} />;
            })}
          </div>
          <p style={{ fontSize: "0.65rem", color: "#222", fontFamily: "'Syne Mono', monospace" }}>
            {Math.round(progress)}% complete
          </p>
        </div>
      </div>
    </div>
  );
}
