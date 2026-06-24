/**
 * PROJECTS DATA
 * ─────────────────────────────────────────────────────────────
 * Single source of truth for all projects.
 * Imported by both the homepage preview (Project.jsx)
 * and the full projects page (/projects).
 */

export const PROJECTS = [
  {
    id: "01",
    title: "Pica",
    category: "Business Audit Platform",
    description:
      "A platform that helps small and big businesses know the health of their business. It also features a comprehensive dashboard for both users and administrators.",
    stack: ["Next.js", "Tailwind", "TypeScript"],
    image: "/pica.jpeg",
    liveUrl: "https://pica-project1.vercel.app/",
    githubUrl: "#",
  },
  {
    id: "02",
    title: "PopGroup Website",
    category: "Web Application",
    description:
      "A dynamic blog platform that allows administrators to seamlessly post articles and content for users to discover and interact with.",
    stack: ["Next.js", "Tailwindcss", "TypeScript"],
    image: "/pop.jpeg",
    liveUrl: "https://www.tabeautypoptree.com/",
    githubUrl: "#",
  },
  {
    id: "03",
    title: "Lofte3 Event Website",
    category: "Event Ticketing Site",
    description:
      "An event planning platform that empowers creators to list their upcoming events, providing users with a streamlined ticketing and booking experience.",
    stack: ["Next.js", "GSAP", "Tailwind CSS", "Three.js"],
    image: "/lofte3.jpeg",
    liveUrl: "https://www.lofte.live/",
    githubUrl: "#",
  },
  {
    id: "04",
    title: "A portfolio website",
    category: "Analytics Dashboard",
    description:
      "A Portfolio website that showcases the jobs and projects that has been worked on.",
    stack: ["Next.js", "Tailwind CSS",],
    image: "/10x.jpg",
    liveUrl: "https://10-xofweb3.vercel.app/",
    githubUrl: "https://github.com/Ogfejiro/10Xofweb3",
  },
  {
    id: "05",
    title: "Dishcovery",
    category: "Food & Recipe Platform",
    description:
      "A food discovery platform that helps users explore recipes, plan meals, and find nearby restaurants with a beautifully crafted user experience.",
    stack: ["React", "Tailwind CSS", "API Integration"],
    image: "/dishcovery.jpg",
    liveUrl: "https://dishcovery-ivory.vercel.app/",
    githubUrl: "https://github.com/Ogfejiro/Dishcovery",
  },

  
  {
    id: "06",
    title: "LoanWise",
    category: "Fintech Application",
    description:
      "A smart lending platform that streamlines loan applications, credit assessments, and repayment tracking with an intuitive and secure interface.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/loanwise.jpg",
    liveUrl: "https://loanwise-b-team.vercel.app/",
    githubUrl: "https://github.com/t1-loanwise/loanwise-b-team",
  },
  
 
];

/** The first 3 projects shown on the homepage */
export const FEATURED_PROJECTS = PROJECTS.slice(0, 3);
