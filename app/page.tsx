import Image from "next/image";
import ContactForm from "./ContactForm";
import Icon from "./Icon";
import MobileMenu from "./MobileMenu";
import ThemeToggle from "./ThemeToggle";
import { navigation } from "./navigation";

const projects = [
  {
    title: "Banking Platform Backend",
    icon: "bank",
    description: "Built a banking backend for account access and transfers, with transaction history and role-based permissions.",
    tags: ["Java", "Spring Boot", "MySQL"],
  },
  {
    title: "Comprehensive Fee Service",
    icon: "calculator",
    description: "A service for configuring fees by transaction type and calculating the applicable charge.",
    tags: ["Java", "Spring Boot", "Microservices"],
  },
  {
    title: "Yoruba OCR System",
    icon: "scan",
    description: "Built an optical character recognition system for Yoruba text using Python, OpenCV, and Tesseract.",
    tags: ["Python", "OpenCV", "Tesseract"],
  },
  {
    title: "Max Music Player",
    icon: "headphones",
    description: "Designed a Python desktop player with a custom interface and dynamic playlists.",
    tags: ["Python", "Desktop", "UI"],
  },
] as const;

const experience = [
  {
    company: "Remita Payment Services Ltd",
    role: "Backend Engineer",
    period: "Jan 2024 – Present",
    description: "Built Java and Spring Boot APIs for transaction processing and notifications, and developed workflows for onboarding corporate partners.",
  },
  {
    company: "Independent Contractor",
    role: "Freelance Software Engineer",
    period: "Dec 2022 – Dec 2023",
    description: "Built Node.js applications for transport and hospital management and integrated machine learning models into backend APIs.",
  },
  {
    company: "Pan-African Equipment Group",
    role: "IT Support & Networking Intern",
    period: "May 2022 – Nov 2022",
    description: "Diagnosed network and system failures and configured switches, routers, and wireless access points.",
  },
];

const skillGroups = [
  { label: "Languages", skills: ["Java", "Python", "JavaScript"] },
  { label: "Backend", skills: ["Spring Boot", "Flask", "Node.js", "Express.js", "REST APIs", "Microservices"] },
  { label: "Data", skills: ["PostgreSQL", "MySQL", "MongoDB"] },
  { label: "Delivery & security", skills: ["Docker", "CI/CD", "Git", "Swagger", "JWT", "OAuth2", "Unit Testing"] },
];

const email = "oyebodej2@gmail.com";
const resume = "/Johnson-Oyebode-CV.pdf";
const github = "https://github.com/twincie";
const linkedin = "https://linkedin.com/in/johnson-oyebode-3a9b4b237";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className="site-header">
        <div className="nav shell">
          <a className="wordmark" href="#top" aria-label="Johnson Oyebode, home">JO<span>.</span></a>
          <div className="nav-actions">
            <nav className="nav-links" aria-label="Main navigation">
              {navigation.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
            </nav>
            <a className="nav-cta" href="#contact">Say hello</a>
            <MobileMenu />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className="hero shell" id="top" aria-labelledby="hero-title" tabIndex={-1}>
          <div className="hero-identity">
            <p className="hero-name">Johnson Oyebode</p>
            <p className="hero-location"><Icon name="pin" /> Backend engineer · Lagos, Nigeria</p>
          </div>
          <Image
            className="portrait"
            src="/johnson-oyebode-portrait.webp"
            alt="Portrait of Johnson Oyebode"
            width={600}
            height={600}
            loading="eager"
          />
          <div className="hero-body">
            <h1 id="hero-title">Backend systems <em>for payments.</em></h1>
            <p className="hero-summary">I build APIs and microservices with Java, Spring Boot, and Python. My fintech work includes transaction processing and corporate onboarding.</p>
            <div className="hero-actions">
              <a className="primary-link" href="#work">Explore projects</a>
              <a className="text-link link-with-icon" href={resume} download><Icon name="download" /> Download CV</a>
              <a className="text-link link-with-icon" href={github}><Icon name="github" /> GitHub</a>
            </div>
          </div>
        </section>

        <section className="work shell section" id="work" aria-labelledby="work-title" tabIndex={-1}>
          <h2 className="section-title" id="work-title">Selected projects</h2>
          <div className="project-list">
            {projects.map(({ title, description, tags, icon }) => (
              <article className="project" key={title}>
                <span className="project-icon"><Icon name={icon} /></span>
                <h3>{title}</h3>
                <p>{description}</p>
                <ul className="tags" aria-label={`Technologies for ${title}`}>
                  {tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="experience shell section" id="experience" aria-labelledby="experience-title" tabIndex={-1}>
          <h2 className="section-title" id="experience-title">Experience</h2>
          <div className="experience-list">
            {experience.map(({ company, role, period, description }) => (
              <article className="experience-item" key={company}>
                <div>
                  <p className="role">{role}</p>
                  <h3>{company}</h3>
                  <p className="experience-description">{description}</p>
                </div>
                <p className="period">{period}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="skills shell section" id="skills" aria-labelledby="skills-title" tabIndex={-1}>
          <h2 className="section-title" id="skills-title">Technical skills</h2>
          <div className="skills-grid">
            {skillGroups.map(({ label, skills }) => (
              <div className="skill-group" key={label}>
                <h3>{label}</h3>
                <ul className="tags">{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section className="credentials shell section" aria-labelledby="credentials-title">
          <h2 className="section-title" id="credentials-title">Education &amp; certifications</h2>
          <div className="credentials-grid">
            <div className="education-card">
              <h3>Education</h3>
              <p className="degree">B.Sc. Computer Science</p>
              <p>Redeemer’s University · 2018–2023</p>
            </div>
            <div className="certifications-card">
              <h3>Certifications</h3>
              <ul>
                <li><span>Java Backend Developer</span><small>Udemy</small></li>
                <li><span>REST API Development</span><small>Postman Academy</small></li>
                <li><span>Spring Boot Microservices</span><small>Coursera</small></li>
              </ul>
            </div>
          </div>
        </section>

        <section className="about" id="about" aria-labelledby="about-title" tabIndex={-1}>
          <div className="about-copy shell">
            <div className="about-story">
              <h2 className="section-title" id="about-title">A bit about <em>me.</em></h2>
              <p>I’m Johnson, a backend engineer based in Lagos. My favourite part of the job is taking a complex requirement and turning it into something people can rely on.</p>
              <p>I’ve done that with payment APIs and corporate onboarding, and explored how automation and machine learning can solve practical problems.</p>
            </div>
            <div className="about-interests">
              <h3>Outside of work</h3>
              <ul>
                <li><Icon name="book" /> Reading</li>
                <li><Icon name="research" /> Research</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="contact shell" id="contact" aria-labelledby="contact-title" tabIndex={-1}>
          <div className="contact-intro">
            <h2 className="section-title" id="contact-title">Get in touch</h2>
            <p>Have a role or a project in mind? I’d love to hear about it.</p>
            <a className="email-action" href={`mailto:${email}`}><Icon name="mail" /> Email me directly</a>
            <p className="email-address">{email}</p>
          </div>
          <ContactForm />
        </section>
      </main>

      <footer className="site-footer shell">
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Johnson Oyebode</span>
          <div className="footer-profiles">
            <a className="text-link link-with-icon" href={linkedin}><Icon name="linkedin" /> LinkedIn</a>
            <a className="text-link link-with-icon" href={github}><Icon name="github" /> GitHub</a>
          </div>
        </div>
      </footer>
    </>
  );
}
