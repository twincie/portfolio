import type { IconName } from "./Icon";

type Project = {
  title: string;
  icon: IconName;
  description: string;
  tags: string[];
  repository?: string;
};

export const projects: Project[] = [
  {
    title: "Banking Platform Backend",
    icon: "bank",
    description: "Banking backend for account sign-in, wallet transfers, and transaction history.",
    tags: ["Java", "Spring Boot", "PostgreSQL"],
    repository: "https://github.com/twincie/BankMicroservices",
  },
  {
    title: "Comprehensive Fee Service",
    icon: "calculator",
    description: "Configures and calculates fees by transaction type.",
    tags: ["Java", "Spring Boot", "Microservices"],
    repository: "https://github.com/twincie/Feeservice",
  },
  {
    title: "Yoruba OCR System",
    icon: "scan",
    description: "Recognises Yoruba text with OpenCV and Tesseract.",
    tags: ["Python", "OpenCV", "Tesseract"],
  },
  {
    title: "Max Music Player",
    icon: "headphones",
    description: "Desktop music player with a custom interface and dynamic playlists.",
    tags: ["Python", "Desktop", "UI"],
    repository: "https://github.com/twincie/max",
  },
  {
    title: "Portfolio Website",
    icon: "browser",
    description: "My engineering portfolio with a static frontend and an SMTP contact form.",
    tags: ["Next.js", "TypeScript", "SMTP"],
    repository: "https://github.com/twincie/portfolio",
  },
];
