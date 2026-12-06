import Image from "next/image";
import Icon, { type IconName } from "./Icon";
import SkillIcons from "./SkillIcons";
import { skillLogos } from "./skill-logos";

type SkillIcon = IconName | { hex: string; path: string } | { src: string };

const groups = [
  {
    label: "Languages",
    skills: [
      { name: "Java", icon: "coffee" },
      { name: "Python", icon: skillLogos.python },
      { name: "JavaScript", icon: skillLogos.javascript },
    ],
  },
  {
    label: "Backend",
    skills: [
      { name: "Spring Boot", icon: skillLogos.springboot },
      { name: "Flask", icon: skillLogos.flask },
      { name: "Node.js", icon: skillLogos.nodedotjs },
      { name: "Express.js", icon: skillLogos.express },
      { name: "REST APIs", icon: "braces" },
      { name: "Microservices", icon: "network" },
    ],
  },
  {
    label: "Data",
    skills: [
      { name: "PostgreSQL", icon: skillLogos.postgresql },
      { name: "MySQL", icon: skillLogos.mysql },
      { name: "MongoDB", icon: skillLogos.mongodb },
    ],
  },
  {
    label: "Delivery & security",
    skills: [
      { name: "Docker", icon: skillLogos.docker },
      { name: "CI/CD", icon: "cycle" },
      { name: "Git", icon: skillLogos.git },
      { name: "Swagger", icon: skillLogos.swagger },
      { name: "JWT", icon: skillLogos.jsonwebtokens },
      { name: "OAuth2", icon: "key" },
      { name: "Unit Testing", icon: "test" },
    ],
  },
  {
    label: "AI tools",
    skills: [
      { name: "Codex", icon: { src: "/ai-tools/codex.webp" } },
      { name: "DeepSeek", icon: { src: "/ai-tools/deepseek.svg" } },
      { name: "Claude", icon: { src: "/ai-tools/claude.svg" } },
    ],
  },
] satisfies { label: string; skills: { name: string; icon: SkillIcon }[] }[];

function SkillMark({ icon }: { icon: SkillIcon }) {
  if (typeof icon === "string") return <Icon name={icon} />;
  if ("src" in icon) return <Image src={icon.src} alt="" width={32} height={32} className="skill-image" />;

  const hasBrandColor = icon.hex !== "000000" && icon.hex !== "FFFFFF";
  return (
    <svg
      className="skill-logo"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      style={hasBrandColor ? { color: `color-mix(in srgb, #${icon.hex} 55%, var(--ink))` } : undefined}
    >
      <path d={icon.path} />
    </svg>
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
