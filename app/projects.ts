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
    description: "Banking backend for account sign-in, wallet transfers, and transaction history.",
    overview: "Fieldbank is a Nigerian banking sandbox for trying everyday account and payment flows with simulated naira.",
    problem: "A banking demo needs to show the full path from account creation to a transfer and its statement entry. Simulated funds make it possible to exercise that flow without moving real money.",
    approach: "I built a backend and customer portal that share one origin. The Java application handles account activity and keeps records in PostgreSQL, while Docker Compose brings up the application and database together for local testing.",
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
    slug: "yoruba-ocr",
    title: "Yoruba OCR System",
    icon: "scan",
    description: "Recognises Yoruba text with OpenCV and Tesseract.",
    overview: "An optical character recognition project that extracts editable Yoruba text from images.",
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
