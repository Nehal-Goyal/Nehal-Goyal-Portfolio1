/**
 * Centralized portfolio content for Nehal Goyal.
 *
 * Edit this file to update any text, links, projects, certifications, or photos.
 * Search for "TODO" to fill in your personal URLs, email, and certificate links.
 */

export const siteConfig = {
  name: "Nehal Goyal",
  title: "Nehal Goyal — Aspiring AI Engineer & CS Student",
  description:
    "Portfolio of Nehal Goyal, a final-year B.Tech Computer Science student at JECRC University specializing in Python, backend development, cloud platforms, and AI.",
  // TODO: Replace with your deployed Vercel or custom domain URL (no trailing slash)
  url: "https://nehal-goyal-portfolio.vercel.app",
  resumePath: "/NehalGoyalResumeUpdated1.pdf",
  footerText: "Designed & developed by Nehal Goyal",
};

export const socialLinks = {
  // TODO: Replace with your real email address
  email: "nehalgoyal1805@gmail.com",
  // TODO: Replace with your real GitHub profile URL
  github: "https://github.com/Nehal-Goyal",
  // TODO: Replace with your real LinkedIn profile URL
  linkedin: "http://www.linkedin.com/in/nehal-goyal18",
  // TODO: Optional — replace with your phone number if you want to display it
  phone: "7017958043",
};

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Beyond Code", href: "#beyond-code" },
  { label: "Photography", href: "#photography" },
  { label: "Contact", href: "#contact" },
];

export const heroData = {
  name: "Nehal Goyal",
  role: "Aspiring AI Engineer | Computer Science Student",
  intro:
    "Final-year B.Tech Computer Science student at JECRC University, Jaipur, with a strong foundation in Python and backend development. I enjoy turning complex ideas into clean, reliable software and exploring how AI and cloud tools solve real-world problems.",
  ctaPrimary: "View projects",
  ctaSecondary: "Download resume",
  ctaTertiary: "Contact me",
};

export const aboutData = {
  heading: "About",
  paragraphs: [
    "I am a final-year Computer Science undergraduate (2023–2027) at JECRC University, Jaipur. Python is my primary language, and I focus on building practical backend systems, working with structured data, and applying AI and cloud technologies.",
    "I am continuously expanding my toolkit across modern web development and generative AI while strengthening my core engineering fundamentals. Outside of code, I enjoy photography—observing light, framing everyday moments, and capturing stories through a lens.",
  ],
  stats: [
    { label: "CGPA", value: "8.71 / 10" },
    { label: "Certification Areas", value: "ServiceNow · Google Cloud · NPTEL" },
    { label: "Graduation", value: "JECRC University 2027" },
  ],
};

export interface SkillGroup {
  title: string;
  items: string[];
  highlight?: boolean;
}

export const skillsData = {
  heading: "Skills",
  subheading: "Core technologies I work with and tools I am actively learning.",
  groups: [
    {
      title: "Languages",
      items: ["Python", "C++", "JavaScript", "SQL"],
    },
    {
      title: "Core Concepts",
      items: ["DSA", "OOP", "REST APIs", "Database Fundamentals"],
    },
    {
      title: "Cloud & Platforms",
      items: ["Google Cloud", "ServiceNow", "Git & GitHub"],
    },
    {
      title: "Databases",
      items: ["SQLite", "MySQL"],
    },
    {
      title: "Web & Backend",
      items: ["HTML", "CSS", "Flask"],
    },
    {
      title: "Soft Skills",
      items: [
        "Adaptability",
        "Attention to Detail",
        "Problem Solving",
        "Teamwork",
        "Analytical Thinking",
      ],
    },
  ] as SkillGroup[],
  currentlyLearning: {
    title: "Currently Learning",
    items: ["React", "Next.js", "Node.js", "MongoDB", "Generative AI Tools"],
  },
};

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  mode?: string;
  highlights: string[];
}

export const experienceData = {
  heading: "Experience",
  subheading: "Internships and structured industry training.",
  items: [
    {
      role: "NPTEL Winter Intern",
      organization: "IIT Roorkee (NPTEL)",
      period: "Jan 2026 – Feb 2026",
      mode: "Hybrid",
      highlights: [
        "Investigated real-world applications of Augmented Reality and Artificial Intelligence across healthcare, education, entertainment, and e-commerce.",
        "Reviewed and distilled 5+ academic papers into clear, structured technical documentation under the mentorship of Prof. Rashmi Gaur.",
        "Delivered a presentation on AR-driven assistance systems and how computer vision improves real-time task guidance.",
      ],
    },
    {
      role: "ServiceNow Trainee",
      organization: "JECRC University",
      period: "Feb 2026 – Mar 2026",
      highlights: [
        "Chosen among a competitive cohort of 120 students for a university-sponsored enterprise training program.",
        "Completed hands-on coursework covering ServiceNow platform fundamentals, configuration, and application development.",
      ],
    },
  ] as ExperienceItem[],
};

export interface ProjectItem {
  title: string;
  description: string;
  tech: string[];
  featured?: boolean;
  isPlaceholder?: boolean;
  badge?: string;
  linkLabel?: string;
  linkHref?: string;
}

export const projectsData = {
  heading: "Projects",
  subheading: "Selected academic and personal engineering work.",
  items: [
    {
      title: "Master₹ — Expense Tracker",
      badge: "Featured · Team of 3",
      description:
        "A full-stack web application built as an academic final-year project to log income and daily expenses. Features category-wise breakdowns, monthly financial summaries, live balance tracking, and automated expense-limit alerts powered by a REST-style backend.",
      tech: ["Python", "Flask", "JavaScript", "SQLite", "HTML", "CSS"],
      featured: true,
      // TODO: Replace with the GitHub repository URL for Master₹ Expense Tracker if public
      linkLabel: "View on GitHub",
      linkHref: "https://github.com/TODO_YOUR_GITHUB_USERNAME",
    },
    {
      title: "More Projects Coming Soon",
      description:
        "I am actively building new AI, backend, and full-stack projects. Follow my GitHub profile to see upcoming repositories and experiments.",
      tech: ["Python", "Next.js", "Generative AI"],
      isPlaceholder: true,
      linkLabel: "Explore GitHub",
      linkHref: socialLinks.github,
    },
  ] as ProjectItem[],
};

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
  // TODO: Replace each "#" with your verified credential URL
  credentialUrl: string;
}

export const certificationsData = {
  heading: "Certifications",
  subheading: "Verified credentials in cloud, enterprise platforms, and research.",
  items: [
    {
      title: "ServiceNow Certified System Administrator",
      issuer: "ServiceNow",
      year: "2026",
      // TODO: Add your ServiceNow CSA credential link
      credentialUrl: "https://bit.ly/ServiceNowCSACertificate",
    },
    {
      title: "ServiceNow Certified Application Developer",
      issuer: "ServiceNow",
      year: "2026",
      // TODO: Add your ServiceNow CAD credential link
      credentialUrl: "https://bit.ly/ServiceNowCADCertificate",
    },
    {
      title: "Google Cloud Computing Foundations",
      issuer: "Google Cloud",
      year: "2025",
      // TODO: Add your Google Cloud credential link
      credentialUrl: "https://bit.ly/linkgooglefoundationcertificate",
    },
    {
      title: "NPTEL Winter Internship",
      issuer: "IIT Roorkee",
      year: "2026",
      // TODO: Add your NPTEL Internship certificate link
      credentialUrl: "https://bit.ly/NPTELInternshipcertificate",
    },
  ] as CertificationItem[],
};

export interface CommunityItem {
  title: string;
  role: string;
  description: string;
}

export const beyondCodeData = {
  heading: "Beyond Code",
  subheading: "Community leadership, mentoring, and campus involvement.",
  items: [
    {
      title: "Zarurat",
      role: "Volunteer Educator",
      description:
        "Teaching and mentoring underprivileged students through an NGO dedicated to accessible foundational education.",
    },
    {
      title: "Makerspace",
      role: "Club Member",
      description:
        "Active participant in JECRC University's hardware and software innovation club, collaborating on hands-on prototypes.",
    },
    {
      title: "Smart India Hackathon",
      role: "Event Volunteer",
      description:
        "Coordinated logistics and communication for 15+ competing teams, keeping hackathon operations running smoothly.",
    },
    {
      title: "Google Arcade Facilitator",
      role: "Google Cloud",
      description:
        "Guided peers through Google Cloud labs and skill badges as part of the Google Arcade learning program.",
    },
  ] as CommunityItem[],
};

export interface PhotoItem {
  src: string;
  alt: string;
  caption: string;
}

export const photographyData = {
  heading: "Photography",
  caption:
    "Capturing quiet light, architecture, and everyday moments outside the terminal.",
  // Replace these placeholder SVGs with your own images in /public/photos/
  photos: [
    {
      src: "/photos/photo-1.svg",
      alt: "Placeholder frame 1 — Golden hour light",
      caption: "Golden Hour",
    },
    {
      src: "/photos/photo-2.svg",
      alt: "Placeholder frame 2 — Minimalist architecture",
      caption: "Geometry & Shadow",
    },
    {
      src: "/photos/photo-3.svg",
      alt: "Placeholder frame 3 — Street candid",
      caption: "Street Study",
    },
    {
      src: "/photos/photo-4.svg",
      alt: "Placeholder frame 4 — Campus dusk",
      caption: "Evening Sky",
    },
    {
      src: "/photos/photo-5.svg",
      alt: "Placeholder frame 5 — Monochrome texture",
      caption: "Monochrome",
    },
    {
      src: "/photos/photo-6.svg",
      alt: "Placeholder frame 6 — Travel frame",
      caption: "On the Road",
    },
  ] as PhotoItem[],
};

export const contactData = {
  heading: "Contact",
  message:
    "I am open to software engineering and AI internship opportunities, collaborations, and technical conversations. Feel free to reach out directly or send a note below.",
};
