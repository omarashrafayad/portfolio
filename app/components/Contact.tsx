"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";
import { GithubIcon as Github, LinkedinIcon as Linkedin } from "./Icons";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus("sending");
    // Simulate API request send
    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
      // Reset success status after a delay
      setTimeout(() => {
        setStatus("idle");
      }, 4000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="py-20 relative w-full overflow-hidden">
      {/* Decorative Blob */}
      <div className="blob bg-emerald-600 w-[280px] h-[280px] bottom-[10%] right-[5%]" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Title */}
        <div className="text-center flex flex-col items-center gap-3 mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Let&apos;s{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600 dark:from-violet-400 dark:to-indigo-300">
              Connect
            </span>
          </h2>
          <div className="h-1 w-12 bg-primary rounded-full" />
          <p className="text-sm sm:text-base text-muted-foreground max-w-lg">
            Have a project in mind, a job opportunity, or just want to chat? Shoot me a message!
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Info Details Section */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-6">
              <h3 className="text-2xl font-bold text-foreground">Contact Details</h3>
              <p className="text-sm text-muted-foreground leading-relaxed font-sans">
                Feel free to reach out via email, phone, or LinkedIn. I am based in Cairo, Egypt, but open to remote opportunities worldwide.
              </p>

              {/* Info Items List */}
              <div className="flex flex-col gap-5 mt-4">
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-2xl border border-border bg-card/65 flex items-center justify-center text-primary group-hover:border-primary/45 transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs text-muted-foreground font-mono">Email Address</span>
                    <a href="mailto:omar.ayad3040@gmail.com" className="text-sm sm:text-base font-semibold text-foreground hover:text-primary transition-colors">
                      omar.ayad3040@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-2xl border border-border bg-card/65 flex items-center justify-center text-primary group-hover:border-primary/45 transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs text-muted-foreground font-mono">Phone Number</span>
                    <a href="tel:+2001013102794" className="text-sm sm:text-base font-semibold text-foreground hover:text-primary transition-colors">
                      +20 01013102794
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-2xl border border-border bg-card/65 flex items-center justify-center text-primary group-hover:border-primary/45 transition-colors">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs text-muted-foreground font-mono">Location</span>
                    <span className="text-sm sm:text-base font-semibold text-foreground">
                      Egypt, Cairo
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Socials Connection */}
            <div className="flex flex-col gap-4 mt-4 lg:mt-0">
              <h4 className="text-sm font-bold tracking-widest uppercase text-muted-foreground font-mono">Follow Me</h4>
              <div className="flex items-center gap-4">
                <a
                  href="https://github.com/omarashrafayad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border bg-card/50 hover:bg-secondary text-sm font-semibold text-muted-foreground hover:text-foreground transition-all shadow-sm active:scale-95 cursor-pointer"
                >
                  <Github className="w-4 h-4" />
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/omar-ayad-36884a323/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border bg-card/50 hover:bg-secondary text-sm font-semibold text-muted-foreground hover:text-foreground transition-all shadow-sm active:scale-95 cursor-pointer"
                >
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Message Form Section */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-border/50 bg-card/65 backdrop-blur-md p-6 sm:p-8 md:p-10 shadow-xl relative">
              <h3 className="text-xl font-bold text-foreground mb-6">Send a Message</h3>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-xs font-mono text-muted-foreground">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your name"
                    className="px-4 py-3 rounded-xl border border-border bg-background/50 text-foreground text-sm font-sans focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all placeholder:text-muted-foreground/45"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-xs font-mono text-muted-foreground">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="name@example.com"
                    className="px-4 py-3 rounded-xl border border-border bg-background/50 text-foreground text-sm font-sans focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all placeholder:text-muted-foreground/45"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-xs font-mono text-muted-foreground">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Tell me about your project..."
                    className="px-4 py-3 rounded-xl border border-border bg-background/50 text-foreground text-sm font-sans focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none placeholder:text-muted-foreground/45"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending" || status === "success"}
                  className="w-full py-3.5 mt-2 rounded-xl bg-primary text-primary-foreground font-bold text-sm hover:opacity-90 active:scale-[0.98] shadow-md shadow-primary/10 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none"
                >
                  {status === "sending" ? (
                    <>
                      <span className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                      Sending Message...
                    </>
                  ) : status === "success" ? (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      Message Sent!
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </button>
              </form>

              {/* Status Success Banner */}
              <AnimatePresence>
                {status === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute inset-0 rounded-3xl bg-background/95 backdrop-blur-md flex flex-col items-center justify-center text-center p-6 sm:p-8"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 100, damping: 10 }}
                      className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center justify-center mb-4"
                    >
                      <CheckCircle className="w-8 h-8" />
                    </motion.div>
                    <h4 className="text-xl font-bold text-foreground mb-2">Thank You!</h4>
                    <p className="text-sm text-muted-foreground max-w-xs leading-relaxed font-sans">
                      Your message has been sent successfully. I will get back to you as soon as possible.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
