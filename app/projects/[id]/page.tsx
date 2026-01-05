"use client";
import { use } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Globe, Github, Layers, Sparkles } from "lucide-react";

// DATA CENTRAL
const projectsData: Record<string, any> = {
  "1": { title: "Shophomore", description: "Shophomore, a modern e-commerce platform that makes online shopping simple and exciting!\n🚀 Dynamic Product Display\n🛒 Interactive Shopping Experience\n🌟 Famous Author Highlights\n🌐 Responsive Design\n📜 React Router Integration", stack: ["React Js", "MongoDB", "API", "Redux", "Tailwind"], live: "https://shophomore.netlify.app/", github: "https://github.com/Shafin-chowdhury/Shophomore", images: ["/projects/Project1.png"] },
  "2": { title: "Event Radar", description: "A modern, full-stack event management platform built with Next.js 15.\n📅 Discover Local Events\n🎟️ Secure Ticket Booking\n📑 Digital PDF Receipts\n📊 Admin Revenue Analytics", stack: ["Next.js", "Tailwind CSS", "Mongo DB", "Node JS", "Next Auth"], live: "https://event-radar-zeta.vercel.app/", github: "https://github.com/Shafin-chowdhury/Event_Radar", images: ["/projects/Project2.png"] },
  "3": { title: "Jibon AI", description: "An AI-powered screening platform for the early detection of Thalassemia.\n🧠 AI Prediction Engine\n🧬 Clinical Index Calculation\n📑 High-Fidelity Reports\n🏥 Medical Screening UI", stack: ["Python", "Next.js", "Tailwind CSS", "Framer Motion", "Scikit-Learn"], live: "https://jibonpyn.netlify.app/", github: "https://github.com/Shafin-chowdhury/jibon", images: ["/projects/Project3.png"] },
  "4": { title: "Airbnb Clone", description: "A pixel-perfect replication of the Airbnb experience optimized for all devices.\n🏠 Dynamic Property Listings\n🔍 Advanced Search Header\n📱 Fully Responsive UI\n✨ Smooth Scroll Animations", stack: ["Next.js", "Tailwind CSS", "React Router", "Framer Motion"], live: "https://airbnb-clone-seven-ivory.vercel.app/", github: "https://github.com/Shafin-chowdhury/Airbnb_Clone", images: ["/projects/Project4.png"] },
  "5": { title: "Aware Travel", description: "Curated destination discovery platform designed for the modern wanderlust.\n🌍 Destination Discovery\n📸 High-Impact Galleries\n🗓️ Detailed Day Itineraries\n🏷️ Smart Category Filtering", stack: ["React", "Tailwind CSS", "Typescript", "Node JS"], live: "https://aware-traveltour.netlify.app/", github: "https://github.com/Shafin-chowdhury/Aware", images: ["/projects/Project5.png"] },
  "6": { title: "Glocal Rent", description: "Premium vehicle rental system bridging global standards with local access.\n🚗 Dynamic Fleet Showroom\n🛠️ Detailed Engine Specs\n📅 Real-time Availability\n💎 Luxury & SUV Categories", stack: ["React", "Tailwind CSS", "Typescript", "Vite"], live: "https://shafin-chowdhury.github.io/Glocal_Rent_A_Car/", github: "https://github.com/Shafin-chowdhury/Glocal_Rent_A_Car", images: ["/projects/Project6.png"] }
};

export default function ProjectDetails({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const project = projectsData[resolvedParams.id];

  if (!project) return (
    <div className="h-screen bg-[#002b24] flex items-center justify-center text-[#f5f5dc]">
      <Link href="/" className="text-[#839958] underline">Return Home</Link>
    </div>
  );

  return (
    <main className="min-h-screen w-full bg-[#002b24] text-[#f5f5dc] relative flex flex-col p-6 md:p-12 overflow-x-hidden">
      {/* Background Decor - Fixed to prevent movement on scroll */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_30%_30%,#0a3d35_0%,#002b24_100%)] z-0" />
      <div className="fixed inset-0 opacity-[0.03] pointer-events-none z-50 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col h-full">
        {/* Header */}
        <Link href="/" className="group inline-flex items-center gap-2 text-[#839958] font-black uppercase text-[10px] tracking-[0.3em] mb-8 hover:text-white transition-all w-fit">
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Back
        </Link>

        {/* Layout Grid */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start pb-12">
          
          {/* LEFT: Visual Preview & Stack */}
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col gap-6">
            <div className="aspect-video bg-white/5 border border-white/10 rounded-[2.5rem] overflow-hidden relative shadow-2xl">
               <Image 
                 src={project.images[0]} 
                 alt={project.title} 
                 fill 
                 className="object-cover object-top" 
                 priority
               />
            </div>

            <div className="space-y-4 border-t border-white/10 pt-6">
              <h5 className="flex items-center gap-2 text-[#839958] text-[9px] font-black uppercase tracking-[0.4em]">
                <Layers size={12}/> Engineering Stack
              </h5>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech: string) => (
                  <span key={tech} className="px-3 py-1.5 bg-white/5 border border-white/5 rounded-lg text-[9px] font-bold uppercase tracking-widest text-[#f5f5dc]">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* RIGHT: High-Information Panel */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col">
            <div className="flex items-center gap-3 text-[#839958] mb-4">
               <Sparkles size={18} className="animate-pulse" />
               <span className="font-black uppercase text-[9px] tracking-[0.4em]">Case Study</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-6 leading-tight uppercase">
              {project.title.split(' ')[0]} <span className="text-[#839958]">{project.title.split(' ').slice(1).join(' ')}</span>
            </h1>
            
            <p className="text-sm md:text-base text-white/70 leading-relaxed mb-6 border-l-2 border-[#839958] pl-4 italic">
              {project.description.split('\n')[0]}
            </p>

            {/* Feature Grid - No scroll needed on mobile, scrolls on desktop */}
            <div 
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 lg:max-h-[350px] lg:overflow-y-auto pr-2"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              <style jsx>{` div::-webkit-scrollbar { display: none; } `}</style>
              {project.description.split('\n').slice(1).filter((l:string) => l.trim() !== "").map((feature: string, i: number) => (
                <div key={i} className="bg-white/5 border border-white/5 p-4 rounded-2xl hover:border-[#839958]/30 transition-all">
                  <p className="text-[11px] font-bold text-[#f5f5dc]/70 leading-snug">
                    {feature.trim()}
                  </p>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-auto">
              <a href={project.live} target="_blank" rel="noopener noreferrer" 
                 className="flex-1 flex items-center justify-center gap-2 bg-[#839958] text-[#002b24] py-4 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-[#f5f5dc] transition-all shadow-lg">
                <Globe size={16} /> Live Project
              </a>
              <a href={project.github} target="_blank" rel="noopener noreferrer" 
                 className="flex-1 flex items-center justify-center gap-2 bg-white/5 border border-white/10 py-4 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-white/10 transition-all">
                <Github size={16} /> View Code
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}