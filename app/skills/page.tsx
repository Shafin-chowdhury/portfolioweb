"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Sparkles } from "lucide-react";
import { SiJavascript, SiRedux, SiPython, SiFirebase , SiReact, SiFigma, SiGithub, SiNextdotjs, SiNodedotjs, SiMongodb, SiTypescript, SiTailwindcss } from "react-icons/si";

const allSkills = [
  { name: "JavaScript", icon: <SiJavascript />, color: "#F7DF1E" },
  { name: "Python", icon: <SiPython />, color: "#3776AB" },
  { name: "React", icon: <SiReact />, color: "#61DAFB" },
  { name: "Redux", icon: <SiRedux  />, color: "#61DAFB" },
  { name: "Next.js", icon: <SiNextdotjs />, color: "#ffffff" },
  { name: "Node.js", icon: <SiNodedotjs />, color: "#339933" },
  { name: "MongoDB", icon: <SiMongodb />, color: "#47A248" },
  { name: "TypeScript", icon: <SiTypescript />, color: "#3178C6" },
  { name: "Tailwind", icon: <SiTailwindcss />, color: "#06B6D4" },
  { name: "Firebase", icon: <SiFirebase  />, color: "#FFA500" },
  { name: "Figma", icon: <SiFigma />, color: "#06B6D4" },
  { name: "Git & Github", icon: <SiGithub />, color: "#000000" },
];

const allServices = [
  { title: "Full-Stack Development", desc: "End-to-end web applications built with the MERN stack." },
  { title: "API Architecture", desc: "Design and implementation of secure, scalable RESTful APIs." },
  { title: "UI/UX Implementation", desc: "Translating complex designs into pixel-perfect, responsive code." },
  { title: "Database Optimization", desc: "Structuring MongoDB for high performance and data integrity." },
];

export default function FullServicesPage() {
  return (
    <main className="min-h-screen bg-[#002b24] relative overflow-hidden text-[#f5f5dc]">
      
      {/* --- PREMIUM GRADIENT BACKGROUND --- */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#0a3d35_0%,#002b24_100%)]" />
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#839958]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#839958]/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-8 py-20 relative z-10">
        <Link href="/" className="inline-flex items-center gap-2 font-black uppercase text-[10px] tracking-[0.3em] text-[#839958] hover:text-[#f5f5dc] transition-colors mb-16">
          <ArrowLeft size={14} /> Back to Identity
        </Link>

        {/* SECTION 1: FULL SKILLS */}
        <section className="mb-32">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-6xl md:text-7xl font-black tracking-tighter">
              FULL <br/> <span className="text-[#839958]">ARSENAL.</span>
            </h2>
            <Sparkles className="text-[#839958]/30 hidden md:block" size={40} />
          </div>

          <div className="grid grid-cols-3 md:grid-cols-4 gap-6">
            {allSkills.map((skill, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -8, backgroundColor: "rgba(131, 153, 88, 0.1)" }}
                className="p-10 bg-white/5 border border-white/10 rounded-[3rem] backdrop-blur-md flex flex-col items-center gap-6 transition-all duration-300 group"
              >
                <div 
                   className="text-5xl transition-transform duration-500 group-hover:scale-110" 
                   style={{ color: skill.color }}
                >
                  {skill.icon}
                </div>
                <span className="font-black uppercase text-[10px] tracking-[0.2em] opacity-60 group-hover:opacity-100">
                  {skill.name}
                </span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* SECTION 2: FULL SERVICES */}
        <section>
          <h2 className="text-6xl md:text-7xl font-black tracking-tighter mb-12 text-right">
            PROFESSIONAL <br/> <span className="text-[#839958]">OFFERINGS.</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {allServices.map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="group p-12 bg-white/[0.02] border border-white/10 rounded-[4rem] flex flex-col md:flex-row items-start gap-8 hover:border-[#839958]/30 transition-all duration-500"
              >
                <div className="w-16 h-16 bg-[#839958] rounded-[1.5rem] flex items-center justify-center text-[#002b24] shrink-0 shadow-lg shadow-[#839958]/20 group-hover:rotate-6 transition-transform">
                  <CheckCircle2 size={32} />
                </div>
                <div>
                  <h4 className="text-2xl font-black mb-4 uppercase tracking-tight group-hover:text-[#839958] transition-colors">
                    {service.title}
                  </h4>
                  <p className="text-[#f5f5dc]/50 leading-relaxed text-lg">
                    {service.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Subtle Footer Quote */}
        <footer className="mt-40 text-center">
           <div className="h-px w-20 bg-[#839958]/30 mx-auto mb-8" />
           <p className="text-[10px] uppercase tracking-[0.5em] text-[#839958]/60">
             Engineered with Precision & Passion
           </p>
        </footer>
      </div>
    </main>
  );
}