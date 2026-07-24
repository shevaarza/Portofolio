export const profile = {
  name: "Sheva Arzadina Hizbullah Kurniawan",
  shortName: "Sheva Arzadina",
  tagline: "Aspiring Data Scientist & AI Engineer",
  intro:
    "Informatics Engineering student at Politeknik Negeri Malang, turning raw data into clear decisions and building intelligent systems that learn from it.",
  email: "shevaarza@gmail.com",
  phone: "085607324955",
  github: "https://github.com/shevaarza",
  linkedin:
    "https://www.linkedin.com/in/sheva-arzadina-hizbullah-kurniawan-3431a1395/",
  location: "Malang, East Java, Indonesia",
};

export const about = {
  paragraphs: [
    "I'm drawn to the moment a dataset stops being a spreadsheet and starts being a story — the pattern that explains why users churn, the signal buried under noise, the model that finally generalizes. That moment is what pulled me toward Data Science, Machine Learning, and AI Engineering, and it's what keeps me building.",
    "As an Informatics Engineering student at Politeknik Negeri Malang, I split my time between coursework, independent projects, and community leadership — always trying to close the gap between 'the model works in a notebook' and 'the model works in production'.",
  ],
  goals: [
    "Build production-ready ML systems, not just notebooks",
    "Deepen expertise in deep learning and applied statistics",
    "Contribute to research and open-source AI tooling",
    "Work at the intersection of data infrastructure and product impact",
  ],
};

export type Skill = {
  name: string;
  level: number; // 0-100
  note: string;
};

export const skills: Skill[] = [
  { name: "Data Science", level: 74, note: "EDA, statistical modeling" },
  { name: "Data Analysis", level: 67, note: "SQL, Pandas, dashboards" },
  { name: "AI Engineering", level: 78, note: "APIs, pipelines, deployment" },
  { name: "Machine Learning", level: 80, note: "Scikit-learn, XGBoost, model tuning" },
  { name: "Deep Learning", level: 60, note: "TensorFlow, PyTorch , CNN/RNN" },
];

export const toolStack = [
  "Python",
  "SQL",
  "Pandas",
  "NumPy",
  "Scikit-learn",
  "TensorFlow",
  "PyTorch",
  "Git",
  
];

export type Project = {
  title: string;
  description: string;
  stack: string[];
  github?: string;
  live?: string;
  year: string;
};

export const projects: Project[] = [
  {
    title: "Customer Churn Prediction Engine",
    description:
      "End-to-end ML pipeline that flags at-risk customers for a subscription business, from feature engineering to a deployed prediction API.",
    stack: ["Python", "Scikit-learn", "FastAPI", "Docker"],
    github: "https://github.com/shevaarza",
    year: "2025",
  },
  {
    title: "Crop Disease Classifier",
    description:
      "CNN-based image classifier that identifies plant leaf diseases from smartphone photos to support smallholder farmers with early diagnosis.",
    stack: ["TensorFlow", "Keras", "OpenCV"],
    github: "https://github.com/shevaarza",
    year: "2025",
  },
  {
    title: "Sales Analytics Dashboard",
    description:
      "Interactive dashboard turning raw transaction logs into cohort, retention, and revenue insights for a retail dataset.",
    stack: ["Power BI", "SQL", "Pandas"],
    github: "https://github.com/shevaarza",
    year: "2024",
  },
  {
    title: "Sentiment Analysis on Social Reviews",
    description:
      "NLP pipeline classifying customer sentiment from scraped reviews, benchmarking classical ML against a fine-tuned transformer model.",
    stack: ["Python", "NLTK", "PyTorch", "Transformers"],
    github: "https://github.com/shevaarza",
    year: "2024",
  },
];

export type Experience = {
  role: string;
  org: string;
  period: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    role: "AI Engineer",
    org: "Coding Camp / Bootcamp Program",
    period: "2026",
    points: [
      "Solid understanding of Machine Learning fundamentals (supervised & unsupervised learning) ",
      "Experience with Deep Learning models (CNN, RNN, or basic Neural Networks)" ,
      "Ability to build and evaluate ML models (classification, regression)"
    ],
  },
  {
    role: "Student Organization — ITDEC",
    org: "Politeknik Negeri Malang",
    period: "2026 - 2027",
    points: [
      "Led a team of student volunteers through event planning and execution for department-wide programs",
      "Coordinated logistics and communication across cross-functional student teams",
    ],
  },
  {
    role: "Course English Camp ",
    org: "Kampung English ",
    period: "2025",
    points: [
     "Improve speaking (speak fluently)",
      "Understand grammar correctly",
    ],
  },
    {
    role: "Gojek Online ",
    org: "Malang city ",
    period: "2025",
    points: [
     "managing multiple orders within a limited time)",
      "dealing with obstacles on the road/customers",
      "communicating with customers"
    ],
  },
];

export const education = [
  {
    institution: "Politeknik Negeri Malang",
    major: "Informatics Engineering",
    period: "2025 - Present",
    image: "/polinema.jpg",
    description: "Focused on AI, Data Science, and software engineering..."
  },
  {
    institution: "SMAN 2 Kota Mojokerto",
    major: "Science (IPA)",
    period: "2022 - 2025",
    image: "/sma.png",
    description: "Focused on science and analytical thinking..."
  }
];