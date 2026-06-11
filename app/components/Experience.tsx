"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, Building2, Terminal } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      role: "Front-End Developer",
      company: "Innovation Agency",
      period: "Jan 2026 – Present",
      bullets: [
        "Built and maintained two production-grade apps: a School Management System and an admin Dashboard using Next.js and TypeScript.",
        "Developed the DenZone platform — a Next.js app with multi-language support (i18n), role-based routing, modular components, and REST API integration.",
        "Collaborated on UI/UX decisions, built reusable components with shadcn/ui, and ensured responsive accessible interfaces across all projects."
      ],
      current: true,
    },
    {
      role: "Front-End Developer Trainee",
      company: "Web Masters",
      period: "Oct 2025 – Dec 2025",
      bullets: [
        "Completed an intensive 3-month program focused on modern React patterns and best practices.",
        "Built practice projects covering component architecture, state management, and API integration."
      ],
      current: false,
    },
    {
      role: "Front-End Developer",
      company: "Softology",
      period: "Dec 2024 – May 2025",
      bullets: [
        "Developed reusable UI component libraries with React and Next.js, reducing development time across multiple projects.",
        "Integrated REST APIs and managed server-state with React Query (TanStack Query), improving data fetching efficiency and reducing unnecessary re-renders.",
        "Collaborated with backend developers to align API contracts and ensure smooth data flow."
      ],
      current: false,
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: { type: "spring" as const, stiffness: 70, damping: 12 } },
  };

  return (
    <section id="experience" className="py-20 relative w-full overflow-hidden">
      {/* Decorative Blur Blob */}
      <div className="blob bg-indigo-600 w-[300px] h-[300px] bottom-[15%] left-[5%]" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Section Title */}
        <div className="text-center flex flex-col items-center gap-3 mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Professional{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600 dark:from-violet-400 dark:to-indigo-300">
              Journey
            </span>
          </h2>
          <div className="h-1 w-12 bg-primary rounded-full" />
          <p className="text-sm sm:text-base text-muted-foreground max-w-lg">
            A timeline of my work experience, internships, and technical achievements.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative pl-6 md:pl-10 border-l border-border/80 ml-4 md:ml-6 flex flex-col gap-12">
          {/* Vertical timeline line gradient element */}
          <div className="absolute top-0 bottom-0 left-0 w-[2px] bg-gradient-to-b from-primary via-indigo-500 to-transparent pointer-events-none" />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col gap-12"
          >
            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="relative group"
              >
                {/* Timeline Dot Node */}
                <div className="absolute -left-[31px] md:-left-[47px] top-1.5 flex items-center justify-center">
                  <div className={`w-6 h-6 md:w-8 md:h-8 rounded-full border-2 flex items-center justify-center bg-background transition-all duration-300 z-10 ${
                    exp.current 
                      ? "border-primary shadow-lg shadow-primary/20 scale-110" 
                      : "border-border group-hover:border-primary/50"
                  }`}>
                    <Briefcase className={`w-3 h-3 md:w-4 md:h-4 ${exp.current ? "text-primary fill-primary/10" : "text-muted-foreground"}`} />
                  </div>
                </div>

                {/* Card Container */}
                <div className="rounded-3xl border border-border/50 bg-card/65 backdrop-blur-md p-6 md:p-8 hover:border-primary/25 hover:shadow-xl transition-all relative">
                  
                  {/* Floating badge for current position */}
                  {exp.current && (
                    <div className="absolute top-6 right-6 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-[10px] font-bold uppercase tracking-wider font-mono">
                      Current
                    </div>
                  )}

                  {/* Card Header info */}
                  <div className="flex flex-col gap-2 mb-5">
                    <div className="flex items-center gap-2 text-primary font-bold text-lg md:text-xl">
                      <Terminal className="w-5 h-5 text-indigo-500 hidden sm:inline" />
                      <h4>{exp.role}</h4>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground font-medium">
                      <span className="flex items-center gap-1.5 font-sans font-bold text-foreground/90">
                        <Building2 className="w-4 h-4 text-violet-500" />
                        {exp.company}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-border hidden sm:block" />
                      <span className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                        <Calendar className="w-3.5 h-3.5" />
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  {/* Bullet Points */}
                  <ul className="flex flex-col gap-3 font-sans text-sm text-muted-foreground leading-relaxed">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/70 shrink-0 mt-2" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
