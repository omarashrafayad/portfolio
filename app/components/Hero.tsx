"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ArrowUpRight, Sparkles } from "lucide-react";
import { GithubIcon as Github, LinkedinIcon as Linkedin } from "./Icons";

export default function Hero() {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    
    // Rotate relative to position (max 15 degrees)
    const factorX = 15 / (box.height / 2);
    const factorY = 15 / (box.width / 2);
    
    setRotate({
      x: -y * factorX,
      y: x * factorY,
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotate({ x: 0, y: 0 });
  };

  return (
    <section
      id="about"
      className="relative min-h-screen w-full flex items-center justify-center pt-24 pb-16 overflow-hidden grid-bg"
    >
      {/* Decorative Blob Backgrounds */}
      <div className="blob bg-violet-600 w-[300px] h-[300px] top-[15%] left-[5%]" />
      <div className="blob bg-emerald-600 w-[250px] h-[250px] bottom-[10%] right-[10%]" />

      <div className="max-w-6xl w-full mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Text Section */}
        <div className="lg:col-span-7 flex flex-col gap-6 text-center lg:text-left">
          {/* Greeting Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="self-center lg:self-start inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-mono font-bold tracking-wider uppercase"
          >
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            Available for Opportunities
          </motion.div>

          {/* Name & Title */}
          <div className="flex flex-col gap-3">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight"
            >
              Hi, I'm{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600 dark:from-violet-400 dark:to-indigo-300 glow-text">
                Omar Ayad
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg sm:text-xl font-medium text-muted-foreground leading-relaxed"
            >
              Frontend Developer – React, Next.js, TypeScript
            </motion.p>
          </div>

          {/* Professional Summary */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-base text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed font-sans"
          >
            I specialize in building fast, scalable, and modern web applications with React, Next.js, and TypeScript. I am passionate about creating clean, responsive user interfaces with strong attention to performance and user experience.
          </motion.p>

          {/* Info Details Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap justify-center lg:justify-start gap-4 text-xs font-mono text-muted-foreground mt-2"
          >
            <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-border bg-card/45 backdrop-blur-sm">
              <MapPin className="w-3.5 h-3.5 text-violet-500" />
              Egypt, Cairo
            </div>
            <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-border bg-card/45 backdrop-blur-sm">
              <Phone className="w-3.5 h-3.5 text-indigo-500" />
              +20 01013102794
            </div>
          </motion.div>

          {/* Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mt-4"
          >
            <a
              href="#projects"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:opacity-95 shadow-lg shadow-primary/20 hover:shadow-primary/35 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              View Projects
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full border border-border bg-card/60 hover:bg-secondary text-foreground font-semibold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              Contact Me
            </a>
          </motion.div>

          {/* Social Icons Link List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex justify-center lg:justify-start items-center gap-4 mt-6"
          >
            <a
              href="https://github.com/omarashrafayad"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-border bg-card/50 text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/5 active:scale-95 transition-all shadow-sm"
              aria-label="GitHub Profile"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/omar-ayad-36884a323/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-border bg-card/50 text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/5 active:scale-95 transition-all shadow-sm"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="mailto:omar.ayad3040@gmail.com"
              className="p-3 rounded-full border border-border bg-card/50 text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/5 active:scale-95 transition-all shadow-sm"
              aria-label="Email Address"
            >
              <Mail className="w-5 h-5" />
            </a>
          </motion.div>
        </div>

        {/* 3D Profile Card Section */}
        <div className="lg:col-span-5 flex items-center justify-center relative">
          {/* Decorative rotating accent circle */}
          <div className="absolute w-[360px] h-[360px] rounded-full border border-dashed border-primary/20 animate-[spin_40s_linear_infinite] hidden md:block" />
          <div className="absolute w-[440px] h-[440px] rounded-full border border-dashed border-muted-foreground/10 animate-[spin_60s_linear_infinite_reverse] hidden md:block" />

          {/* Mouse tilted container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onMouseEnter={() => setIsHovered(true)}
            style={{
              transform: isHovered
                ? `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) scale3d(1.03, 1.03, 1.03)`
                : "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
              transition: isHovered ? "none" : "transform 0.5s ease",
            }}
            className="relative w-[280px] sm:w-[320px] h-[380px] sm:h-[420px] rounded-3xl overflow-hidden glass p-3 border border-border/80 shadow-2xl cursor-grab active:cursor-grabbing flex items-center justify-center"
          >
            {/* Background pattern inside profile frame */}
            <div className="absolute inset-2 bg-gradient-to-tr from-violet-600/10 via-transparent to-indigo-600/10 rounded-2xl z-0" />
            
            {/* The User Image Frame */}
            <div className="relative w-full h-full rounded-2xl overflow-hidden z-10 bg-zinc-100 dark:bg-zinc-900 border border-border/50">
              <Image
                src="/omar.jpg"
                alt="Omar Ashraf Ayad"
                fill
                priority
                className="object-cover object-top transition-transform duration-500 scale-105 hover:scale-110"
                sizes="(max-width: 768px) 280px, 320px"
              />
            </div>

            {/* Glowing border overlays when hovered */}
            <div
              className={`absolute inset-0 rounded-3xl border border-primary/40 pointer-events-none transition-opacity duration-300 ${
                isHovered ? "opacity-100" : "opacity-0"
              }`}
            />
          </motion.div>

          {/* Floating tech element badges for visual depth */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-10 -left-6 z-20 px-3 py-1.5 rounded-xl glass border border-border shadow-md flex items-center gap-2 text-xs font-mono font-bold text-foreground"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            React
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute bottom-12 -right-6 z-20 px-3 py-1.5 rounded-xl glass border border-border shadow-md flex items-center gap-2 text-xs font-mono font-bold text-foreground"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-pulse" />
            Next.js
          </motion.div>

          <motion.div
            animate={{ x: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute top-1/2 -translate-y-1/2 -right-10 z-20 px-3 py-1.5 rounded-xl glass border border-border shadow-md flex items-center gap-2 text-xs font-mono font-bold text-foreground hidden sm:flex"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse" />
            TypeScript
          </motion.div>
        </div>
      </div>
    </section>
  );
}
