
"use client";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { SiMedium } from "react-icons/si";
import {
  Github,
  Linkedin,
  Phone,
  MessageSquare,
  Cpu,
  ChevronDown,
  Instagram,
  Mail,
} from "lucide-react";

export default function Hero() {
  const [particles, setParticles] = useState<
    { left: string; top: string; delay: number }[]
  >([]);

  useEffect(() => {
    const generated = [...Array(15)].map(() => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: Math.random() * 5,
    }));
    setParticles(generated);
  }, []);

  const copyEmail = () => {
    navigator.clipboard.writeText("shafin.ch99@gmail.com");
    alert("Email copied to clipboard!");
  };

  const socialLinks = [
    { icon: <Github size={18} />, label: "GitHub", href: "https://github.com/shafin-chowdhury", color: "#f5f5dc" },
    { icon: <Linkedin size={18} />, label: "LinkedIn", href: "https://www.linkedin.com/in/shafin-chowdhuryli/", color: "#839958" },
    { icon: <SiMedium size={18} />, label: "Medium", href: "https://medium.com/@shafinchowdhury2001", color: "#f5f5dc" },
    { icon: <Instagram size={18} />, label: "Instagram", href: "https://www.instagram.com/_shafin_chowdhury/", color: "#bc8f8f" },
    { icon: <Mail size={18} />, label: "Email", href: "mailto:shafinchowdhury2001@gmail.com", color: "#839958" },
    { icon: <Phone size={18} />, label: "Call", href: "tel:+8801615859602", color: "#839958" },
  ];

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#002b24] min-h-screen flex flex-col items-center justify-center pt-20 md:pt-24"
    >
      {/* Background Glow */}
      <div className="absolute -top-20 -left-20 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-[#839958]/10 rounded-full blur-[80px] md:blur-[120px] pointer-events-none" />

      {/* Fireflies */}
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-[#f5f5dc]/30 rounded-full z-0"
          animate={{ y: [0, -120, 0], opacity: [0, 0.8, 0] }}
          transition={{ duration: 6 + Math.random() * 4, repeat: Infinity, delay: p.delay }}
          style={{ left: p.left, top: p.top }}
        />
      ))}

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10 w-full">

        {/* ================= INTRO (FIRST ON MOBILE) ================= */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left order-1"
        >
          <div className="inline-block px-4 py-1 rounded-full bg-[#839958]/10 text-[#839958] font-bold text-[10px] uppercase tracking-[0.2em] mb-6 border border-[#839958]/20">
            ● Available for Professional Discussion
          </div>

          <h4 className="text-[#f5f5dc]/80 text-lg md:text-xl font-medium mb-1">
            Hello, I am
          </h4>
          <h3 className="text-[#839958] text-2xl md:text-3xl font-bold mb-4">
            Shafin Chowdhury
          </h3>

          <h1 className="text-5xl md:text-7xl xl:text-8xl font-black text-white leading-[0.9] tracking-tighter mb-6">
            MERN <br />
            <span className="text-[#839958]">DEVELOPER</span>
          </h1>

          <p className="text-[#f5f5dc]/60 max-w-lg mx-auto lg:mx-0 text-base md:text-lg leading-relaxed mb-8">
            Specializing in high-performance web applications. I architect robust
            backends and craft pixel-perfect frontends using{" "}
            <span className="text-[#839958] font-bold">
              MongoDB, Express, Next JS, React, and Node.js
            </span>.
          </p>

          <motion.a
            href="mailto:shafinchowdhury2001@gmail.com"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-[#839958] text-[#0a3328] px-12 py-4 rounded-2xl font-black text-lg shadow-2xl shadow-[#839958]/20"
          >
            Hire Me
          </motion.a>
        </motion.div>

        {/* ================= DIRECT CHANNELS (SECOND ON MOBILE) ================= */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex justify-center order-2 mt-10 lg:mt-0"
        >
          <div className="absolute inset-0 bg-[#839958]/20 rounded-[3rem] blur-3xl opacity-20" />

          <div className="relative w-full max-w-[340px] md:max-w-md bg-[#0a3328]/60 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] md:rounded-[3.5rem] p-6 md:p-10 shadow-3xl">
            <div className="flex justify-between items-center mb-8">
              <div>
                <p className="text-[#839958] font-black text-[10px] uppercase tracking-[0.3em]">
                  Direct Channels
                </p>
                <div className="h-[2px] w-8 bg-[#839958]" />
              </div>
              <Cpu className="text-[#f5f5dc]/30" size={20} />
            </div>

            <div className="grid grid-cols-2 gap-3">
              {socialLinks.map((item, idx) => (
                <motion.a
                  key={idx}
                  href={item.href}
                  target="_blank"
                  whileHover={{ y: -3 }}
                  className="flex items-center gap-3 p-3 rounded-xl border border-white/5 bg-white/5"
                >
                  <div style={{ color: item.color }}>{item.icon}</div>
                  <span className="text-[#f5f5dc]/80 text-[11px] font-bold">
                    {item.label}
                  </span>
                </motion.a>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
              <button
                onClick={copyEmail}
                className="text-[10px] font-mono text-[#839958] uppercase tracking-widest hover:underline"
              >
                shafinchowdhury2001@gmail.com
              </button>
              <div className="flex gap-1.5">
                <motion.div
                  animate={{ opacity: [0.2, 1, 0.2] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className="w-1.5 h-1.5 rounded-full bg-[#839958]"
                />
                <div className="w-1.5 h-1.5 rounded-full bg-[#839958]/20" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="hidden md:flex absolute bottom-6 w-full flex-col items-center"
      >
        <ChevronDown size={20} className="text-[#839958]/40" />
      </motion.div>
    </section>
  );
}
