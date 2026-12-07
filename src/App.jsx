
import { useEffect, useState } from "react";
import "./App.css";

const challenges = [
  {
    id: 1,
    category: "PRODUCT THINKING",
    title: "Rethink the food delivery experience.",
    description:
      "How might we help hungry people decide what to eat without endless scrolling?",
    difficulty: "Intermediate",
    time: "45 min",
    color: "orange",
    icon: "🍊",
    audience: "Busy urban professionals",
    pain: "Too many choices, repetitive recommendations and decision fatigue.",
    constraint: "Create a discovery experience without adding more filters.",
    deliverable: "A clearer food discovery journey."
  },
  {
    id: 2,
    category: "FINTECH",
    title: "Make money feel less complicated.",
    description:
      "Help young professionals understand their financial health at a glance.",
    difficulty: "Beginner",
    time: "30 min",
    color: "blue",
    icon: "💸",
    audience: "Young professionals aged 22–30",
    pain: "Financial dashboards feel intimidating and difficult to understand.",
    constraint: "Make the experience approachable without hiding important information.",
    deliverable: "A friendly financial overview."
  },
  {
    id: 3,
    category: "EDTECH",
    title: "Make learning stick.",
    description:
      "Help learners stay consistent and motivated throughout their learning journey.",
    difficulty: "Advanced",
    time: "60 min",
    color: "purple",
    icon: "✳",
    audience: "Self-paced online learners",
    pain: "Learners lose motivation and struggle to maintain consistency.",
    constraint: "Encourage progress without relying on guilt or pressure.",
    deliverable: "A motivating learning experience."
  }
];

const emptyNotes = {
  understanding: "",
  users: "",
  approach: "",
  solution: "",
  decisions: ""
};

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function App() {
  const [page, setPage] = useState("discover");
  const [active, setActive] = useState(() => {
    const savedId = readStorage("playform-active", null);
    return challenges.find(c => c.id === savedId) || null;
  });
  useEffect(() => {
    if (active) {
      localStorage.setItem("playform-active", JSON.stringify(active.id));
    } else {
      localStorage.removeItem("playform-active");
    }
  }, [active]);
  const [notes, setNotes] = useState(() => readStorage("playform-notes", {}));
  const [completed, setCompleted] = useState(() => readStorage("playform-completed", []));
  const [saved, setSaved] = useState(() => readStorage("playform-saved", []));

  useEffect(() => {
    localStorage.setItem("playform-notes", JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem("playform-completed", JSON.stringify(completed));
  }, [completed]);

  useEffect(() => {
    localStorage.setItem("playform-saved", JSON.stringify(saved));
  }, [saved]);

  const openChallenge = (challenge) => {
    setActive(challenge);
    setPage("detail");
  };

  const startChallenge = (challenge) => {
    setActive(challenge);
    setPage("workspace");
  };

  const updateNote = (field, value) => {
    setNotes((previous) => ({
      ...previous,
      [active.id]: {
        ...emptyNotes,
        ...previous[active.id],
        [field]: value
      }
    }));
  };

  const currentNotes = active
    ? { ...emptyNotes, ...notes[active.id] }
    : emptyNotes;

  const toggleSaved = (id) => {
    setSaved((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const completeChallenge = () => {
    setCompleted((previous) =>
      previous.includes(active.id) ? previous : [...previous, active.id]
    );
    setPage("progress");
  };

  const progress = Math.round((completed.length / challenges.length) * 100);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <button className="brand" onClick={() => setPage("discover")}>
          <span className="brand-symbol">P.</span>
          <span>playform<span className="brand-dot">.</span></span>
        </button>

        <div className="sidebar-label">YOUR STUDIO</div>

        <nav className="navigation">
          <button
            className={page === "discover" || page === "detail" ? "nav-item active" : "nav-item"}
            onClick={() => setPage("discover")}
          >
            <span>◈</span> Discover
          </button>

          <button
            className={page === "workspace" ? "nav-item active" : "nav-item"}
            onClick={() => {
              if (active) setPage("workspace");
              else setPage("discover");
            }}
          >
            <span>▤</span> My workspace
          </button>

          <button
            className={page === "progress" ? "nav-item active" : "nav-item"}
            onClick={() => setPage("progress")}
          >
            <span>◷</span> My progress
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-note">
            <span className="note-star">✳</span>
            <p>Good design starts with better questions.</p>
            <span className="note-small">KEEP EXPERIMENTING.</span>
          </div>
          <div className="profile">
            <div className="avatar">D</div>
            <div>
              <strong>Creative explorer</strong>
              <small>Free member</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">PLAYFORM <span>/</span> {page.toUpperCase()}</div>
          <div className="topbar-right">
            <span className="online-dot"></span>
            YOUR CREATIVE SPACE
          </div>
        </header>

        {page === "discover" && (
          <section className="page-container">
            <div className="hero">
              <div className="hero-copy">
                <div className="eyebrow"><span></span> A PLAYGROUND FOR PRODUCT THINKERS</div>
                <h1>Think better.<br />Design <span>braver.</span></h1>
                <p>Small challenges. Big ideas. A space to experiment, question and grow as a designer.</p>
                <button className="primary-button" onClick={() => openChallenge(challenges[0])}>
                  Explore challenges <span>↗</span>
                </button>
              </div>
              <div className="hero-art">
                <div className="art-circle circle-one"></div>
                <div className="art-circle circle-two"></div>
                <div className="art-square">✳</div>
                <div className="art-label">IDEAS<br />IN MOTION.</div>
                <div className="art-small">01 — 03</div>
              </div>
              <div className="hero-index">VOL. 01 / THE CREATIVE EDITION</div>
            </div>

            <div className="home-progress">
  <div>
    <span className="eyebrow">YOUR CREATIVE JOURNEY</span>
    <strong>{completed.length} / 3</strong>
    <span> challenges completed</span>
  </div>
  <div className="home-progress-track">
    <div style={{ width: `${progress}%` }} />
  </div>
</div>

            <div className="section-heading">
              <div>
                <div className="eyebrow">PICK YOUR NEXT EXPERIMENT</div>
                <h2>Challenges worth solving<span>.</span></h2>
              </div>
              <span className="section-count">03 CHALLENGES</span>
            </div>

            <div className="challenge-grid">
              {challenges.map((challenge, index) => (
                <article className={`challenge-card ${challenge.color}`} key={challenge.id}>
                  <div className="card-top">
                    <span className="card-category">{challenge.category}</span>
                    <button
                      className={`bookmark ${saved.includes(challenge.id) ? "bookmarked" : ""}`}
                      onClick={() => toggleSaved(challenge.id)}
                      aria-label="Save challenge"
                    >
                      {saved.includes(challenge.id) ? "♥" : "♡"}
                    </button>
                  </div>
                  <div className="card-illustration">
                    <span>{challenge.icon}</span>
                    <div className="illustration-number">0{index + 1}</div>
                  </div>
                  <h3>{challenge.title}</h3>
                  <p>{challenge.description}</p>
                  <div className="card-meta">
                    <span>{challenge.difficulty}</span>
                    <span>{challenge.time}</span>
                  </div>
                  <button className="card-link" onClick={() => openChallenge(challenge)}>
                    Explore challenge <span>↗</span>
                  </button>
                </article>
              ))}
            </div>

            <div className="daily-prompt">
              <div className="daily-icon">✳</div>
              <div>
                <span className="eyebrow">A LITTLE FOOD FOR THOUGHT</span>
                <h3>What is one everyday frustration you would love to redesign?</h3>
              </div>
              <span className="daily-tag">TODAY'S PROMPT</span>
            </div>

            <footer className="footer">
              <span>PLAYFORM © 2026</span>
              <span>MADE FOR CURIOUS MINDS.</span>
            </footer>
          </section>
        )}

        {page === "detail" && active && (
          <section className="page-container detail-page">
            <button className="back-button" onClick={() => setPage("discover")}>← Back to discover</button>
            <div className={`detail-hero ${active.color}`}>
              <div className="eyebrow">{active.category} / DESIGN CHALLENGE</div>
              <div className="detail-symbol">{active.icon}</div>
              <h1>{active.title}</h1>
              <p>{active.description}</p>
              <div className="detail-meta">{active.difficulty} <span>•</span> {active.time}</div>
            </div>

            <div className="detail-columns">
              <div className="detail-main">
                <div className="eyebrow">THE CHALLENGE</div>
                <h2>Start with the problem, not the pixels.</h2>
                <p>{active.pain}</p>
                <div className="detail-info">
                  <span>TARGET AUDIENCE</span>
                  <strong>{active.audience}</strong>
                </div>
                <div className="detail-info">
                  <span>YOUR CONSTRAINT</span>
                  <strong>{active.constraint}</strong>
                </div>
                <div className="detail-info">
                  <span>EXPECTED OUTCOME</span>
                  <strong>{active.deliverable}</strong>
                </div>
              </div>
              <aside className="detail-aside">
                <span className="eyebrow">YOUR MISSION</span>
                <h3>Make something meaningful.</h3>
                <p>Explore the problem, understand your users and document your design thinking.</p>
                <button className="primary-button full-button" onClick={() => startChallenge(active)}>
                  Start challenge ↗
                </button>
                <button className="secondary-button full-button" onClick={() => toggleSaved(active.id)}>
                  {saved.includes(active.id) ? "♥ Saved" : "♡ Save for later"}
                </button>
              </aside>
            </div>
          </section>
        )}

        {page === "workspace" && active && (
          <section className="page-container workspace-page">
            <button className="back-button" onClick={() => openChallenge(active)}>← Challenge overview</button>
            <div className="workspace-heading">
              <div>
                <div className="eyebrow">YOUR CREATIVE WORKSPACE / {active.category}</div>
                <h1>Let's make<br /><span>something better.</span></h1>
                <p>{active.title}</p>
              </div>
              <div className="workspace-mark">✳</div>
            </div>

            <div className="workspace-intro">
              <strong>Think before you design.</strong>
              <p>Use these prompts to document your thinking. Your work is saved locally in this browser.</p>
            </div>

            <div className="workspace-fields">
              {[
                ["understanding", "01", "Understand the problem", "What is actually going wrong? Why does it matter?"],
                ["users", "02", "Understand your users", "Who are you designing for? What do they need?"],
                ["approach", "03", "Explore your approach", "What possible directions or ideas could solve this?"],
                ["solution", "04", "Describe your solution", "What would you design? How would it work?"],
                ["decisions", "05", "Explain your decisions", "Why did you choose this approach? What did you prioritise?"]
              ].map(([field, number, title, placeholder]) => (
                <div className="workspace-field" key={field}>
                  <div className="field-number">{number}</div>
                  <div className="field-content">
                    <label htmlFor={field}>{title}</label>
                    <textarea
                      id={field}
                      value={currentNotes[field]}
                      onChange={(e) => updateNote(field, e.target.value)}
                      placeholder={placeholder}
                      rows="3"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="workspace-actions">
              <span>✳ YOUR IDEAS ARE SAVED AUTOMATICALLY</span>
              <button className="primary-button" onClick={completeChallenge}>
                Mark as completed ✓
              </button>
            </div>
          </section>
        )}

        {page === "progress" && (
          <section className="page-container progress-page">
            <div className="eyebrow">YOUR CREATIVE JOURNEY</div>
            <h1>Look how far<br /><span>you've come.</span></h1>
            <p className="progress-intro">Every challenge is another opportunity to think differently.</p>

            <div className="stats-grid">
              <div className="stat-card"><span>COMPLETED</span><strong>{completed.length}</strong><small>Challenges finished</small></div>
              <div className="stat-card"><span>IN PROGRESS</span><strong>{Object.keys(notes).filter(id => Object.values(notes[id]).some(Boolean) && !completed.includes(Number(id))).length}</strong><small>Challenges started</small></div>
              <div className="stat-card"><span>YOUR PROGRESS</span><strong>{progress}%</strong><small>Overall completion</small></div>
            </div>

            <div className="progress-track">
              <div className="progress-track-heading"><strong>Your progress</strong><span>{completed.length} of {challenges.length} completed</span></div>
              <div className="progress-bar"><div style={{ width: `${progress}%` }}></div></div>
            </div>

            <div className="section-heading progress-section-heading">
              <div><div className="eyebrow">YOUR COLLECTION</div><h2>Saved challenges<span>.</span></h2></div>
            </div>

            <div className="progress-list">
              {challenges.filter(c => saved.includes(c.id) || completed.includes(c.id)).map(c => (
                <button className="progress-item" key={c.id} onClick={() => openChallenge(c)}>
                  <span className={`progress-emoji ${c.color}`}>{c.icon}</span>
                  <span className="progress-item-title"><strong>{c.title}</strong><small>{c.category}</small></span>
                  <span className="progress-status">{completed.includes(c.id) ? "✓ COMPLETED" : "♥ SAVED"}</span>
                  <span>↗</span>
                </button>
              ))}
              {challenges.filter(c => saved.includes(c.id) || completed.includes(c.id)).length === 0 && (
                <div className="empty-state">
                  <span>✳</span>
                  <h3>Your collection starts here.</h3>
                  <p>Save a challenge or complete one to see it here.</p>
                  <button className="secondary-button" onClick={() => setPage("discover")}>Explore challenges</button>
                </div>
              )}
            </div>
            <footer className="footer"><span>PLAYFORM © 2026</span><span>MADE FOR CURIOUS MINDS.</span></footer>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;