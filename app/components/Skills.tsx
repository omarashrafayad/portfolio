"use client";

import { motion } from "framer-motion";
import { Code2, Palette, ShieldAlert, CheckCircle2 } from "lucide-react";

export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend Core",
      icon: Code2,
      color: "from-cyan-500/20 to-blue-500/20 text-cyan-600 dark:text-cyan-400 border-cyan-500/20",
      skills: [
        { name: "React.js", level: "95%" },
        { name: "Next.js", level: "92%" },
        { name: "TypeScript", level: "90%" },
        { name: "JavaScript (ES6+)", level: "95%" },
        { name: "Component Architecture", level: "90%" },
        { name: "Custom Hooks", level: "92%" },
      ],
    },
    {
      title: "Styling & UI",
      icon: Palette,
      color: "from-pink-500/20 to-violet-500/20 text-pink-600 dark:text-pink-400 border-pink-500/20",
      skills: [
        { name: "Tailwind CSS", level: "95%" },
        { name: "shadcn/ui", level: "92%" },
        { name: "Responsive Design", level: "95%" },
        { name: "Sass (SCSS)", level: "85%" },
        { name: "HTML5 & CSS3", level: "95%" },
        { name: "Web Accessibility (A11y)", level: "85%" },
      ],
    },
    {
      title: "State & Data Flow",
      icon: ShieldAlert, // using as general status/data icon
      color: "from-amber-500/20 to-orange-500/20 text-amber-600 dark:text-amber-400 border-amber-500/20",
      skills: [
        { name: "Redux Toolkit", level: "88%" },
        { name: "Zustand", level: "90%" },
        { name: "TanStack Query", level: "92%" },
        { name: "React Hook Form", level: "90%" },
        { name: "Zod Schema Validation", level: "88%" },
        { name: "REST API Integration", level: "95%" },
      ],
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 80, damping: 12 } },
  };

  return (
    <section id="skills" className="py-20 relative w-full overflow-hidden border-t border-border/40 bg-card/15">
      {/* Background Blobs */}
      <div className="blob bg-indigo-600 w-[250px] h-[250px] top-[20%] right-[5%]" />
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Title */}
        <div className="text-center flex flex-col items-center gap-3 mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            My{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600 dark:from-violet-400 dark:to-indigo-300">
              Technical Arsenal
            </span>
          </h2>
          <div className="h-1 w-12 bg-primary rounded-full" />
          <p className="text-sm sm:text-base text-muted-foreground max-w-lg">
            Technologies and concepts I specialize in to build fast, responsive, and highly dynamic user interfaces.
          </p>
        </div>

        {/* Skills Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillCategories.map((category, idx) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={idx}
                variants={cardVariants}
                className="rounded-3xl border border-border/60 bg-card/65 backdrop-blur-md p-6 sm:p-8 hover:shadow-xl hover:border-primary/25 transition-all group flex flex-col h-full"
              >
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${category.color} border flex items-center justify-center shadow-inner`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">
                    {category.title}
                  </h3>
                </div>

                {/* Skills List */}
                <div className="flex flex-col gap-5 flex-grow">
                  {category.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium text-foreground flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-primary opacity-60" />
                          {skill.name}
                        </span>
                        <span className="font-mono text-xs text-muted-foreground">{skill.level}</span>
                      </div>
                      
                      {/* Interactive Progress Bar */}
                      <div className="w-full h-1.5 bg-secondary/80 rounded-full overflow-hidden border border-border/10">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: skill.level }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, delay: 0.2 + idx * 0.1 }}
                          className="h-full bg-gradient-to-r from-violet-600 to-indigo-500 rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
