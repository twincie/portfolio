import type { IconName } from "./Icon";

type Technology = { name: string; use: string };

type Project = {
  slug: string;
  title: string;
  icon: IconName;
  description: string;
  overview: string;
  problem: string;
  approach: string;
  capabilities: string[];
  technologies: Technology[];
  repository?: string;
};

export function projectPath(slug: string) {
  return `/projects/${slug}/`;
}

export const projects: Project[] = [
  {
    slug: "banking-platform",
    title: "Banking Platform Backend",
    icon: "bank",
    description: "A banking sandbox I started to learn microservices, with simulated transfers and transaction history.",
    overview: "I started Fieldbank to learn microservices through a banking project. I’m still learning by building, and it has grown into a Nigerian banking sandbox for trying everyday account and payment flows with simulated naira.",
    problem: "A banking demo needs to show the full path from account creation to a transfer and its statement entry. Simulated funds make it possible to exercise that flow without moving real money.",
    approach: "My first prototype split users, wallets, and transactions into separate services. The current sandbox serves the customer portal and API from one Java application, stores records in PostgreSQL, and uses Docker Compose to run locally.",
    capabilities: [
      "Register and sign in to view a test account number and balance.",
      "Top up simulated funds, transfer to another test account, and simulate a withdrawal.",
      "Review transaction history and download a CSV statement.",
    ],
    technologies: [
      { name: "Java", use: "Implements accounts, transfers, and transaction handling." },
      { name: "Spring Boot", use: "Serves the API and customer portal." },
      { name: "PostgreSQL", use: "Persists accounts and transaction records." },
      { name: "Flyway", use: "Applies versioned database migrations." },
      { name: "Docker Compose", use: "Runs the application and database together locally." },
    ],
    repository: "https://github.com/twincie/BankMicroservices",
  },
  {
    slug: "fee-service",
    title: "Comprehensive Fee Service",
    icon: "calculator",
    description: "Configures and calculates fees by transaction type.",
    overview: "A Spring Boot service for configuring transaction charges and calculating the fee that applies to a request.",
    problem: "A charge can change with the transaction type, channel, or amount. Hard-coding those rules in each payment flow makes pricing harder to update and easier to apply inconsistently.",
    approach: "I separated fee configuration from fee calculation. The service exposes an API for managing rules and takes transaction details as input when calculating a charge.",
    capabilities: [
      "Configure fee rules by transaction type and channel.",
      "Define amount ranges and fee recipients when a charge is shared.",
      "Calculate a fee using the applicable rules for a transaction.",
    ],
    technologies: [
      { name: "Java", use: "Models fee rules and implements calculation logic." },
      { name: "Spring Boot", use: "Exposes the REST API and validates incoming requests." },
      { name: "PostgreSQL", use: "Provides persistent storage for fee configurations." },
      { name: "OpenAPI", use: "Describes the API endpoints and request formats." },
    ],
    repository: "https://github.com/twincie/Feeservice",
  },
  {
    slug: "recall",
    title: "Recall",
    icon: "terminal",
    description: "A CLI for saving, finding, and reusing engineering commands and scripts across laptops.",
    overview: "I built Recall for engineers who want to take their commands, scripts, snippets, and runbooks with them when they switch laptops.",
    problem: "Useful commands end up buried in shell history or one long notes file, while scripts get scattered across folders. When you set up a new laptop, it can be hard to find and bring over the workflows you rely on.",
    approach: "Recall gives engineers a searchable library of plain Markdown files. The CLI imports existing material, saves commands and scripts under names you can remember, and syncs the library through a Git remote you configure.",
    capabilities: [
      "Import commands from shell history, snippets from VS Code, and notes or scripts from local files.",
      "Search saved entries and run named commands and scripts from the terminal.",
      "Keep notes, snippets, and runbooks alongside reusable commands.",
      "Sync the Markdown library through Git to pick up your workflows on another laptop.",
    ],
    technologies: [
      { name: "Java 17", use: "Implements the CLI and its storage and import workflows." },
      { name: "Picocli", use: "Defines commands, flags, and shell completion." },
      { name: "Markdown", use: "Stores engineering knowledge in readable, portable files." },
      { name: "Git", use: "Versions the library and syncs it through a configured remote." },
      { name: "Maven", use: "Packages the CLI as an executable JAR." },
    ],
    repository: "https://github.com/twincie/recall",
  },
  {
    slug: "yoruba-ocr",
    title: "Yoruba OCR System",
    icon: "scan",
    description: "My final-year project used OpenCV and Tesseract to recognise Yoruba text in images.",
    overview: "For my final-year computer science project, I built an optical character recognition system that extracts editable Yoruba text from scans and photos.",
    problem: "Text in a scan or photo has to be transcribed before it can be searched, copied, or edited. Yoruba characters and tone marks also matter when reviewing whether the recovered text is accurate.",
    approach: "I built a Python workflow around OpenCV for image processing and Tesseract for character recognition. The project focuses on turning Yoruba text in an image into text a person can work with.",
    capabilities: [
      "Process an image containing Yoruba text.",
      "Extract characters as editable text for review or reuse.",
    ],
    technologies: [
      { name: "Python", use: "Connects the image processing and recognition steps." },
      { name: "OpenCV", use: "Processes the input image." },
      { name: "Tesseract", use: "Recognises text in the image." },
    ],
  },
  {
    slug: "max-music-player",
    title: "Max Music Player",
    icon: "headphones",
    description: "Desktop music player with a custom interface and dynamic playlists.",
    overview: "A Python desktop app for organising and playing local music through a custom interface.",
    problem: "A folder of audio files offers little help with queuing tracks or controlling playback. A dedicated player brings those actions into one place.",
    approach: "I connected a PyQt5 interface to Qt Multimedia for playback and used Mutagen to read metadata from music files. The interface keeps the playlist, current track, and playback controls together.",
    capabilities: [
      "Manage a playlist and choose a track to play.",
      "Play, pause, skip tracks, and seek within the current track.",
      "Read metadata from local audio files.",
    ],
    technologies: [
      { name: "Python", use: "Implements playlist and application logic." },
      { name: "PyQt5", use: "Provides the desktop interface and multimedia playback." },
      { name: "Mutagen", use: "Reads track metadata from audio files." },
    ],
    repository: "https://github.com/twincie/max",
  },
  {
    slug: "portfolio-website",
    title: "Portfolio Website",
    icon: "browser",
    description: "My engineering portfolio with a static frontend and an SMTP contact form.",
    overview: "This is my portfolio website. It gives visitors one place to explore my projects, download my CV, and get in touch.",
    problem: "Project repositories and a CV serve different purposes. I wanted a site that gave each project context, stayed easy to deploy, and let visitors contact me without leaving the page.",
    approach: "I export the pages as static HTML and route contact submissions to a server-side function. The function validates the message and sends it over SMTP using credentials stored on the host.",
    capabilities: [
      "Browse projects and case studies in a responsive layout.",
      "Download the CV and open public project repositories.",
      "Send a message through the form or open a direct email link.",
    ],
    technologies: [
      { name: "Next.js", use: "Generates the static site and case study pages." },
      { name: "TypeScript", use: "Defines the structure of project data and components." },
      { name: "SMTP", use: "Delivers contact messages through Nodemailer." },
      { name: "Vercel", use: "Hosts the static site and the contact function." },
    ],
    repository: "https://github.com/twincie/portfolio",
  },
];
