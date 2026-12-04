import { NextResponse } from "next/server";

const experienceData = [
  {
    company: "PT Bank Syariah Indonesia (Persero) Tbk.",
    role: "Human Capital Business Partner",
    type: "Apprenticeship",
    initials: "BSI",
    icon: "/images/company/bsi.png",
    location: "Jakarta, Indonesia",
    startYear: "Mar, 2026",
    endYear: "Sep, 2026",
    highlight:
      "Reduced organizational structure preparation from 1–2 hours per unit to approximately 15 minutes.",
    bulletPoints: [
      "Coordinated workforce planning activities between Head Office and regional offices.",
      "Managed headcount requests, employee transfers, and workforce administration.",
      "Maintained employee data accuracy within the HR system.",
      "Developed headcount monitoring dashboards for workforce tracking and reporting.",
      "Provided workforce analytics to support Human Capital decision-making.",
    ],
  },
  {
    company: "PT Digital Lintas Dunia",
    role: "Full Stack Developer",
    type: "Full-time",
    initials: "DLD",
    icon: "/images/company/dld.png",
    location: "Tangerang, Indonesia",
    startYear: "Feb, 2025",
    endYear: "Dec, 2025",
    bulletPoints: [
      "Designed and developed a multi-tenant SaaS platform using Go and Beego MVC.",
      "Developed RESTful APIs, authentication, authorization, and database integration.",
      "Implemented tenant-based configuration and centralized client management.",
    ],
  },
  {
    company: "PT Nusantara Siber Integrasi",
    role: "Full Stack Developer",
    type: "Freelance",
    initials: "NSI",
    icon: "/images/company/nsi.png",
    location: "Remote",
    startYear: "Aug, 2024",
    endYear: "Sep, 2024",
    bulletPoints: [
      "Built a complete website including landing pages and a CMS dashboard using Next.js and PostgreSQL.",
      "Developed RESTful APIs using Express.js with JWT-based authentication and authorization.",
      "Improved UI performance and system reliability through debugging and refinement.",
    ],
  },
  {
    company: "PT Astra Daihatsu Motor",
    role: "Software Developer Intern",
    type: "Internship",
    initials: "ADM",
    icon: "/images/company/adm.png",
    location: "Jakarta, Indonesia",
    startYear: "Feb, 2024",
    endYear: "Jun, 2024",
    highlight:
      "Developed an internal monitoring system used by approximately 200 users.",
    bulletPoints: [
      "Developed a Laravel-based internal monitoring system for the Quality Control Circle process.",
      "Designed role-based interfaces for Managers, Supervisors, Foremen, Team Leaders, and Members.",
      "Deployed the system to an internal server and collaborated with the IT team.",
    ],
  },
  {
    company: "NineFoxLab",
    role: "Frontend Developer",
    type: "Full-time",
    initials: "NFL",
    icon: "/images/company/nfl.png",
    location: "Remote",
    startYear: "Nov, 2023",
    endYear: "Jan, 2025",
    bulletPoints: [
      "Developed and maintained responsive company profile websites using Laravel Blade.",
      "Collaborated with backend engineers and UI/UX designers to translate requirements into interfaces.",
      "Improved frontend performance through reusable components and cross-browser testing.",
    ],
  },
];

const educationData = [
  {
    date: "Aug 2021 – Jun 2025",
    title: "Bachelor of Computer Science",
    subtitle: "Universitas Pembangunan Nasional Veteran Jakarta",
    location: "Jakarta, Indonesia",
    gpa: "3.86 / 4.00",
    thesis:
      "Implementation of Face Recognition Authentication (FaceNet + MTCNN) in a Continuous Improvement Monitoring System at PT Astra Daihatsu Motor",
  },
];

const projectOverview = {
  caseStudies: [
    { name: "Wellnest", url: "#" },
    { name: "ScoutHire", url: "#" },
  ],
  sideProjects: [
    { name: "Formless", url: "#" },
    { name: "Gridsnap", comingSoon: true },
    { name: "OrbitPay Mobile App", comingSoon: true },
    { name: "Siteflow Page Builder", comingSoon: true },
  ],
};

export const GET = async () => {
  return NextResponse.json({
    experienceData,
    educationData,
    projectOverview,
  });
};
