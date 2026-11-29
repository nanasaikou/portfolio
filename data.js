/*
 * ============================================================
 *  EDIT THIS FILE TO UPDATE YOUR PORTFOLIO
 *  Everything on the site is generated from the data below.
 *  Anything in [square brackets] is a placeholder — replace it.
 * ============================================================
 */
const PORTFOLIO = {
  name: "nanasaikou",                 // [Replace with your real name]
  role: "Student Developer · Machine Learning & Web",
  tagline:
    "I build data-driven apps and websites — from machine learning models that predict real outcomes to collaborative web experiences.",
  location: "[Your City, Country]",
  resumeUrl: "",                      // optional: link to a PDF resume

  about: [
    "Hi! I'm a student developer who enjoys turning data and ideas into working products. I'm especially interested in machine learning, data analysis and building clean, usable web applications.",
    "[Add a few sentences about yourself — your school/course, what you're studying, what you're passionate about, and what kind of opportunities you're looking for.]",
  ],
  facts: [
    { label: "Focus", value: "ML & Web Dev" },
    { label: "Studying", value: "[Your Course]" },
    { label: "Based in", value: "[Your City]" },
  ],

  skills: [
    { group: "Languages", items: ["Python", "JavaScript", "HTML", "CSS", "SQL"] },
    { group: "Machine Learning & Data", items: ["scikit-learn", "pandas", "NumPy", "Random Forest", "Model Tuning", "Data Visualisation"] },
    { group: "Web & Tools", items: ["Streamlit", "Git & GitHub", "Vercel", "VS Code", "Jupyter"] },
    { group: "Soft Skills", items: ["Teamwork", "Problem Solving", "Communication", "Presenting"] },
  ],

  projects: [
    {
      title: "Airline Passenger Satisfaction Predictor",
      description:
        "A Streamlit web app that predicts whether an airline passenger will be satisfied with their flight, so customer-experience teams can step in before they churn. Tuned Random Forest trained on ~104k surveys — 96.2% accuracy and 0.956 F1 on 26k unseen passengers.",
      tags: ["Python", "scikit-learn", "Streamlit", "Machine Learning"],
      repo: "https://github.com/nanasaikou/airline-passenger-satisfaction-prediction-app",
      live: "",
    },
    {
      title: "Collaborative Anime List",
      description:
        "A collaborative web app where friends can build and share an anime watch list together.",
      tags: ["JavaScript", "HTML", "CSS"],
      repo: "https://github.com/nanasaikou/anime-website",
      live: "",
    },
    {
      title: "MLDP Term 2 Project",
      description:
        "Team machine learning project for the Machine Learning for Developers module (Term 2, Apr 2026). [Describe what the project does and your role.]",
      tags: ["Machine Learning", "Python", "Teamwork"],
      repo: "https://github.com/nanasaikou/MLDP-C25U01-Apr2026",
      live: "",
    },
    {
      title: "Hello World",
      description: "My first deployed website — where my web development journey started.",
      tags: ["HTML", "Vercel"],
      repo: "https://github.com/nanasaikou/hello-world",
      live: "https://hello-world-nine-hazel.vercel.app",
    },
  ],

  experience: [
    {
      title: "[Job / Internship Title]",
      org: "[Company or Organisation]",
      period: "[Mon YYYY – Present]",
      points: [
        "[What you did — start with an action verb]",
        "[A result or achievement, with numbers if possible]",
      ],
    },
    {
      title: "[Course Name]",
      org: "[School / Institution]",
      period: "[YYYY – YYYY]",
      points: [
        "[Relevant modules, e.g. Machine Learning for Developers]",
        "[GPA, awards or honours]",
      ],
    },
  ],

  activities: [
    { title: "[Club / CCA Name]", role: "[Member / President]", period: "[YYYY – YYYY]", description: "[What you did and what you learned.]" },
    { title: "[Hackathon / Competition]", role: "[Participant / Winner]", period: "[YYYY]", description: "[Briefly describe the event and your contribution.]" },
    { title: "[Volunteering]", role: "[Volunteer]", period: "[YYYY]", description: "[The cause and your impact.]" },
  ],

  contact: {
    intro: "Have an opportunity, a project idea, or just want to say hi? My inbox is always open.",
    email: "",                          // [your email, e.g. you@example.com]
    github: "https://github.com/nanasaikou",
    linkedin: "",                       // [your LinkedIn URL]
  },
};
