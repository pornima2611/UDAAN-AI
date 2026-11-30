import { useEffect, useMemo, useState } from "react";

const jobs = [
  {
    id: 1,
    title: "Junior Java Developer",
    company: "Demo Technology",
    location: "Pune",
    skills: ["Java", "SQL", "OOPs"],
    type: "Fresher",
    description: "Entry-level opportunity to work with Java and SQL."
  },
  {
    id: 2,
    title: "Software Testing Engineer",
    company: "Demo Solutions",
    location: "Pune",
    skills: ["Manual Testing", "SQL", "Selenium"],
    type: "Fresher",
    description: "Learn software testing, test cases and automation."
  },
  {
    id: 3,
    title: "Frontend Developer",
    company: "Demo Innovations",
    location: "Remote",
    skills: ["HTML", "CSS", "JavaScript", "React"],
    type: "Entry Level",
    description: "Build responsive websites and user interfaces."
  }
];

const questions = [
  {
    question: "Tell me about yourself.",
    answer:
      "Start with your education, technical skills, projects and career goal. Keep your answer clear and concise."
  },
  {
    question: "What is Java?",
    answer:
      "Java is a high-level, object-oriented programming language. It is widely used to build platform-independent applications."
  },
  {
    question: "What is Smoke Testing?",
    answer:
      "Smoke Testing is a basic test performed on a new build to check whether the critical functionalities are working."
  }
];

const styles = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@500;600;700;800&display=swap');

* { box-sizing: border-box; }

:root {
  font-family: 'DM Sans', sans-serif;
  color: #202442;
  background: #f7f8ff;
}

body { margin: 0; min-width: 320px; }
button, input, textarea, select { font: inherit; }
button { cursor: pointer; }

.app { min-height: 100vh; }
.nav {
  height: 76px;
  padding: 0 7%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: white;
  border-bottom: 1px solid #ecebfa;
}
.brand {
  font: 800 27px 'Manrope', sans-serif;
  color: #4435a8;
  letter-spacing: -1px;
}
.brand span { color: #f29a50; }
.nav-note { color: #777b96; font-size: 13px; }

.hero {
  padding: 65px 20px 58px;
  text-align: center;
  color: white;
  background:
    radial-gradient(circle at 15% 20%, #6c5ce7 0, transparent 30%),
    radial-gradient(circle at 90% 80%, #7949c5 0, transparent 30%),
    linear-gradient(130deg, #21194f, #4435a8 65%, #5c43bb);
}
.tag {
  display: inline-block;
  padding: 8px 15px;
  border: 1px solid #aaa0ee;
  border-radius: 30px;
  color: #e9e5ff;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1px;
}
.hero h1 {
  color: white;
  font: 800 clamp(34px, 5vw, 58px)/1.17 'Manrope', sans-serif;
  letter-spacing: -2px;
  margin: 23px 0 15px;
}
.hero h1 span { color: #ffc27f; }
.hero-copy {
  max-width: 620px;
  margin: 0 auto;
  color: #e1def8;
  font-size: 16px;
  line-height: 1.7;
}
.search {
  display: flex;
  gap: 9px;
  max-width: 700px;
  margin: 30px auto 0;
  padding: 8px;
  border-radius: 15px;
  background: white;
  box-shadow: 0 12px 35px #130d3c35;
}
.search input {
  flex: 1;
  min-width: 0;
  padding: 13px;
  border: 0;
  outline: 0;
  color: #202442;
  background: transparent;
}
.primary {
  border: 0;
  border-radius: 11px;
  padding: 13px 20px;
  color: white;
  background: #ed9146;
  font-weight: 700;
}
.primary:hover { background: #db7e32; }

.voice-row {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 19px;
}
.mic {
  padding: 12px 20px;
  color: white;
  background: #ffffff18;
  border: 1px solid #c4b9ff;
  border-radius: 30px;
  font-weight: 700;
}
.mic.active { background: #e65b68; }
.language {
  padding: 11px 13px;
  color: white;
  background: #ffffff18;
  border: 1px solid #c4b9ff;
  border-radius: 10px;
}
.language option { color: #202442; }

.transcript {
  max-width: 700px;
  margin: 18px auto 0;
  padding: 16px;
  background: #ffffff16;
  border: 1px solid #c4b9ff;
  border-radius: 14px;
  text-align: left;
}
.transcript label { display: block; margin-bottom: 9px; font-weight: 700; }
.transcript textarea {
  width: 100%;
  min-height: 75px;
  padding: 12px;
  resize: vertical;
  border: 1px solid #ddd8fa;
  border-radius: 9px;
  color: #202442;
  background: white;
}
.transcript-actions { display: flex; gap: 10px; margin-top: 10px; }
.confirm {
  border: 0;
  border-radius: 9px;
  padding: 10px 16px;
  color: white;
  background: #ed9146;
  font-weight: 700;
}
.cancel {
  border: 1px solid #d8d3f6;
  border-radius: 9px;
  padding: 10px 16px;
  color: white;
  background: transparent;
}

.content { max-width: 1120px; margin: 42px auto; padding: 0 24px; }
.welcome {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  flex-wrap: wrap;
}
.welcome h2 {
  margin: 0 0 7px;
  font: 800 23px 'Manrope', sans-serif;
}
.muted { color: #777d94; line-height: 1.6; }
.tabs {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin: 28px 0;
}
.tab {
  padding: 11px 18px;
  border: 1px solid #e3e3f1;
  border-radius: 10px;
  color: #59617c;
  background: white;
  font-weight: 600;
}
.tab.selected {
  color: white;
  background: #4939ae;
  border-color: #4939ae;
}
.section-heading {
  margin-bottom: 7px;
  font: 800 23px 'Manrope', sans-serif;
}
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 18px;
  margin-top: 22px;
}
.card {
  padding: 23px;
  border: 1px solid #e9e8f4;
  border-radius: 17px;
  background: white;
  box-shadow: 0 7px 25px #24235b08;
}
.card h3 { margin: 13px 0 8px; font: 800 18px 'Manrope', sans-serif; }
.card p { color: #717891; line-height: 1.6; }
.pill {
  display: inline-block;
  padding: 6px 11px;
  border-radius: 20px;
  color: #4b3ab1;
  background: #efedff;
  font-size: 12px;
  font-weight: 700;
}
.skills { color: #4c5270 !important; font-size: 14px; }
.save {
  margin-top: 8px;
  padding: 10px 15px;
  border: 0;
  border-radius: 9px;
  color: white;
  background: #4939ae;
  font-weight: 700;
}
.save.saved { color: #236c50; background: #e4f7ee; }
.note { margin-top: 22px; color: #858aa0; font-size: 12px; line-height: 1.6; }
.empty, .panel {
  padding: 26px;
  border: 1px solid #e9e8f4;
  border-radius: 15px;
  background: white;
}
.panel { max-width: 750px; }
.panel h2 { font: 800 22px 'Manrope', sans-serif; }
.field { display: block; margin: 15px 0; }
.field span { display: block; margin-bottom: 7px; font-weight: 700; font-size: 14px; }
.field input, .field textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #dedfee;
  border-radius: 9px;
  outline-color: #7464d0;
}
.field textarea { min-height: 90px; resize: vertical; }
.preview {
  margin-top: 18px;
  padding: 20px;
  border: 1px dashed #aaa1e4;
  border-radius: 12px;
  background: #faf9ff;
}
.answer {
  margin-top: 13px;
  padding: 15px;
  border-radius: 10px;
  color: #454b69;
  background: #f1efff;
  line-height: 1.6;
}
.status { margin-top: 12px; color: #ffdfb8; font-size: 13px; }
footer {
  padding: 30px 15px;
  color: #858aa0;
  text-align: center;
  font-size: 13px;
}

@media(max-width: 650px) {
  .nav { height: 65px; padding: 0 18px; }
  .brand { font-size: 23px; }
  .nav-note { display: none; }
  .hero { padding: 48px 17px; }
  .hero h1 { letter-spacing: -1px; }
  .hero-copy br { display: none; }
  .search { flex-wrap: wrap; }
  .search input { flex-basis: 100%; }
  .search .primary { flex: 1; }
  .content { margin: 30px auto; padding: 0 17px; }
  .welcome h2 { font-size: 20px; }
}
`;

function getSearchWords(value) {
  const ignored = new Set([
    "mala", "madhe", "pahije", "job", "jobs", "the", "for",
    "and", "with", "want", "need", "please", "me", "in", "a",
    "ani", "aahe", "have", "looking"
  ]);

  return value
    .toLowerCase()
    .replace(/[.,!?;:]/g, " ")
    .split(/\s+/)
    .filter(word => word.length > 1 && !ignored.has(word));
}

export default function App() {
  const [language, setLanguage] = useState("en-IN");
  const [query, setQuery] = useState("");
  const [transcript, setTranscript] = useState("");
  const [showTranscript, setShowTranscript] = useState(false);
  const [listening, setListening] = useState(false);
  const [searched, setSearched] = useState(false);
  const [tab, setTab] = useState("Jobs");
  const [status, setStatus] = useState("");
  const [saved, setSaved] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("udaan-saved-jobs") || "[]");
    } catch {
      return [];
    }
  });

  const [resume, setResume] = useState({
    name: "",
    skills: "",
    education: "",
    projects: ""
  });

  const [questionIndex, setQuestionIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [showSample, setShowSample] = useState(false);

  useEffect(() => {
    localStorage.setItem("udaan-saved-jobs", JSON.stringify(saved));
  }, [saved]);

  const filteredJobs = useMemo(() => {
  const words = getSearchWords(query);

  if (!words.length) return jobs;

  return jobs
    .map(job => {
      const searchable = [
        job.title,
        job.company,
        job.location,
        job.type,
        ...job.skills
      ].join(" ").toLowerCase();

      const searchableWords = new Set(
        searchable.split(/[^a-z0-9+#.]+/).filter(Boolean)
      );

      const score = words.reduce((total, word) => {
        return total + (searchableWords.has(word) ? 1 : 0);
      }, 0);

      return { ...job, score };
    })
    .filter(job => job.score === words.length)
    .sort((a, b) => b.score - a.score);
}, [query]);

  const startVoice = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setStatus("Voice search is not supported here. Please use Chrome or type your search.");
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = language;
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setListening(true);
        setStatus("Listening... Please speak now.");
      };

      recognition.onresult = event => {
        const spokenText = event.results[0][0].transcript;
        setTranscript(spokenText);
        setShowTranscript(true);
        setStatus("Please review your words before searching.");
      };

      recognition.onerror = event => {
        setStatus(
          event.error === "not-allowed"
            ? "Microphone permission denied. Allow microphone access or type your search."
            : "Voice not recognized. Please try again or type your search."
        );
      };

      recognition.onend = () => setListening(false);
      recognition.start();
    } catch {
      setListening(false);
      setStatus("Could not start voice search. Please try again.");
    }
  };

  const confirmTranscript = () => {
    setQuery(transcript);
    setSearched(true);
    setShowTranscript(false);
    setTab("Jobs");
    setStatus("Your search is ready!");
  };

  const toggleSaved = id => {
    setSaved(current =>
      current.includes(id)
        ? current.filter(item => item !== id)
        : [...current, id]
    );
  };

  const visibleJobs =
    tab === "Saved Jobs"
      ? jobs.filter(job => saved.includes(job.id))
      : filteredJobs;

  return (
    <div className="app">
      <style>{styles}</style>

      <header className="nav">
        <div className="brand">UDAAN<span>AI</span> ✦</div>
        <div className="nav-note">Your Voice. Your Career. Your Udaan.</div>
      </header>

      <section className="hero">
        <div className="tag">✦ YOUR AI CAREER ASSISTANT</div>
        <h1>
          Your Voice. Your Career.
          <br />
          Your <span>Udaan.</span>
        </h1>
        <p className="hero-copy">
          Discover opportunities, improve your resume and practise for interviews.
          <br />
          Start your career journey in the language you feel comfortable with.
        </p>

        <div className="search">
          <input
            value={query}
            onChange={event => setQuery(event.target.value)}
            onKeyDown={event => {
              if (event.key === "Enter") {
                setSearched(true);
                setTab("Jobs");
              }
            }}
            placeholder="Try: Java Developer jobs in Pune..."
          />
          <button
            className="primary"
            onClick={() => {
              setSearched(true);
              setTab("Jobs");
            }}
          >
            Find Jobs →
          </button>
        </div>

        <div className="voice-row">
          <button
            className={`mic ${listening ? "active" : ""}`}
            onClick={startVoice}
            disabled={listening}
          >
            {listening ? "🔴 Listening..." : "🎙 Speak to UDAAN AI"}
          </button>

          <select
            className="language"
            value={language}
            onChange={event => setLanguage(event.target.value)}
            aria-label="Choose voice language"
          >
            <option value="en-IN">English</option>
            <option value="mr-IN">मराठी</option>
            <option value="hi-IN">हिन्दी</option>
          </select>
        </div>

        {status && <div className="status" role="status">{status}</div>}

        {showTranscript && (
          <div className="transcript">
            <label htmlFor="transcript">Review and edit what you said</label>
            <textarea
              id="transcript"
              value={transcript}
              onChange={event => setTranscript(event.target.value)}
            />
            <div className="transcript-actions">
              <button className="confirm" onClick={confirmTranscript}>
                Confirm & Find Jobs
              </button>
              <button
                className="cancel"
                onClick={() => setShowTranscript(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </section>

      <main className="content">
        <div className="welcome">
          <div>
            <h2>Welcome to your next opportunity 👋</h2>
            <p className="muted">
              One voice can take you closer to your dream career.
            </p>
          </div>
        </div>

        <div className="tabs">
          {["Jobs", "Saved Jobs", "Resume Builder", "Interview Practice"].map(item => (
            <button
              key={item}
              className={`tab ${tab === item ? "selected" : ""}`}
              onClick={() => setTab(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {(tab === "Jobs" || tab === "Saved Jobs") && (
          <>
            <h2 className="section-heading">
              {tab === "Saved Jobs"
                ? "Your Saved Jobs"
                : searched
                  ? "Search Results"
                  : "Explore Opportunities"}
            </h2>
            <p className="muted">
              {tab === "Saved Jobs"
                ? "Your bookmarked opportunities are listed here."
                : "Explore entry-level roles and discover your next step."}
            </p>

            {visibleJobs.length > 0 ? (
              <div className="cards">
                {visibleJobs.map(job => (
                  <article className="card" key={job.id}>
                    <span className="pill">{job.type}</span>
                    <h3>{job.title}</h3>
                    <p>
                      <strong>{job.company}</strong>
                      <br />
                      📍 {job.location}
                    </p>
                    <p className="skills">
                      <strong>Skills:</strong> {job.skills.join(", ")}
                    </p>
                    <p>{job.description}</p>
                    <button
                      className={`save ${saved.includes(job.id) ? "saved" : ""}`}
                      onClick={() => toggleSaved(job.id)}
                    >
                      {saved.includes(job.id) ? "✓ Saved" : "＋ Save Job"}
                    </button>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty">
                {tab === "Saved Jobs"
                  ? "You have not saved any jobs yet. Explore Jobs and save an opportunity."
                  : "No matching demo jobs found. Try Java, Testing, SQL, Pune or Remote."}
              </div>
            )}

            <p className="note">
              Demo notice: These are sample listings created for the prototype.
              They are not verified live vacancies. Always check an employer's
              official careers page before applying.
            </p>
          </>
        )}

        {tab === "Resume Builder" && (
          <section className="panel">
            <h2>✨ Resume Builder</h2>
            <p className="muted">
              Add your details to create a simple resume preview.
            </p>

            <label className="field">
              <span>Full Name</span>
              <input
                value={resume.name}
                onChange={e => setResume({ ...resume, name: e.target.value })}
                placeholder="Enter your full name"
              />
            </label>

            <label className="field">
              <span>Technical Skills</span>
              <input
                value={resume.skills}
                onChange={e => setResume({ ...resume, skills: e.target.value })}
                placeholder="Java, SQL, HTML, CSS..."
              />
            </label>

            <label className="field">
              <span>Education</span>
              <input
                value={resume.education}
                onChange={e => setResume({ ...resume, education: e.target.value })}
                placeholder="Your degree and passing year"
              />
            </label>

            <label className="field">
              <span>Projects</span>
              <textarea
                value={resume.projects}
                onChange={e => setResume({ ...resume, projects: e.target.value })}
                placeholder="Describe your academic or personal projects"
              />
            </label>

            <div className="preview">
              <h3>{resume.name || "Your Name"}</h3>
              <p><strong>Skills:</strong> {resume.skills || "Your technical skills"}</p>
              <p><strong>Education:</strong> {resume.education || "Your education"}</p>
              <p><strong>Projects:</strong> {resume.projects || "Your projects"}</p>
            </div>
            <p className="note">
              This is a basic resume preview, not a downloadable ATS resume yet.
            </p>
          </section>
        )}

        {tab === "Interview Practice" && (
          <section className="panel">
            <h2>🎯 Interview Practice</h2>
            <p className="muted">
              Practise answering common fresher interview questions.
            </p>

            <label className="field">
              <span>Choose a question</span>
              <select
                value={questionIndex}
                onChange={e => {
                  setQuestionIndex(Number(e.target.value));
                  setAnswer("");
                  setShowSample(false);
                }}
              >
                {questions.map((item, index) => (
                  <option key={index} value={index}>
                    {item.question}
                  </option>
                ))}
              </select>
            </label>

            <h3>{questions[questionIndex].question}</h3>
            <label className="field">
              <span>Your Answer</span>
              <textarea
                value={answer}
                onChange={e => setAnswer(e.target.value)}
                placeholder="Type your answer here..."
              />
            </label>

            <button
              className="save"
              onClick={() => setShowSample(!showSample)}
            >
              {showSample ? "Hide guidance" : "Show answer guidance"}
            </button>

            {showSample && (
              <div className="answer">
                <strong>Guidance:</strong>
                <p>{questions[questionIndex].answer}</p>
              </div>
            )}
            <p className="note">
              This practice feature provides sample guidance. It does not yet
              provide automated AI scoring or feedback.
            </p>
          </section>
        )}
      </main>

      <footer>
        © 2026 UDAAN AI · Your Voice. Your Career. Your Udaan.
      </footer>
    </div>
  );
}