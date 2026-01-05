"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, GraduationCap, BookOpen } from "lucide-react";

export default function AboutTeaser() {
  const education = [
    {
      type: "University",
      title: "B.Sc in Computer Science",
      institution: "Bangladesh University of Business and Technology",
      status: "2026",
      icon: <GraduationCap size={18} />,
    },
    {
      type: "Diploma",
      title: "Diploma in Engineering (DTNT)",
      institution: "Feni Computer Institute",
      status: "Completed",
      icon: <BookOpen size={18} />,
    }
  ];

  return (
    <section id="about" className="py-24 bg-[#bc8f8f] text-[#002b24]">
      <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-16 items-start">
        
        {/* LEFT: PERSONAL PHILOSOPHY */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }} 
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-sm font-black uppercase tracking-[0.4em] mb-4 opacity-70">01. The Narrative</h2>
          <h3 className="text-5xl md:text-6xl font-black mb-6 tracking-tighter leading-[0.9]">
            Architecting <br/> <span className="text-[#f5f5dc]">The Future.</span>
          </h3>
          <p className="text-lg leading-relaxed mb-6 font-medium">
            I am a MERN developer focused on the intersection of high-end aesthetics and robust engineering. 
            I don't just build websites; I architect digital identities that resonate with professional standards.
          </p>
          <p className="text-md opacity-80 leading-relaxed mb-10 italic border-l-2 border-[#002b24] pl-4">
            "My technical evolution is rooted in formal education and a relentless drive for architectural perfection."
          </p>
          
          <Link href="/skills" className="group flex items-center gap-3 font-bold uppercase text-xs tracking-[0.2em] border-b-2 border-[#002b24] pb-2 w-fit hover:gap-5 transition-all">
            Explore My Arsenal <ArrowRight size={16} />
          </Link>
        </motion.div>
        
        {/* RIGHT: EDUCATIONAL JOURNEY (Timeline) */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }} 
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative pl-8 border-l border-[#002b24]/20 space-y-12"
        >
          <h4 className="text-xs font-black uppercase tracking-widest opacity-60 mb-8">Academic Milestone</h4>

          {education.map((edu, index) => (
            <div key={index} className="relative">
              {/* Timeline Dot */}
              <div className="absolute -left-[41px] top-0 w-5 h-5 rounded-full bg-[#002b24] flex items-center justify-center text-[#bc8f8f] shadow-xl">
                {edu.icon}
              </div>
              
              <div className="bg-[#f5f5dc]/20 p-6 rounded-[2rem] border border-white/10 hover:bg-[#f5f5dc]/30 transition-all group">
                <span className="text-[10px] font-black uppercase tracking-widest text-[#002b24]/60 mb-2 block">
                  {edu.type}
                </span>
                <h5 className="text-xl font-bold tracking-tighter mb-1 group-hover:translate-x-1 transition-transform">
                  {edu.title}
                </h5>
                <p className="text-sm font-medium mb-3 opacity-80">{edu.institution}</p>
                <span className="px-3 py-1 bg-[#002b24] text-[#bc8f8f] text-[9px] font-black uppercase rounded-full">
                  {edu.status}
                </span>
              </div>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}