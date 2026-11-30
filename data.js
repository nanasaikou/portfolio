/*
 * ============================================================
 *  EDIT THIS FILE TO UPDATE YOUR PORTFOLIO
 *  Everything on the site is generated from the data below.
 *  Project pictures: put them in the images/ folder and list them
 *  in that project's `images: [...]` array (first one is the cover).
 * ============================================================
 */
const PORTFOLIO = {
  name: "Nur Hanan Sihombing",
  role: "Applied AI Student @ Temasek Polytechnic",
  tagline:
    "Year 2 Applied Artificial Intelligence student passionate about AI, robotics and hands-on tech: building machine learning models, web apps, mobile apps and cloud solutions.",
  location: "Singapore",
  resumeUrl: "Nur_Hanan_Sihombing_Resume.pdf",

  about: [
    "Hi! I'm Nur Hanan Sihombing, a Year 2 Applied Artificial Intelligence student at Temasek Polytechnic with a strong interest in AI, robotics, and hands-on technology development.",
    "Through my academic projects I've applied programming, machine learning, web development, databases, cloud computing and automation, and I love exploring how software and intelligent systems can be used to build practical, creative solutions.",
    "I'm a proactive learner with strong problem-solving, critical-thinking and teamwork skills, and I'm eager to contribute to real-world technology projects during an internship.",
  ],
  facts: [
    { label: "Studying", value: "Applied AI (Year 2)" },
    { label: "School", value: "Temasek Polytechnic" },
    { label: "Languages", value: "English, Malay, Indonesian, Japanese" },
  ],

  skills: [
    { group: "Programming Languages", items: ["Python", "Dart", "JavaScript", "HTML", "CSS"] },
    { group: "AI & Machine Learning", items: ["Machine Learning", "Classification", "Clustering", "Feature Engineering", "Model Evaluation"] },
    { group: "Data Analytics", items: ["Pandas", "KNIME", "Power BI", "Data Preprocessing", "Data Visualisation"] },
    { group: "Web & Database", items: ["Express.js", "SQL", "MySQL", "REST APIs", "CRUD Operations"] },
    { group: "Mobile Development", items: ["Flutter", "Dart"] },
    { group: "Cloud Computing", items: ["AWS Lambda", "Amazon S3", "Amazon Rekognition"] },
    { group: "Automation", items: ["UiPath Studio", "Robotic Process Automation (RPA)"] },
    { group: "UI/UX Design", items: ["Interface Design", "Layout Design", "User Flows"] },
    { group: "Generic Skills", items: ["Problem-Solving & Critical Thinking", "Teamwork & Collaboration", "Communication", "Leadership & Task Coordination", "Time Management", "Adaptability", "Attention to Detail"] },
  ],

  projects: [
    {
      title: "Airline Passenger Satisfaction Predictor",
      description:
        "Interactive Streamlit website that predicts airline passenger satisfaction and displays prediction probabilities. Preprocessed passenger data, engineered features and compared three classification models, selecting a tuned Random Forest (96.2% accuracy, 0.956 F1 on unseen passengers). Analysed service ratings and flight delays to find what drives satisfaction.",
      tags: ["Python", "scikit-learn", "Streamlit", "Machine Learning", "2026"],
      repo: "https://github.com/nanasaikou/airline-passenger-satisfaction-prediction-app",
      live: "",
      images: ["images/airline-1.jpg", "images/airline-2.jpg"],
    },
    {
      title: "Pet Adoption Web Application",
      description:
        "Pet adoption website with animal listings and full CRUD functionality. Designed relational database tables, implemented API endpoints to retrieve animal details and images, and built role-based redirection for administrators and regular users.",
      tags: ["JavaScript", "Express.js", "MySQL", "Web Development", "2026"],
      repo: "",
      live: "",
      images: ["images/pet-adoption.jpg"],
    },
    {
      title: "NutriSnap: AWS Food Recognition Web App",
      description:
        "Cloud-based meal tracker: upload a photo of your food and AWS Rekognition Custom Labels identifies it, then shows calories, protein, carbs, sugar, fat and sodium. Tracks daily intake against goals and keeps an editable meal history, using serverless processing, S3 image storage and database integration.",
      tags: ["AWS Rekognition", "AWS Lambda", "Amazon S3", "MySQL", "DynamoDB", "2026"],
      repo: "",
      live: "",
      images: ["images/nutrisnap-history.jpg"],
    },
    {
      title: "SkillUp E-commerce Mobile App",
      description:
        "Developed mobile application screens for an e-commerce skills app in Flutter, using reusable UI components and navigation to organise the shopping experience.",
      tags: ["Flutter", "Dart", "Mobile Development", "2026"],
      repo: "",
      live: "",
      images: ["images/skillup-home.jpg", "images/skillup-chat-orders.jpg", "images/skillup-auth.jpg"],
    },
    {
      title: "Collaborative Anime List",
      description:
        "A collaborative web app where friends can build and share an anime watch list together.",
      tags: ["JavaScript", "HTML", "CSS"],
      repo: "https://github.com/nanasaikou/anime-website",
      live: "https://soralist.onrender.com/",
      images: ["images/soralist.jpg"],
    },
  ],

  experience: [
    {
      title: "Part-Time Service Crew",
      org: "Dabba Street @ White Sands",
      period: "Mar 2026 – Present",
      points: [
        "Support daily food and beverage operations by assisting customers and handling service tasks",
        "Work collaboratively with team members to maintain efficient service and a positive customer experience",
        "Adapt to changing priorities and manage responsibilities in a fast-paced environment",
        "Assist with morning preparation and closing procedures to ensure smooth daily operations",
      ],
    },
    {
      title: "Private Tutor",
      org: "Self-employed",
      period: "Feb 2025 – May 2025",
      points: [
        "Provided one-to-one tutoring to a primary school student in English, Mathematics and Science",
        "Adapted explanations and teaching methods to suit the student's learning needs",
        "Developed communication, patience and problem-solving skills through individualised learning support",
      ],
    },
    {
      title: "Part-Time Bakery Assistant",
      org: "Lavender Bakery @ Jewel",
      period: "Nov 2024 – Feb 2025",
      points: [
        "Assisted with daily bakery operations, including food preparation, product handling, and cleanliness for opening and closing",
        "Followed instructions and workplace procedures to complete tasks efficiently",
        "Worked with team members to support daily operations in a fast-paced environment",
      ],
    },
  ],

  education: [
    {
      title: "Diploma in Applied Artificial Intelligence",
      org: "Temasek Polytechnic",
      period: "Apr 2025 – May 2028",
      points: [
        "Relevant modules: Python programming, machine learning, deep learning and object recognition, natural language processing, data analysis, web development, databases, cloud computing, and robotic process automation (RPA)",
        "CCA: Japanese Cultural Group (Cuisine Subcomm Member)",
      ],
    },
    {
      title: "GCE O-Levels",
      org: "Pasir Ris Crest Secondary School",
      period: "2020 – 2024",
      points: [
        "Achieved distinction in Design and Technology",
        "Senior Patrol Leader, Girl Guides",
      ],
    },
  ],

  activities: [
    {
      title: "Japanese Cultural Group",
      role: "CCA Cuisine Subcomm Member · Temasek Polytechnic",
      period: "2025",
      description: "",
      points: [
        "Japanese Association Annual Summer Festival (Aug 2025): volunteered in event operations, setting up game stalls, assisting with game activities, distributing prizes and managing crowd flow",
        "Cooking Lesson Facilitator: helped conduct and lead cooking lessons for CCA members, guiding participants and encouraging active participation",
      ],
    },
    {
      title: "Muslim Converts' Association of Singapore (MCAS)",
      role: "Volunteer · Japanese Converts Singapore | Sakura",
      period: "2025 – 2026",
      description: "",
      points: [
        "Iftar Event Volunteer: set up dining areas and distributed food to attendees during the Ramadan Iftar event",
        "Racial Harmony Day Facilitator (2025 & 2026): represented the Japanese converts community, engaging participants and promoting cultural awareness, understanding and racial harmony",
      ],
    },
    {
      title: "Girl Guides",
      role: "Senior Patrol Leader · Pasir Ris Crest Secondary",
      period: "2020 – 2024",
      description: "Led and coordinated my patrol as Senior Patrol Leader, building leadership, teamwork and task-coordination skills.",
    },
    {
      title: "Languages",
      role: "Multilingual",
      period: "Ongoing",
      description: "Speak English, Malay, Indonesian and Japanese (fluent in speaking; limited reading and writing in Japanese).",
    },
  ],

  contact: {
    intro: "I'm currently looking for internship opportunities in AI and technology. Have an opportunity, a project idea, or just want to say hi? My inbox is always open.",
    email: "hanannur554@gmail.com",
    github: "https://github.com/nanasaikou",
    linkedin: "https://www.linkedin.com/in/nur-hanan-sihombing-aa8aaa2a8/",
  },
};
