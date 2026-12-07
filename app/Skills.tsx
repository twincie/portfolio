import Image from "next/image";
import Icon, { type IconName } from "./Icon";
import SkillIcons from "./SkillIcons";

type SkillIcon = IconName | { src: string; darkSrc?: string; size?: number };

const groups = [
  {
    label: "Languages",
    skills: [
      { name: "Java", icon: { src: "/brands/java.png" } },
      { name: "Python", icon: { src: "/brands/python.svg" } },
      { name: "JavaScript", icon: { src: "/brands/javascript.svg" } },
    ],
  },
  {
    label: "Backend",
    skills: [
      { name: "Spring Boot", icon: { src: "/brands/spring-boot.svg" } },
      { name: "Flask", icon: { src: "/brands/flask.svg" } },
      { name: "Node.js", icon: { src: "/brands/nodejs.svg" } },
      { name: "Express.js", icon: { src: "/brands/express.svg" } },
      { name: "REST APIs", icon: "braces" },
      { name: "Microservices", icon: "network" },
    ],
  },
  {
    label: "Data",
    skills: [
      { name: "PostgreSQL", icon: { src: "/brands/postgresql.svg" } },
      { name: "MySQL", icon: { src: "/brands/mysql.png" } },
      { name: "MongoDB", icon: { src: "/brands/mongodb.png" } },
    ],
  },
  {
    label: "Delivery & security",
    skills: [
      { name: "Docker", icon: { src: "/brands/docker.svg", darkSrc: "/brands/docker-dark.svg", size: 40 } },
      { name: "CI/CD", icon: "cycle" },
      { name: "Git", icon: { src: "/brands/git.svg" } },
      { name: "Swagger", icon: { src: "/brands/swagger.png" } },
      { name: "JWT", icon: { src: "/brands/jwt.png" } },
      { name: "OAuth2", icon: { src: "/brands/oauth.png" } },
      { name: "Unit Testing", icon: "test" },
    ],
  },
  {
    label: "AI tools",
    skills: [
      { name: "Codex", icon: { src: "/ai-tools/codex.webp", darkSrc: "/ai-tools/codex-dark.webp", size: 40 } },
      { name: "DeepSeek", icon: { src: "/ai-tools/deepseek.svg" } },
      { name: "Claude", icon: { src: "/ai-tools/claude.svg" } },
    ],
  },
] satisfies { label: string; skills: { name: string; icon: SkillIcon }[] }[];

function SkillMark({ icon }: { icon: SkillIcon }) {
  if (typeof icon === "string") return <Icon name={icon} />;

  const { src, darkSrc, size = 32 } = icon;
  return (
    <>
      <Image src={src} alt="" width={size} height={size} className={darkSrc ? "skill-image skill-image--light" : "skill-image"} />
      {darkSrc && <Image src={darkSrc} alt="" width={size} height={size} className="skill-image skill-image--dark" />}
    </>
  );
}

export default function Skills() {
  return (
    <section className="skills shell section" id="skills" aria-labelledby="skills-title" tabIndex={-1}>
      <h2 className="section-title" id="skills-title">Technical skills</h2>
      <div className="skills-grid">
        {groups.map(({ label, skills }) => (
          <div className="skill-group" key={label}>
            <h3>{label}</h3>
            <SkillIcons skills={skills.map(({ name, icon }) => ({ name, icon: <SkillMark icon={icon} /> }))} />
          </div>
        ))}
      </div>
    </section>
  );
}
