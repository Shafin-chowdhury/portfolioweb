"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, BookOpen, Sparkles, MoveRight } from "lucide-react";

// Add this CSS to your global.css or as a style tag to remove that "line"
const hideScrollbar = {
  msOverflowStyle: 'none',
  scrollbarWidth: 'none',
  WebkitScrollbar: 'none',
} as React.CSSProperties;

const publications = [
  {
    title: "AI in Medical Diagnosis",
    publisher: "Dev.to /Medium",
    date: "JAN 2026",
    link: "https://medium.com/@shafinchowdhury2001/early-detection-of-thalassemia-688d1203a677",
    desc: "A deep dive into early detection of Thalassemia using Green King Index, Mentizer Index."
  },
  {
    title: "Technology Upgration",
    publisher: "Dev.to / Medium",
    date: "JAN 2024",
    link: "https://medium.com/@shafinchowdhury2001/is-vite-faster-than-the-traditional-react-app-aadb4adfe48c",
    desc: "Analyzing Vite Features and performance optimization in high-traffic React applications."
  }
];

const certifications = [
  { name: "Humanitarian Project Exhibition", issuer: "IEEE & SympSIST", image: "/certs/certs1.jpeg", link: "#" },
  { name: "Industrial Attachment - React JS", issuer: "European IT Institute", image: "/certs/certs2.jpeg", link: "#" },
  { name: "Day Camp Completion", issuer: "Scout", image: "/certs/certs3.jpeg", link: "#" },
  { name: "Jota Joti Jamboree", issuer: "ScoutLink Headquater", image: "/certs/certs4.jpeg", link: "#" }
];

export default function Publications() {
  const [activeTab, setActiveTab] = useState("pubs");

  return (
    <section className="h-screen w-full bg-[#bc8f8f] text-[#2d1b1b] relative overflow-hidden flex flex-col p-6 md:p-12">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,#e5b3b3_0%,#bc8f8f_100%)] z-0" />
      <div className="absolute inset-0 opacity-[0.08] pointer-events-none z-50 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col h-full">
        {/* Header */}
        <header className="flex justify-between items-center mb-10 shrink-0">
          <Link href="/" className="group inline-flex items-center gap-2 text-[#4a1a2c] font-black uppercase text-[10px] tracking-[0.3em] hover:text-white transition-all">
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> 
            Back to Home
          </Link>
          <div className="flex items-center gap-3 text-white/60">
            <Sparkles size={16} />
            <span className="font-black uppercase text-[10px] tracking-[0.4em]">Portfolio v2.0</span>
          </div>
        </header>

        {/* Title */}
        <div className="mb-10 shrink-0 text-center md:text-left">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.85] text-[#4a1a2c]">
            The <br /> <span className="text-white/90">Archive</span>
          </h1>
        </div>

        {/* Tab Switcher */}
        <div className="flex p-1 bg-black/10 backdrop-blur-md rounded-2xl w-fit mb-12 shrink-0 border border-white/10 self-center md:self-start">
          <button 
            onClick={() => setActiveTab('pubs')}
            className={`px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'pubs' ? 'bg-white text-[#bc8f8f] shadow-lg' : 'text-white/70 hover:text-white'}`}
          >
            Publications
          </button>
          <button 
            onClick={() => setActiveTab('certs')}
            className={`px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'certs' ? 'bg-white text-[#bc8f8f] shadow-lg' : 'text-white/70 hover:text-white'}`}
          >
            Certifications
          </button>
        </div>

        {/* Content Area - Line Removed Here */}
        <div 
          className="flex-1 overflow-y-auto" 
          style={{ 
            msOverflowStyle: 'none', 
            scrollbarWidth: 'none',
          }}
        >
          {/* Internal wrapper to ensure Webkit scrollbar is hidden */}
          <style jsx>{`
            div::-webkit-scrollbar {
              display: none;
            }
          `}</style>
          
          <AnimatePresence mode="wait">
            {activeTab === 'pubs' ? (
              <motion.div 
                key="pubs" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-10"
              >
                {publications.map((item, idx) => (
                  <a key={idx} href={item.link} target="_blank" rel="noopener noreferrer" className="group relative bg-white/20 backdrop-blur-lg border border-white/20 p-8 rounded-[2.5rem] hover:bg-white/30 transition-all shadow-xl hover:shadow-2xl">
                    <div className="flex justify-between items-start mb-6">
                      <div className="p-3 bg-[#4a1a2c] text-[#bc8f8f] rounded-2xl">
                        <BookOpen size={20} />
                      </div>
                      <span className="text-[10px] font-black tracking-widest text-[#4a1a2c] opacity-60">{item.date}</span>
                    </div>
                    <h3 className="text-2xl font-black uppercase mb-3 text-[#4a1a2c] leading-tight">{item.title}</h3>
                    <p className="text-sm text-[#4a1a2c]/80 leading-relaxed mb-6 font-medium italic">{item.desc}</p>
                    <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[#4a1a2c]">
                      Read Story <MoveRight size={14} className="group-hover:translate-x-2 transition-transform" />
                    </div>
                  </a>
                ))}
              </motion.div>
            ) : (
              <motion.div 
                key="certs" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pb-10"
              >
                {certifications.map((cert, idx) => (
                  <div key={idx} className="group bg-white/15 backdrop-blur-sm border border-white/20 p-4 rounded-[2rem] hover:bg-white/25 transition-all flex flex-col shadow-lg hover:shadow-[#4a1a2c]/20">
                    <div className="relative aspect-[4/3] w-full mb-5 rounded-2xl overflow-hidden shadow-md bg-black/5">
                      <Image 
                        src={cert.image} 
                        alt={cert.name} 
                        fill 
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    </div>
                    <div className="px-1 pb-2 flex-1 flex flex-col">
                      <h4 className="text-[11px] font-black uppercase text-[#4a1a2c] mb-1 leading-tight">{cert.name}</h4>
                      <p className="text-[9px] font-bold text-[#4a1a2c]/60 uppercase tracking-tighter mb-4">{cert.issuer}</p>
                      <button className="mt-auto block w-full text-center py-3 bg-[#4a1a2c] text-[#bc8f8f] rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-white hover:text-[#4a1a2c] transition-all shadow-md">
                        VIEW DOCUMENT
                      </button>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}