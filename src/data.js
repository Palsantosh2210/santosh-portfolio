import { skills } from "../shared/skills.js";
// ====== EDIT THIS FILE ONLY. Everything on the site comes from here. ======
export const profile = {
  name: "Santosh Pal",
  role: "Java Full Stack Developer",
  location: "Mumbai, India",
  email: "palsantosh2210@gmail.com",
  phone: "+91 7304284215",
  whatsapp: "917304284215",
  // TODO: replace these with your real profile links
  linkedin: "https://www.linkedin.com/in/santosh-pal-62300b222",
  github: "https://github.com/Palsantosh2210",
  leetcode: "https://leetcode.com/YOUR-LEETCODE-ID",
  resume: "./Santosh_Pal_Resume.pdf",
  photo: "./santosh.jpg",
};

export const modes = {
  hire: {
    label: "Hiring a developer",
    headline: "I build secure fintech APIs and the apps around them.",
    sub: "Software Developer at Yalamanchili Payments & Cards. I design Spring Boot APIs for KYC, video KYC, card status, e-sign and UPI refunds, and I can build the React or Android front end too. So far I have built 90+ APIs, including prepaid and gift card products that are live in production.",
    cta: "Download resume",
    ctaHref: "resume",
  },
  freelance: {
    label: "Need a freelancer",
    headline: "Your website or app, built end to end by one developer.",
    sub: "React websites, Android apps and Spring Boot backends for small businesses. I have built a React web app and an Android app for a printing company, now in final testing. Details will be public after launch.",
    cta: "Discuss my project",
    ctaHref: "#contact",
  },
};

export const stats = [
  ["90+ APIs", "Built at Yalamanchili Payments and Cards"],
  ["Rs 15 lakh", "Funding won for Krushivottam"],
  ["2", "First-prize project wins"],
  ["8.5 CGPA", "B.E. Computer Science"],
];

export const services = [
  { t: "Business websites in React", d: "Fast, mobile-friendly sites and web apps with order forms, admin pages and a clean design that fits your brand." },
  { t: "Android apps", d: "Native Android apps built in Android Studio with Firebase, payments (Razorpay) and notifications." },
  { t: "Backend and APIs", d: "Secure REST and SOAP APIs with Spring Boot, Hibernate, Oracle or PostgreSQL, built to the same standards I use in fintech work." },
  { t: "Fixes and add-ons", d: "Bugs, new features, API integrations and performance fixes on an existing website or app." },
];

export const freelanceWork = {
  client: "Kamana Creation",
  type: "Printing company",
  // TODO: add the real details. Ask the client for permission and a one-line testimonial.
  status: "Final testing. Details shared after launch, as agreed with the client",
  summary: "A React website and an Android app built in Android Studio for a printing company, so customers can see services and place requests online and on mobile.",
  built: ["React web application", "Android application (Android Studio)"],
  link: "", // add live URL or Play Store link when you have one
  quote: "", // add client testimonial here
};

export const bankingWork = [
  { n: "External Connect Services", bank: "ICICI Bank", d: "Spring Boot gateway with 90+ REST and SOAP APIs connecting card and onboarding apps to CKYC, video KYC, Aadhaar OTP, NSDL PAN validation, e-sign, document management, fraud checks, sanctions screening and UPI refunds. Each integration sits in its own REST client class, with RSA/AES hybrid encryption, PGP, JWT and masked logging.", s: ["Spring Boot", "REST", "SOAP", "RSA/AES", "JWT"] },
  { n: "External Scheduler", bank: "ICICI Bank", d: "Spring scheduler service running 15 cron-driven jobs that pick up pending records from Oracle, push them to the right downstream system and record the outcome. Each job has its own configurable cron expression.", s: ["Spring Scheduler", "Oracle", "Cron"] },
  { n: "SMS & Email Notification Scheduler", bank: "ICICI Bank", d: "Reads pending requests from the database, calls the SMS alert API, tracks in-progress, success and failure states, and sends templated emails with capped retries.", s: ["Spring Boot", "SMS API", "Email", "Oracle"] },
  { n: "Dispute Management", bank: "City Union Bank & ICICI Bank", d: "UPI dispute management service for two banks on one codebase: check-transaction, complaint raise and complaint response flows with RSA-signed XML. Includes a thread-pool timer that times out unanswered transactions after three minutes and a 10-second scheduler for timed-out or bad requests.", s: ["Spring Boot", "UPI", "XML Signing", "Multithreading"] },
  { n: "Inbound Card Status API", bank: "Bank of Maharashtra", d: "Decrypts the stored card number and re-encrypts the response with the bank's own payload encryption, with keystore-based crypto utilities for the inbound card lookup flow.", s: ["Spring Boot", "RSA/AES", "Keystore"] },
  { n: "Fraud Risk Management Integration", bank: "Indian Bank", d: "Converts numbered-field, fixed-segment transaction messages from the bank's fraud engine into structured JSON, with JWT authentication on the outbound calls.", s: ["Spring Boot", "JWT", "JSON Mapping"] },
  { n: "API Simulator", bank: "Internal tool (all clients)", d: "Postman-style internal testing tool that forwards REST and SOAP requests to external services and returns the live response, so integrations across all four banking clients can be tested without extra tooling.", s: ["Spring Boot", "REST", "SOAP", "Servlet"] },
];

export const projects = [
  { n: "Krushivottam", tag: "Winner", d: "Farm management and e-commerce platform for farmers, traders and customers. Won Rs 15 lakh funding from the NETRARIT Foundation (Maharashtra State Innovation Department) and 1st prize in an intercollege project competition.", s: ["Java", "Android", "Python", "Flask", "Firebase"], l: "https://github.com/Palsantosh2210/Krushivottam" },
  { n: "Nisarchana", tag: "Android", d: "Infrastructure project app that predicts project dimensions, shows a 2D model and connects customers with engineers. Razorpay payments included.", s: ["Java", "Android", "ML", "Python", "Flask", "Firebase", "Razorpay"], l: "https://github.com/Palsantosh2210/Nisarchana" },
  { n: "System of Suraksha", tag: "1st prize", d: "Women's safety Android app that sends an SMS with the user's current location in an emergency. Won 1st prize in an intercollege project competition.", s: ["Java", "Android", "Firebase"], l: "https://github.com/Palsantosh2210/Simple-SOS-system-of-suraksha-APP" },
  { n: "Expense Tracker", tag: "Full stack", d: "Web app with signup, login and session handling, and full CRUD on each user's expenses.", s: ["Servlet", "Hibernate JPA", "HTML", "CSS", "PostgreSQL"], l: "https://github.com/Palsantosh2210/Expense-Tracker-" },
  { n: "Banking System", tag: "Backend", d: "Banking application covering account management, transactions and customer data handling on a PostgreSQL backend using JDBC.", s: ["JDBC", "PostgreSQL"], l: "https://github.com/Palsantosh2210/bankingapp" },
  { n: "Job Tracker", tag: "Frontend", d: "Track job applications with add, edit, delete, search, filters, local storage and dark mode.", s: ["JavaScript", "HTML", "CSS"], l: "https://github.com/Palsantosh2210/jobtracker" },
];

export const experience = [
  { r: "Software Developer", c: "Yalamanchili Payments and Cards, Navi Mumbai", p: "Jan 2025 to now", d: "Backend work for four banking clients (ICICI Bank, Indian Bank, City Union Bank, Bank of Maharashtra): 90+ REST/SOAP APIs, prepaid and gift card products live in production, cron schedulers, UPI dispute flows, fraud monitoring and SMS/email notification services. Hybrid RSA/AES encryption, JWT and PGP throughout, plus UAT and production support. GitLab, SonarQube, Nexus." },
  { r: "Web Developer Intern", c: "Rathang Technology", p: "Mar to Jun 2023", d: "Designed the site architecture and built the website with JavaScript, HTML, CSS and WordPress. Used Git for version control and to divide tasks across the team." },
  { r: "Data Science Intern", c: "YBI Foundation", p: "Dec 2022 to Jan 2023", d: "ML projects on healthcare and disease data in Python and TensorFlow, plus a recommendation system exposed through a Flask API." },
  { r: "Blue Team Cybersecurity Intern", c: "VCL Academy", p: "Nov to Dec 2022", d: "Threat detection, incident response and network monitoring." },
  { r: "AI and ML Engineer Intern", c: "YBI Foundation", p: "Dec 2021 to Jan 2022", d: "Healthcare ML projects in Python and TensorFlow, plus a recommendation system exposed through a Flask API." },
];

export { skills };

export const proof = [
  "B.E. in Computer Science Engineering, Viva Institute of Technology, CGPA 8.5 (2021 to 2024). E-Cell Vice Chairman",
  "Published a paper in the International Journal of Novel Research and Development (2024)",
  "3rd rank, National Conference Research Paper Publication (2024)",
  "1st rank, Imperia intercollegiate project competition (2022 and 2023)",
  "3rd rank, Techspark 4.0, Viva Institute of Technology (2023)",
  "5th rank, Smart India Hackathon internal round (2023)",
  "Participant, Avishkar competition, Mumbai University (2023)",
  "Java Full Stack certification, JSpiders (2025); Machine Learning, Simplilearn (2024)",
  "Programming in Java (2022); Cyber Security, VCL Academy (2022)",
];
