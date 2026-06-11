"use client";

import { motion } from "framer-motion";
import { ExternalLink, Code2, ShoppingBag, GraduationCap, School } from "lucide-react";
import { GithubIcon as Github } from "./Icons";

export default function Projects() {
  const projects = [
    {
      title: "E-Commerce Website",
      category: "Fullstack E-Commerce",
      description: "A highly scalable e-commerce platform with advanced product management, secure authentication, and optimized performance. Features a persistent cart and wishlist with a fully responsive UI.",
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB"],
      demo: "https://e-commerce-website-j16k.vercel.app/",
      github: "https://github.com/omarashrafayad/E-commerce-website",
      icon: ShoppingBag,
      mockup: (
        <div className="w-full h-full bg-gradient-to-tr from-violet-600/20 to-indigo-600/20 relative flex items-center justify-center overflow-hidden">
          <div className="w-[85%] h-[80%] rounded-t-xl bg-card border border-border shadow-2xl flex flex-col overflow-hidden relative top-4">
            <div className="h-6 border-b border-border bg-muted/30 px-3 flex items-center gap-1.5 shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            </div>
            <div className="p-3 flex-grow flex flex-col gap-2 font-mono text-[9px] overflow-hidden select-none">
              <div className="flex justify-between items-center border-b border-border pb-1">
                <span className="font-bold text-[10px] text-primary">⚡ SHOP</span>
                <span className="px-2 py-0.5 rounded-md bg-violet-500/10 text-violet-500 font-bold flex items-center gap-1">🛒 3</span>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-1">
                <div className="border border-border rounded-lg p-1.5 flex flex-col gap-1.5 bg-card">
                  <div className="w-full h-10 rounded-md bg-secondary/80 flex items-center justify-center text-xs">👟</div>
                  <div className="h-2 w-10 bg-muted-foreground/30 rounded" />
                  <div className="flex justify-between items-center">
                    <span className="text-violet-500 font-bold">$99</span>
                    <span className="text-[7px] text-emerald-500 font-bold">In Stock</span>
                  </div>
                </div>
                <div className="border border-border rounded-lg p-1.5 flex flex-col gap-1.5 bg-card">
                  <div className="w-full h-10 rounded-md bg-secondary/80 flex items-center justify-center text-xs">🎧</div>
                  <div className="h-2 w-10 bg-muted-foreground/30 rounded" />
                  <div className="flex justify-between items-center">
                    <span className="text-violet-500 font-bold">$149</span>
                    <span className="text-[7px] text-emerald-500 font-bold">In Stock</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "LMS Platform",
      category: "Learning Management System",
      description: "A full-featured LMS enabling instructors to create, manage, and publish online courses. Features highly optimized dashboards and a responsive UI that increases student engagement and workflow efficiency.",
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "React Query", "Zustand"],
      demo: "https://lms-website-r361.vercel.app/en",
      github: "https://github.com/omarashrafayad/Lms-website",
      icon: GraduationCap,
      mockup: (
        <div className="w-full h-full bg-gradient-to-tr from-cyan-600/20 to-teal-600/20 relative flex items-center justify-center overflow-hidden">
          <div className="w-[85%] h-[80%] rounded-t-xl bg-card border border-border shadow-2xl flex flex-col overflow-hidden relative top-4">
            <div className="h-6 border-b border-border bg-muted/30 px-3 flex items-center gap-1.5 shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            </div>
            <div className="p-3 flex-grow flex flex-col gap-2 font-mono text-[9px] overflow-hidden select-none">
              <div className="flex justify-between items-center border-b border-border pb-1">
                <span className="font-bold text-[10px] text-cyan-600 dark:text-cyan-400">📚 LMS Dashboard</span>
                <span className="text-[8px] text-muted-foreground">Welcome back, Student</span>
              </div>
              <div className="flex gap-2.5 mt-1 items-center">
                <div className="w-14 h-14 rounded-full border-4 border-cyan-500/20 border-t-cyan-500 flex items-center justify-center font-bold text-[10px] text-cyan-500 shrink-0">78%</div>
                <div className="flex flex-col gap-1.5 flex-grow">
                  <div className="h-3 w-full bg-secondary rounded flex items-center px-1 text-[7px] font-bold text-foreground">React Patterns Course</div>
                  <div className="h-2 w-16 bg-muted-foreground/30 rounded" />
                  <div className="h-1.5 w-full bg-secondary/80 rounded-full overflow-hidden">
                    <div className="h-full bg-cyan-500 w-[78%]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "School Admission Dashboard",
      category: "Admin Portal",
      description: "An administrative dashboard for managing students, teachers, events, and financial records. Employs Redux state management, Firebase authentication, Google sign-in, and a customizable dark/light mode toggle.",
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "Redux", "Firebase"],
      demo: "https://school-admission-eta.vercel.app/",
      github: "https://github.com/omarashrafayad/School_Admission",
      icon: School,
      mockup: (
        <div className="w-full h-full bg-gradient-to-tr from-amber-600/20 to-rose-600/20 relative flex items-center justify-center overflow-hidden">
          <div className="w-[85%] h-[80%] rounded-t-xl bg-card border border-border shadow-2xl flex flex-col overflow-hidden relative top-4">
            <div className="h-6 border-b border-border bg-muted/30 px-3 flex items-center gap-1.5 shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            </div>
            <div className="p-3 flex-grow flex flex-col gap-2 font-mono text-[9px] overflow-hidden select-none">
              <div className="flex justify-between items-center border-b border-border pb-1">
                <span className="font-bold text-[10px] text-amber-500">🏫 School Manager</span>
                <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-500 font-bold text-[7px]">SYSTEM OK</span>
              </div>
              <div className="grid grid-cols-3 gap-1.5 mt-1">
                <div className="bg-secondary/70 p-1 rounded border border-border/50 text-center">
                  <div className="text-[10px] font-bold text-amber-500">1,240</div>
                  <div className="text-[6px] text-muted-foreground">Students</div>
                </div>
                <div className="bg-secondary/70 p-1 rounded border border-border/50 text-center">
                  <div className="text-[10px] font-bold text-violet-500">84</div>
                  <div className="text-[6px] text-muted-foreground">Teachers</div>
                </div>
                <div className="bg-secondary/70 p-1 rounded border border-border/50 text-center">
                  <div className="text-[10px] font-bold text-rose-500">98%</div>
                  <div className="text-[6px] text-muted-foreground">Admission</div>
                </div>
              </div>
              <div className="mt-1 h-8 rounded border border-border bg-card p-1 text-[7px] text-muted-foreground flex flex-col gap-1 overflow-hidden">
                <div className="flex justify-between text-foreground">
                  <span>Ahmed Aly</span>
                  <span className="text-emerald-500">Approved</span>
                </div>
                <div className="flex justify-between">
                  <span>Sarah Omar</span>
                  <span className="text-amber-500">Pending</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ),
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

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 70, damping: 14 } },
  };

  return (
    <section id="projects" className="py-20 relative w-full overflow-hidden border-t border-border/40 bg-card/10">
      {/* Decorative Blob */}
      <div className="blob bg-violet-600 w-[300px] h-[300px] top-[25%] left-[5%]" />
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Title */}
        <div className="text-center flex flex-col items-center gap-3 mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Featured{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600 dark:from-violet-400 dark:to-indigo-300">
              Projects
            </span>
          </h2>
          <div className="h-1 w-12 bg-primary rounded-full" />
          <p className="text-sm sm:text-base text-muted-foreground max-w-lg">
            A handpicked collection of applications built with high standards of performance, responsive UI, and state management.
          </p>
        </div>

        {/* Projects Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, idx) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={idx}
                variants={cardVariants}
                className="group rounded-3xl border border-border/50 bg-card/65 backdrop-blur-md overflow-hidden hover:border-primary/30 hover:shadow-2xl active:scale-[0.99] transition-all duration-300 flex flex-col h-full"
              >
                {/* Custom Stylized Tech Mockup Header */}
                <div className="relative h-48 border-b border-border/40 bg-secondary/30">
                  {project.mockup}
                  {/* Category floating badge */}
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full border border-border/50 bg-card/85 backdrop-blur-md text-[10px] font-bold text-foreground/90 font-mono shadow-sm flex items-center gap-1.5">
                    <Icon className="w-3.5 h-3.5 text-primary" />
                    {project.category}
                  </div>
                </div>

                {/* Info and Content */}
                <div className="p-6 md:p-8 flex flex-col flex-grow gap-4">
                  {/* Title */}
                  <h3 className="font-extrabold text-xl text-foreground group-hover:text-primary transition-colors flex items-center gap-2">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground leading-relaxed flex-grow font-sans">
                    {project.description}
                  </p>

                  {/* Technology Pills */}
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {project.tech.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded-lg border border-border/40 bg-secondary/40 text-[10px] font-bold font-mono text-muted-foreground group-hover:text-foreground group-hover:border-primary/20 transition-all"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Card Actions Links */}
                  <div className="flex items-center gap-4 border-t border-border/30 pt-5 mt-3 select-none">
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-xs hover:opacity-90 active:scale-95 transition-all text-center flex items-center justify-center gap-1.5 shadow-md shadow-primary/10 cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Live Demo
                    </a>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 px-4 py-2.5 rounded-xl border border-border bg-card/50 hover:bg-secondary text-foreground font-semibold text-xs active:scale-95 transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Github className="w-3.5 h-3.5" />
                      Repository
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
