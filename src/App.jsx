
import React, { useEffect, useMemo, useRef, useState } from "react";
import "./index.css";

const jobs = [
  {
    id: 1,
    title: "Junior Java Developer",
    company: "Demo Tech Solutions",
    location: "Pune",
    type: "Full-time",
    level: "Fresher",
    skills: ["Java", "SQL", "OOPs"],
    description: "Build and maintain Java applications. Suitable for entry-level candidates.",
  },
  {
    id: 2,
    title: "Software Testing Engineer",
    company: "Demo Quality Labs",
    location: "Remote",
    type: "Full-time",
    level: "Fresher",
    skills: ["Manual Testing", "SQL", "Test Cases"],
    description: "Work on test cases, bug reporting and software quality checks.",
  },
  {
    id: 3,
    title: "Frontend Developer",
    company: "Demo Web Systems",
    location: "Remote",
    type: "Full-time",
    level: "Fresher",
    skills: ["HTML", "CSS", "JavaScript"],
    description: "Create responsive user interfaces using modern web technologies.",
  },
  {
    id: 4,
    title: "Junior QA Engineer",
    company: "Demo Digital Services",
    location: "Pune",
    type: "Full-time",
    level: "Fresher",
    skills: ["Manual Testing", "Selenium", "Java"],
    description: "Support functional testing and automation testing activities.",
  },
  {
    id: 5,
    title: "Associate Software Engineer",
    company: "Demo Software Hub",
    location: "India",
    type: "Full-time",
    level: "Fresher",
    skills: ["Java", "SQL", "Programming"],
    description: "Entry-level software development role for fresh graduates.",
  },
  {
    id: 6,
    title: "Automation Testing Trainee",
    company: "Demo TestWorks",
    location: "Pune",
    type: "Full-time",
    level: "Fresher",
    skills: ["Selenium", "Java", "TestNG"],
    description: "Practice automation testing using Selenium and Java.",
  },
];

const questions = [
  {
    category: "HR",
    q: "Tell me about yourself.",
    hint: "Introduce your education, technical skills, training and projects.",
  },
  {
    category: "HR",
    q: "Why should we hire you as a fresher?",
    hint: "Talk about your learning attitude, technical knowledge and willingness to contribute.",
  },
  {
    category: "HR",
    q: "What are your strengths?",
    hint: "Mention qualities that are useful at work and give a simple example.",
  },
  {
    category: "HR",
    q: "What is your career goal?",
    hint: "Explain your short-term goal and how you want to grow in IT.",
  },
  {
    category: "HR",
    q: "Are you comfortable working in a team?",
    hint: "Explain how you communicate, cooperate and share responsibilities.",
  },
  {
    category: "Java",
    q: "What is Java?",
    hint: "Explain Java as a high-level, class-based, object-oriented programming language.",
  },
  {
    category: "Java",
    q: "What are the main features of Java?",
    hint: "Think about platform independence, object-oriented programming, security and robustness.",
  },
  {
    category: "Java",
    q: "What is OOP?",
    hint: "Explain Object-Oriented Programming and name its four main principles.",
  },
  {
    category: "Java",
    q: "What is the difference between JDK, JRE and JVM?",
    hint: "Explain the development kit, runtime environment and virtual machine.",
  },
  {
    category: "Java",
    q: "What is inheritance in Java?",
    hint: "Explain how one class can acquire properties and methods of another class.",
  },
  {
    category: "Manual Testing",
    q: "What is Software Testing?",
    hint: "Explain checking software to find defects and verify that it meets requirements.",
  },
  {
    category: "Manual Testing",
    q: "What is Smoke Testing?",
    hint: "Explain checking the basic and critical functionality of a new build.",
  },
  {
    category: "Manual Testing",
    q: "What is Sanity Testing?",
    hint: "Explain checking specific functionality after a small change or bug fix.",
  },
  {
    category: "Manual Testing",
    q: "What is Regression Testing?",
    hint: "Explain checking existing features after code changes.",
  },
  {
    category: "Manual Testing",
    q: "What is a Test Case?",
    hint: "Mention steps, test data, expected result and actual result.",
  },
  {
    category: "SQL",
    q: "What is SQL?",
    hint: "Explain SQL and its use with relational databases.",
  },
  {
    category: "SQL",
    q: "What is a Primary Key?",
    hint: "Explain unique identification of each record in a table.",
  },
  {
    category: "SQL",
    q: "What is a Foreign Key?",
    hint: "Explain the relationship between two tables.",
  },
  {
    category: "SQL",
    q: "What is the difference between WHERE and HAVING?",
    hint: "Think about filtering rows before grouping and filtering groups after grouping.",
  },
  {
    category: "SQL",
    q: "What is a JOIN in SQL?",
    hint: "Explain combining data from two or more tables using related columns.",
  },
];

const sampleAnswers = {
  "Tell me about yourself.":
    "My name is [Your Name]. I completed my Bachelor of Computer Science in 2025 from Savitribai Phule Pune University. I have knowledge of Java, SQL, HTML, CSS and JavaScript. I have also completed Software Testing with Java training. I have worked on academic and testing projects, and I am looking for an opportunity to start my career in the IT industry.",

  "Why should we hire you as a fresher?":
    "As a fresher, I have a strong willingness to learn and improve my technical skills. I have basic knowledge of Java, SQL and software testing. I am sincere, adaptable and ready to take responsibility. I will work hard and contribute positively to the team.",

  "What are your strengths?":
    "My strengths are that I am a quick learner, responsible and consistent. I am comfortable learning new technologies and I try to complete my work carefully. I also accept feedback and use it to improve.",

  "What is your career goal?":
    "My short-term goal is to get an opportunity in the IT industry where I can apply my technical knowledge and gain practical experience. My long-term goal is to become a skilled software professional and take on more responsibilities.",

  "Are you comfortable working in a team?":
    "Yes, I am comfortable working in a team. I believe teamwork helps us share ideas, solve problems and complete tasks effectively. I am ready to communicate, cooperate and learn from my teammates.",

  "What is Java?":
    "Java is a high-level, class-based and object-oriented programming language. It is platform independent because Java code is compiled into bytecode, which runs on the Java Virtual Machine. Java is widely used for developing different types of applications.",

  "What are the main features of Java?":
    "The main features of Java include platform independence, object-oriented programming, simplicity, security, robustness, multithreading and portability. These features make Java useful for developing reliable applications.",

  "What is OOP?":
    "OOP stands for Object-Oriented Programming. It is a programming approach based on classes and objects. The four main principles are encapsulation, inheritance, polymorphism and abstraction.",

  "What is the difference between JDK, JRE and JVM?":
    "JVM stands for Java Virtual Machine and it executes Java bytecode. JRE stands for Java Runtime Environment and provides the environment required to run Java applications. JDK stands for Java Development Kit and includes development tools such as the compiler along with the runtime environment.",

  "What is inheritance in Java?":
    "Inheritance is an OOP concept in which one class acquires the properties and methods of another class. It helps with code reusability. In Java, inheritance is implemented using the extends keyword for classes.",

  "What is Software Testing?":
    "Software Testing is the process of checking an application to identify defects and verify that it works according to the requirements. It helps improve the quality, reliability and performance of software.",

  "What is Smoke Testing?":
    "Smoke Testing is a type of testing performed on a new build to check whether the basic and critical functionalities are working properly. If smoke testing fails, the build is not suitable for further detailed testing.",

  "What is Sanity Testing?":
    "Sanity Testing is a type of testing performed after a small change or bug fix to verify that the affected functionality is working correctly. It is usually narrow and focused.",

  "What is Regression Testing?":
    "Regression Testing is performed after code changes, enhancements or bug fixes to make sure that existing functionality is still working correctly and has not been affected by the changes.",

  "What is a Test Case?":
    "A Test Case is a set of conditions and steps used to verify a particular functionality. It usually includes a test case ID, preconditions, test steps, test data, expected result and actual result.",

  "What is SQL?":
    "SQL stands for Structured Query Language. It is used to create, retrieve, update and manage data in relational database management systems. Common SQL commands include SELECT, INSERT, UPDATE and DELETE.",

  "What is a Primary Key?":
    "A Primary Key is a column or combination of columns that uniquely identifies each record in a table. It must contain unique values and cannot contain NULL values.",

  "What is a Foreign Key?":
    "A Foreign Key is a column or set of columns in one table that refers to a Primary Key or unique key in another table. It helps establish relationships between tables and maintain referential integrity.",

  "What is the difference between WHERE and HAVING?":
    "WHERE filters individual rows before grouping is performed. HAVING filters groups after the GROUP BY clause. WHERE is generally used with row conditions, while HAVING is commonly used with aggregate conditions.",

  "What is a JOIN in SQL?":
    "A JOIN is used to combine related rows from two or more tables based on a common column. Common types include INNER JOIN, LEFT JOIN, RIGHT JOIN and FULL OUTER JOIN.",
};

const defaultResume = {
  name: "",
  headline: "BCS Graduate | Java Developer | Software Testing",
  email: "",
  phone: "",
  location: "Satara, Maharashtra",
  linkedin: "",
  github: "",
  summary: "",
  education:
    "Bachelor of Computer Science (BCS)\nVidya Pratishthan's Commerce and Science College, Indapur\nSavitribai Phule Pune University | 2025 | 70.82%",
  skills:
    "Java, SQL, HTML, CSS, JavaScript, Manual Testing, Selenium, TestNG",
  projects:
    "Cyclos Banking Application – Manual Testing\nCreated and executed test cases for banking application features and documented defects.\n\nZoo Management System – Academic Project\nDeveloped an academic project to manage zoo-related information.",
  certifications: "Software Testing with Java – QSpiders, Deccan Pune",
  experience: "",
};

const SEARCH_PHRASES = [
  [/जावा\s*डेव्हलपर/g, "java developer"],
  [/जावा\s*डेवलपर/g, "java developer"],
  [/जावा\s*डिव्हलपर/g, "java developer"],
  [/जावा\s*विकासक/g, "java developer"],
  [/मॅन्युअल\s*टेस्टिंग/g, "manual testing"],
  [/मॅन्युअल\s*चाचणी/g, "manual testing"],
  [/सॉफ्टवेअर\s*टेस्टिंग/g, "software testing"],
  [/सॉफ्टवेअर\s*चाचणी/g, "software testing"],
  [/ऑटोमेशन\s*टेस्टिंग/g, "automation testing"],
  [/फ्रंट\s*एंड|फ्रंटएंड/g, "frontend"],
  [/वेब\s*डेव्हलपर|वेब\s*डेवलपर/g, "web developer"],
  [/पुण्यात|पुणे/g, "pune"],
  [/मुंबईत|मुंबई/g, "mumbai"],
  [/बेंगळुरू|बंगलोर/g, "bengaluru"],
  [/घरून|रिमोट/g, "remote"],
  [/मला|पाहिजे|हवी आहे|हवे आहे|दाखवा|शोधा/g, " "],
];

const TOKEN_ALIASES = {
  java: ["java", "जावा"],
  developer: ["developer", "programmer", "डेवलपर", "डेव्हलपर", "विकासक"],
  frontend: ["frontend", "front-end", "web", "फ्रंटएंड"],
  web: ["web", "frontend", "वेब"],
  testing: ["testing", "टेस्टिंग", "चाचणी"],
  manual: ["manual", "मॅन्युअल"],
  automation: ["automation", "ऑटोमेशन"],
  tester: ["tester", "testing", "टेस्टर"],
  qa: ["qa", "quality", "गुणवत्ता"],
  engineer: ["engineer", "इंजिनिअर", "अभियंता"],
  sql: ["sql", "एसक्यूएल"],
  pune: ["pune", "पुणे"],
  mumbai: ["mumbai", "मुंबई"],
  bengaluru: ["bengaluru", "bangalore", "बेंगळुरू"],
  remote: ["remote", "work from home", "घरून"],
  fresher: ["fresher", "entry", "level", "फ्रेशर"],
  software: ["software", "सॉफ्टवेअर"],
};

function normalize(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/work\s+from\s+home/g, "remote")
    .replace(/front\s+end/g, "frontend")
    .replace(/[^\p{L}\p{N}+#.]+/gu, " ")
    .trim();
}

function getSearchGroups(query) {
  let cleaned = String(query || "").toLowerCase();

  SEARCH_PHRASES.forEach(([pattern, replacement]) => {
    cleaned = cleaned.replace(pattern, replacement);
  });

  cleaned = cleaned
    .replace(
      /\bmala\b|\bpahije\b|\bdakhva\b|\bshodha\b|\bplease\b|\bshow\b|\bfind\b|\bsearch\b|\bjobs?\b|\broles?\b|\bvacancies\b|\bin\b|\bat\b|\bnear\b|\band\b/gi,
      " "
    )
    .replace(/work\s+from\s+home/g, "remote")
    .replace(/front\s+end/g, "frontend");

  const tokens = normalize(cleaned).split(/\s+/).filter(Boolean);

  return tokens.map((token) => TOKEN_ALIASES[token] || [token]);
}

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [page, setPage] = useState("home");
  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("en-IN");
  const [locationFilter, setLocationFilter] = useState("All");
  const [voiceMessage, setVoiceMessage] = useState("");
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);

  const [saved, setSaved] = useState(() => {
    const keys = [
      "udaanSavedJobs_v5",
      "udaanSavedJobs_v4",
      "udaanSavedJobs_v3",
      "udaanSavedJobs_v2",
    ];

    const merged = keys.flatMap((key) => {
      const value = readStorage(key, []);
      return Array.isArray(value) ? value : [];
    });

    return [...new Set(merged)];
  });

  const [resume, setResume] = useState(() => ({
    ...defaultResume,
    ...readStorage("udaanResume", {}),
  }));

  const [category, setCategory] = useState("All");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [showSampleAnswer, setShowSampleAnswer] = useState(false);
  const [answers, setAnswers] = useState(() =>
    readStorage("udaanAnswers", {})
  );

  const [resumeTemplate, setResumeTemplate] = useState(() => {
    const stored = readStorage("udaanResumeTemplate", "modern");
    return ["modern", "classic", "minimal"].includes(stored)
      ? stored
      : "modern";
  });

  useEffect(() => {
    try {
      [
        "udaanSavedJobs_v5",
        "udaanSavedJobs_v4",
        "udaanSavedJobs_v3",
      ].forEach((key) => {
        localStorage.setItem(key, JSON.stringify(saved));
      });
    } catch {
      // Storage may be unavailable.
    }
  }, [saved]);

  useEffect(() => {
    try {
      localStorage.setItem(
        "udaanResumeTemplate",
        JSON.stringify(resumeTemplate)
      );
    } catch {
      // Storage may be unavailable.
    }
  }, [resumeTemplate]);

  useEffect(() => {
    try {
      localStorage.setItem("udaanResume", JSON.stringify(resume));
    } catch {
      // Storage may be unavailable.
    }
  }, [resume]);

  useEffect(() => {
    try {
      localStorage.setItem("udaanAnswers", JSON.stringify(answers));
    } catch {
      // Storage may be unavailable.
    }
  }, [answers]);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // Already stopped.
        }
      }
    };
  }, []);

  const filteredJobs = useMemo(() => {
    const searchGroups = getSearchGroups(search);

    return jobs.filter((job) => {
      const searchable = normalize(
        [
          job.title,
          job.company,
          job.location,
          job.type,
          job.level,
          ...job.skills,
          job.description,
        ].join(" ")
      );

      const matchesSearch =
        searchGroups.length === 0 ||
        searchGroups.every((alternatives) =>
          alternatives.some((term) =>
            searchable.includes(normalize(term))
          )
        );

      const matchesLocation =
        locationFilter === "All" ||
        job.location === locationFilter;

      return matchesSearch && matchesLocation;
    });
  }, [search, locationFilter]);

  const visibleQuestions = useMemo(
    () =>
      category === "All"
        ? questions
        : questions.filter((item) => item.category === category),
    [category]
  );

  const currentQuestion =
    visibleQuestions[questionIndex] || visibleQuestions[0];

  const savedJobs = jobs.filter((job) => saved.includes(job.id));

  function toggleSaved(id) {
    setSaved((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  function updateResume(event) {
    const { name, value } = event.target;
    setResume((previous) => ({ ...previous, [name]: value }));
  }

  function startVoiceSearch() {
    if (isListening && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
        setVoiceMessage("Stopping voice search...");
      } catch {
        setIsListening(false);
      }
      return;
    }

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setVoiceMessage(
        "Voice search is not supported in this browser. Please use Google Chrome or type your search."
      );
      return;
    }

    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;
    recognition.lang = language;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.continuous = false;

    setVoiceMessage("Starting microphone... Please speak after it starts.");

    recognition.onstart = () => {
      setIsListening(true);
      setVoiceMessage("Listening... Speak now.");
    };

    recognition.onresult = (event) => {
      const transcript =
        event.results?.[0]?.[0]?.transcript?.trim() || "";

      if (transcript) {
        setSearch(transcript);
        setVoiceMessage(
          `Recognized: "${transcript}". Check the job results below.`
        );
      } else {
        setVoiceMessage("I couldn't hear any words. Please try again.");
      }
    };

    recognition.onnomatch = () => {
      setVoiceMessage(
        "I could not recognize those words. Try a shorter job title or type it instead."
      );
    };

    recognition.onerror = (event) => {
      setIsListening(false);

      if (
        event.error === "not-allowed" ||
        event.error === "service-not-allowed"
      ) {
        setVoiceMessage(
          "Microphone permission is blocked. Allow microphone access for this site in Chrome settings, then try again."
        );
      } else if (event.error === "no-speech") {
        setVoiceMessage(
          "No speech detected. Please speak clearly and try again."
        );
      } else if (event.error === "audio-capture") {
        setVoiceMessage(
          "No microphone was found. Check your microphone and try again."
        );
      } else {
        setVoiceMessage(
          `Voice search error (${event.error || "unknown"}). Check microphone permission or type your search.`
        );
      }
    };

    recognition.onend = () => {
      setIsListening(false);
      recognitionRef.current = null;
    };

    try {
      recognition.start();
    } catch {
      setIsListening(false);
      recognitionRef.current = null;
      setVoiceMessage(
        "Voice search could not start. Please wait a moment and try again."
      );
    }
  }

  function changeCategory(nextCategory) {
    setCategory(nextCategory);
    setQuestionIndex(0);
    setShowSampleAnswer(false);
  }

  function generateSummary() {
    const skills =
      resume.skills.trim() || "foundational technical skills";

    const education =
      resume.education
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)[0] || "graduate";

    const training = resume.certifications.trim();
    const project = resume.projects.trim();

    const parts = [
      `Motivated ${education} with knowledge of ${skills}.`,
    ];

    if (training) {
      parts.push(`Completed relevant training in ${training}.`);
    }

    if (project) {
      parts.push(
        "Applied technical knowledge through academic and practical projects."
      );
    }

    parts.push(
      "Eager to begin a career in the IT industry, contribute to a collaborative team and continue developing professional skills."
    );

    setResume((previous) => ({
      ...previous,
      summary: parts.join(" "),
    }));
  }

  function printResume() {
    window.print();
  }

  function JobCard({ job }) {
    const isSaved = saved.includes(job.id);

    return (
      <article className="job-card">
        <div className="job-top">
          <div className="job-icon">{job.title.charAt(0)}</div>
          <span className="pill">Fresher</span>
        </div>

        <h3>{job.title}</h3>
        <div className="muted">{job.company}</div>
        <p className="muted">{job.description}</p>

        <div className="tags">
          {job.skills.map((skill) => (
            <span className="tag" key={skill}>
              {skill}
            </span>
          ))}
        </div>

        <div className="muted">
          {job.location} · {job.type} · {job.level}
        </div>

        <div className="job-actions">
          <span className="muted">Sample role</span>
          <button
            className="text-button"
            onClick={() => toggleSaved(job.id)}
          >
            {isSaved ? "♥ Saved" : "♡ Save Job"}
          </button>
        </div>
      </article>
    );
  }

  return (
    <div className="app">
      <style>{`
        .brand-tag {
          font-size: 11px !important;
          font-weight: 800 !important;
          letter-spacing: .13em !important;
          line-height: 1.6 !important;
        }

        .hero .eyebrow {
          font-size: 13px !important;
          letter-spacing: .15em !important;
          font-weight: 800 !important;
          line-height: 1.7 !important;
        }

        .hero-kicker {
          margin-top: 12px;
          color: #6b6682;
          font-weight: 600;
        }

        .summary-tools,
        .template-picker {
          display: flex;
          flex-direction: column;
          gap: 9px;
          margin-top: 14px;
        }

        .template-options {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .resume-preview {
          transition: all .2s ease;
        }

        .resume-preview.template-modern {
          border-top: 6px solid #7654d6;
        }

        .resume-preview.template-classic {
          border-top: 3px double #343047;
          border-radius: 2px;
          box-shadow: none;
        }

        .resume-preview.template-classic h2 {
          text-align: center;
          font-family: Georgia, serif;
          letter-spacing: .04em;
        }

        .resume-preview.template-classic .resume-headline,
        .resume-preview.template-classic .resume-contact {
          text-align: center;
        }

        .resume-preview.template-classic .resume-section h3 {
          border-bottom: 1px solid #555;
          color: #292638;
          letter-spacing: .08em;
        }

        .resume-preview.template-minimal {
          border: 1px solid #e7e4ef;
          border-radius: 4px;
          box-shadow: none;
        }

        .resume-preview.template-minimal h2 {
          font-weight: 600;
          letter-spacing: .02em;
        }

        .resume-preview.template-minimal .resume-section h3 {
          color: #6b6682;
          border-bottom: none;
          letter-spacing: .12em;
        }

        .resume-preview .resume-section {
          margin-top: 20px !important;
        }

        .resume-preview .resume-section h3 {
          font-size: 12px !important;
          padding-bottom: 6px !important;
          border-bottom: 1px solid #e9e3f4 !important;
          color: #6742c4 !important;
        }

        .resume-preview.template-classic .resume-section h3 {
          color: #28243a !important;
          border-bottom: 1px solid #555 !important;
        }

        .resume-preview.template-minimal .resume-section h3 {
          color: #77718a !important;
          border-bottom: none !important;
        }

        .voice-status {
          margin-top: 12px;
          border-radius: 12px;
          padding: 12px 14px;
          background: #f2effb;
          color: #45356f;
          border: 1px solid #ded5f4;
          font-size: 13px;
          line-height: 1.5;
        }

        .voice-status.listening {
          background: #fff3f0;
          border-color: #ffd4ca;
          color: #9a3826;
        }

        .sample-answer {
          margin-top: 14px;
          padding: 16px;
          border: 1px solid #dcd3f2;
          border-radius: 12px;
          background: #f8f6ff;
          line-height: 1.7;
          color: #302747;
          white-space: pre-wrap;
        }

        @media print {
          body * {
            visibility: hidden !important;
          }

          #resume-print-area,
          #resume-print-area * {
            visibility: visible !important;
          }

          #resume-print-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            margin: 0;
            box-shadow: none;
            border: 0;
          }
        }
      `}</style>

      <header className="topbar no-print">
        <div className="nav">
          <div className="brand">
            <div className="brand-icon">U</div>
            <div>
              <div className="brand-name">UDAAN AI</div>
              <div className="brand-tag">
                YOUR VOICE. YOUR CAREER. YOUR UDAAN.
              </div>
            </div>
          </div>

          <nav className="navlinks">
            {[
              ["home", "⌕ Find Jobs"],
              ["saved", `♡ Saved Jobs (${saved.length})`],
              ["resume", "▤ Resume Builder"],
              ["interview", "✦ Interview Prep"],
            ].map(([id, label]) => (
              <button
                key={id}
                className={`nav-btn ${page === id ? "active" : ""}`}
                onClick={() => setPage(id)}
              >
                {label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="container">
        {page === "home" && (
          <>
            <section className="hero">
              <div>
                <div className="eyebrow">
                  YOUR VOICE. YOUR CAREER. YOUR UDAAN.
                </div>

                <h1>Your future starts with one Udaan.</h1>

                <div className="hero-kicker">
                  A smarter start for every fresher
                </div>

                <p>
                  Explore career opportunities, build your resume and get
                  interview-ready — all in one place, in the language you feel
                  comfortable with.
                </p>

                <button
                  className="secondary"
                  onClick={() =>
                    document
                      .getElementById("job-search")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  Explore opportunities&nbsp; →
                </button>
              </div>

              <div className="hero-art">✦</div>
            </section>

            <section className="stats">
              <div className="stat">
                <strong>{jobs.length}</strong>
                <span>Sample job listings</span>
              </div>

              <div className="stat">
                <strong>{saved.length}</strong>
                <span>Jobs you saved</span>
              </div>

              <div className="stat">
                <strong>{questions.length}</strong>
                <span>Interview questions</span>
              </div>
            </section>

            <section id="job-search">
              <div className="section-head">
                <h2>Find your opportunity</h2>
                <p>
                  Search by job title, skill, company or location — or use your
                  voice.
                </p>
              </div>

              <div className="notice">
                Prototype preview: these are sample listings for demonstration,
                not verified live vacancies. Always check official company
                career pages before applying.
              </div>

              <div className="search-panel">
                <div className="search-row">
                  <input
                    className="search-input"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Try Java Developer, Testing, QA..."
                    aria-label="Search jobs"
                  />

                  <select
                    className="select"
                    value={locationFilter}
                    onChange={(e) => setLocationFilter(e.target.value)}
                  >
                    <option>All</option>
                    <option>Pune</option>
                    <option>Remote</option>
                    <option>India</option>
                  </select>

                  <select
                    className="select"
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    aria-label="Voice search language"
                  >
                    <option value="en-IN">English (India)</option>
                    <option value="mr-IN">मराठी</option>
                  </select>

                  <button
                    className="primary"
                    onClick={startVoiceSearch}
                    aria-pressed={isListening}
                  >
                    {isListening
                      ? "■ Stop Listening"
                      : "🎙 Start Voice Search"}
                  </button>
                </div>

                <div
                  className="muted"
                  style={{ marginTop: 8, fontSize: 12 }}
                >
                  Voice search is available in English and Marathi. Recognition
                  depends on browser and microphone support.
                </div>

                {voiceMessage && (
                  <div
                    className={`voice-status ${
                      isListening ? "listening" : ""
                    }`}
                    role="status"
                    aria-live="polite"
                  >
                    {isListening
                      ? "🎙 Microphone is ON — listening now. Speak clearly..."
                      : voiceMessage}
                  </div>
                )}
              </div>

              <div className="section-head" style={{ marginTop: 28 }}>
                <h2>Recommended sample roles</h2>
                <p>{filteredJobs.length} matching sample role(s)</p>
              </div>

              {filteredJobs.length ? (
                <div className="job-grid">
                  {filteredJobs.map((job) => (
                    <JobCard key={job.id} job={job} />
                  ))}
                </div>
              ) : (
                <div className="panel empty">
                  <div style={{ fontSize: 34 }}>⌕</div>
                  <strong>No matching sample jobs</strong>
                  Try Java, Developer, Testing, QA, Pune or Remote.

                  <div style={{ marginTop: 15 }}>
                    <button
                      className="text-button"
                      onClick={() => {
                        setSearch("");
                        setLocationFilter("All");
                      }}
                    >
                      Clear filters
                    </button>
                  </div>
                </div>
              )}
            </section>
          </>
        )}

        {page === "saved" && (
          <>
            <div className="section-head">
              <h2>Your saved jobs</h2>
              <p>Keep track of the sample roles you are interested in.</p>
            </div>

            <div className="notice">
              Saved jobs are stored in this browser. These listings are
              demonstration data, not verified vacancies.
            </div>

            {savedJobs.length ? (
              <div className="job-grid">
                {savedJobs.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            ) : (
              <div className="panel empty">
                <div style={{ fontSize: 34 }}>♡</div>
                <strong>No saved jobs yet</strong>
                Visit Find Jobs and select “Save Job” on a role you like.

                <div style={{ marginTop: 15 }}>
                  <button
                    className="primary"
                    onClick={() => setPage("home")}
                  >
                    Explore jobs
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        {page === "resume" && (
          <>
            <div className="section-head">
              <h2>Build your professional resume</h2>
              <p>
                Add your details and preview your resume as you type.
              </p>
            </div>

            <div className="notice">
              Your resume information is saved in this browser. Check every
              detail before exporting.
            </div>

            <div className="resume-layout">
              <section className="panel no-print">
                <h3 style={{ marginTop: 0 }}>Your details</h3>

                <div className="form-grid">
                  {[
                    ["name", "Full name", "Your full name"],
                    ["email", "Email", "name@email.com"],
                    ["phone", "Phone", "Your phone number"],
                    ["location", "Location", "City, State"],
                    ["linkedin", "LinkedIn URL", "https://linkedin.com/in/..."],
                    ["github", "GitHub URL", "https://github.com/..."],
                  ].map(([name, label, placeholder]) => (
                    <div className="form-field" key={name}>
                      <label htmlFor={name}>{label}</label>
                      <input
                        id={name}
                        className="field"
                        name={name}
                        value={resume[name]}
                        onChange={updateResume}
                        placeholder={placeholder}
                      />
                    </div>
                  ))}

                  {[
                    ["headline", "Professional headline"],
                    ["summary", "Professional summary"],
                    ["education", "Education"],
                    ["skills", "Technical skills"],
                    ["projects", "Projects"],
                    ["certifications", "Certifications / Training"],
                    ["experience", "Internship / Experience (if applicable)"],
                  ].map(([name, label]) => (
                    <div className="form-field full" key={name}>
                      <label htmlFor={name}>{label}</label>
                      <textarea
                        id={name}
                        className="text-area"
                        name={name}
                        value={resume[name]}
                        onChange={updateResume}
                        rows={
                          name === "summary" ||
                          name === "projects" ||
                          name === "education"
                            ? 4
                            : 2
                        }
                        placeholder={
                          name === "summary"
                            ? "Click Generate Professional Summary or write your own summary..."
                            : "Add your details..."
                        }
                      />
                    </div>
                  ))}
                </div>

                <div className="summary-tools">
                  <button
                    className="secondary"
                    type="button"
                    onClick={generateSummary}
                  >
                    ✨ Generate Professional Summary
                  </button>

                  <span className="muted">
                    Creates an editable draft from your education, skills,
                    training and projects. You can change it anytime.
                  </span>
                </div>

                <div className="template-picker">
                  <strong>Choose resume template</strong>

                  <div className="template-options">
                    {[
                      ["modern", "Modern"],
                      ["classic", "Classic"],
                      ["minimal", "Minimal"],
                    ].map(([value, label]) => (
                      <button
                        key={value}
                        type="button"
                        className={`tab ${
                          resumeTemplate === value ? "active" : ""
                        }`}
                        aria-pressed={resumeTemplate === value}
                        onClick={() => setResumeTemplate(value)}
                        style={{
                          background:
                            resumeTemplate === value
                              ? "#6d4bd1"
                              : "#ffffff",
                          color:
                            resumeTemplate === value
                              ? "#ffffff"
                              : "#39334f",
                          border:
                            resumeTemplate === value
                              ? "2px solid #6d4bd1"
                              : "1px solid #d9d3e8",
                          fontWeight: 700,
                          padding: "10px 16px",
                          borderRadius: 10,
                          cursor: "pointer",
                        }}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    gap: 10,
                    flexWrap: "wrap",
                    marginTop: 18,
                  }}
                >
                  <button className="primary" onClick={printResume}>
                    Download / Save as PDF
                  </button>

                  <button
                    className="secondary"
                    onClick={() => setResume(defaultResume)}
                  >
                    Reset details
                  </button>
                </div>

                <p className="muted" style={{ lineHeight: 1.6 }}>
                  Select “Save as PDF” in the browser print window to save your
                  resume.
                </p>
              </section>

              <section
                id="resume-print-area"
                className={`resume-preview template-${resumeTemplate}`}
                style={{
                  background: "#ffffff",
                  color: "#252238",
                  padding: "30px",
                  borderRadius:
                    resumeTemplate === "classic"
                      ? "2px"
                      : resumeTemplate === "minimal"
                        ? "4px"
                        : "14px",
                  border:
                    resumeTemplate === "minimal"
                      ? "1px solid #e5e1ed"
                      : resumeTemplate === "classic"
                        ? "3px double #373047"
                        : "1px solid #e6e0f2",
                  borderTop:
                    resumeTemplate === "modern"
                      ? "7px solid #7654d6"
                      : undefined,
                  boxShadow:
                    resumeTemplate === "modern"
                      ? "0 12px 32px rgba(55,35,100,.12)"
                      : "none",
                  fontFamily:
                    resumeTemplate === "classic"
                      ? "Georgia, serif"
                      : "Arial, sans-serif",
                  minHeight: "650px",
                }}
              >
                <h2
                  style={{
                    color:
                      resumeTemplate === "modern"
                        ? "#6742c4"
                        : "#252238",
                    textAlign:
                      resumeTemplate === "classic" ? "center" : "left",
                    fontFamily:
                      resumeTemplate === "classic"
                        ? "Georgia, serif"
                        : "inherit",
                    fontSize:
                      resumeTemplate === "minimal" ? "25px" : "30px",
                    borderBottom:
                      resumeTemplate === "minimal"
                        ? "1px solid #ece9f2"
                        : "none",
                    paddingBottom:
                      resumeTemplate === "minimal" ? "12px" : "0",
                  }}
                >
                  {resume.name || "Your Name"}
                </h2>

                <div
                  className="resume-headline"
                  style={{
                    color:
                      resumeTemplate === "modern"
                        ? "#7654d6"
                        : "#555064",
                    textAlign:
                      resumeTemplate === "classic" ? "center" : "left",
                    fontWeight: 700,
                  }}
                >
                  {resume.headline}
                </div>

                <div
                  className="resume-contact"
                  style={{
                    textAlign:
                      resumeTemplate === "classic" ? "center" : "left",
                    borderBottom:
                      resumeTemplate === "modern"
                        ? "1px solid #e9e3f4"
                        : "none",
                    paddingBottom: 14,
                    marginBottom: 18,
                  }}
                >
                  {[resume.email, resume.phone, resume.location]
                    .filter(Boolean)
                    .join("  |  ")}
                  <br />
                  {resume.linkedin && (
                    <>
                      LinkedIn: {resume.linkedin}
                      <br />
                    </>
                  )}
                  {resume.github && <>GitHub: {resume.github}</>}
                </div>

                <div className="resume-section">
                  <h3>PROFESSIONAL SUMMARY</h3>
                  <p>
                    {resume.summary || "Add your professional summary."}
                  </p>
                </div>

                <div className="resume-section">
                  <h3>EDUCATION</h3>
                  <p>{resume.education || "Add your education details."}</p>
                </div>

                <div className="resume-section">
                  <h3>TECHNICAL SKILLS</h3>
                  <p>{resume.skills || "Add your technical skills."}</p>
                </div>

                <div className="resume-section">
                  <h3>PROJECTS</h3>
                  <p>{resume.projects || "Add your project details."}</p>
                </div>

                <div className="resume-section">
                  <h3>CERTIFICATIONS & TRAINING</h3>
                  <p>
                    {resume.certifications || "Add your certifications."}
                  </p>
                </div>

                {resume.experience?.trim() && (
                  <div className="resume-section">
                    <h3>INTERNSHIP / EXPERIENCE</h3>
                    <p>{resume.experience}</p>
                  </div>
                )}
              </section>
            </div>
          </>
        )}

        {page === "interview" && (
          <>
            <div className="section-head">
              <h2>Interview practice</h2>
              <p>
                Practice common fresher interview questions across HR, Java,
                Manual Testing and SQL.
              </p>
            </div>

            <div className="notice">
              Practice mode: use the hint, check the sample answer and write
              your own answer. Your responses are saved in this browser.
            </div>

            <div className="question-tabs">
              {["All", "HR", "Java", "Manual Testing", "SQL"].map((item) => (
                <button
                  key={item}
                  className={`tab ${category === item ? "active" : ""}`}
                  onClick={() => changeCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <section className="question-panel">
              <div className="progress-row">
                <span>{currentQuestion.category.toUpperCase()} ROUND</span>
                <span>
                  Question {questionIndex + 1} of {visibleQuestions.length}
                </span>
              </div>

              <div className="progress">
                <span
                  style={{
                    width: `${
                      ((questionIndex + 1) / visibleQuestions.length) * 100
                    }%`,
                  }}
                />
              </div>

              <h2>{currentQuestion.q}</h2>

              <div className="hint">
                <strong>💡 Hint</strong>
                <div style={{ marginTop: 5 }}>
                  {currentQuestion.hint}
                </div>
              </div>

              <div style={{ marginTop: 16 }}>
                <button
                  type="button"
                  className="secondary"
                  onClick={() =>
                    setShowSampleAnswer((value) => !value)
                  }
                >
                  {showSampleAnswer
                    ? "Hide Sample Answer"
                    : "Show Sample Answer"}
                </button>

                {showSampleAnswer && (
                  <div
                    className="sample-answer"
                    role="region"
                    aria-label="Sample interview answer"
                  >
                    <strong>Sample Answer (English)</strong>

                    <div style={{ marginTop: 8 }}>
                      {sampleAnswers[currentQuestion.q] ||
                        "Try to answer in your own words. Start with a short definition, explain the main point and give a simple example."}
                    </div>

                    <div
                      className="muted"
                      style={{ marginTop: 10, fontSize: 12 }}
                    >
                      Use this as a reference. Understand the idea and answer
                      naturally in your own words.
                    </div>
                  </div>
                )}
              </div>

              <div style={{ marginTop: 20 }}>
                <label
                  htmlFor="answer"
                  style={{
                    display: "block",
                    fontWeight: 800,
                    fontSize: 13,
                    marginBottom: 8,
                  }}
                >
                  Your answer
                </label>

                <textarea
                  id="answer"
                  className="text-area"
                  rows={5}
                  placeholder="Write your answer here..."
                  value={answers[currentQuestion.q] || ""}
                  onChange={(e) =>
                    setAnswers((previous) => ({
                      ...previous,
                      [currentQuestion.q]: e.target.value,
                    }))
                  }
                />
              </div>

              <div className="question-actions">
                <button
                  className="secondary"
                  disabled={questionIndex === 0}
                  onClick={() => {
                    setQuestionIndex((i) => Math.max(0, i - 1));
                    setShowSampleAnswer(false);
                  }}
                >
                  ← Previous
                </button>

                <button
                  className="primary"
                  disabled={
                    questionIndex === visibleQuestions.length - 1
                  }
                  onClick={() => {
                    setQuestionIndex((i) =>
                      Math.min(visibleQuestions.length - 1, i + 1)
                    );
                    setShowSampleAnswer(false);
                  }}
                >
                  Next question →
                </button>
              </div>
            </section>
          </>
        )}
      </main>

      <footer className="footer">
        UDAAN AI · Your Voice. Your Career. Your Udaan.
      </footer>
    </div>
  );
}
