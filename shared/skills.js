// ONE list of skills. The Skills section on the page AND the /developer/santosh-pal JSON both read this.
// Kept in sync with the resume (Technical Skills section).
export const skills = {
  Backend: ["Core Java", "Spring Boot", "Spring MVC", "Spring Core", "Spring Scheduler", "Hibernate (JPA)", "JDBC", "Servlets"],
  "APIs and security": ["REST APIs", "SOAP", "XML", "JSON", "JWT", "RSA/AES encryption", "PGP", "XML digital signatures", "Multithreading"],
  Frontend: ["React", "JavaScript", "HTML", "CSS"],
  Mobile: ["Android (Java)", "Android Studio", "Firebase"],
  Database: ["Oracle", "PostgreSQL", "SQL"],
  Tools: ["Maven", "Git", "GitLab", "SonarQube", "Nexus", "PuTTY", "WinSCP"],
};

// What goes into the JSON "stack" (and the sample box on the page): every Backend and Frontend skill,
// SOAP and JWT from "APIs and security", "Android (Java)" from Mobile, and the Database list.
export const apiStack = [
  ...skills.Backend,
  "SOAP",
  "JWT",
  ...skills.Frontend,
  "Android (Java)",
  ...skills.Database,
];
