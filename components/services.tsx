"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Cpu, Globe } from "lucide-react";

export default function ServicesTeaser() {
  return (
    <section className="py-24 bg-[#002b24] text-[#f5f5dc]">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h4 className="text-[#839958] font-black text-xs uppercase tracking-[0.4em] mb-4">Capabilities</h4>
            <h3 className="text-5xl font-black tracking-tighter">Skills & <span className="text-[#839958]">Services.</span></h3>
          </div>
          <Link href="/skills">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              className="bg-[#839958] text-[#002b24] px-8 py-4 rounded-2xl font-black uppercase text-xs tracking-widest flex items-center gap-3"
            >
              View All <ArrowRight size={16} />
            </motion.button>
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Skill Preview Card */}
          <div className="p-10 bg-white/5 border border-white/10 rounded-[3rem] group">
            <Cpu className="text-[#839958] mb-6" size={32} />
            <h5 className="text-2xl font-bold mb-4 uppercase">Technical Arsenal</h5>
            <p className="text-[#f5f5dc]/50 mb-6 text-sm">Expertise in MERN Stack, Python, and modern UI frameworks.</p>
            <div className="flex flex-wrap gap-2">
              {['React', 'Next.js', 'Node', 'Python'].map(s => (
                <span key={s} className="px-4 py-1 bg-white/5 rounded-full text-[10px] font-bold border border-white/10">{s}</span>
              ))}
            </div>
          </div>

          {/* Service Preview Card */}
          <div className="p-10 bg-white/5 border border-white/10 rounded-[3rem] group">
            <Globe className="text-[#839958] mb-6" size={32} />
            <h5 className="text-2xl font-bold mb-4 uppercase">Professional Solutions</h5>
            <p className="text-[#f5f5dc]/50 mb-6 text-sm">Delivering full-stack web applications and robust system architectures.</p>
            <div className="flex flex-wrap gap-2">
              {['Frontend', 'Backend', 'Deployment'].map(s => (
                <span key={s} className="px-4 py-1 bg-white/5 rounded-full text-[10px] font-bold border border-white/10">{s}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}