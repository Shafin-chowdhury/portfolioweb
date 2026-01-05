"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Laptop } from "lucide-react";

const featuredProjects = [
  { id: "1", title: "Shophomore", tech: "MERN Stack", color: "#839958", image: "/projects/Project1.png" },
  { id: "2", title: "Event Radar", tech: "MERN Stack", color: "#61DAFB", image: "/projects/Project2.png" },
  { id: "3", title: "JIBON", tech: "Full Stack", color: "#F7DF1E", image: "/projects/Project3.png" },
  { id: "4", title: "Airbnb Clone", tech: "Next JS", color: "#38B2AC", image: "/projects/Project4.png" },
  { id: "5", title: "Aware", tech: "Typescript and React", color: "#47A248", image: "/projects/Project5.png" },
  { id: "6", title: "Glocal Rent a Car", tech: "React", color: "#bc8f8f", image: "/projects/Project6.png" },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-[#002b24] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 relative z-10">
        
        {/* Header */}
        <div className="mb-16">
          <h4 className="text-[#839958] font-black text-xs uppercase tracking-[0.4em] mb-4">Portfolio</h4>
          <h3 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-[0.85]">
            CRAFTED <br/> <span className="text-[#839958]">SOLUTIONS.</span>
          </h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {featuredProjects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group bg-white/[0.03] border border-white/10 rounded-[2.5rem] overflow-hidden flex flex-col hover:border-[#839958]/30 transition-all duration-500 shadow-2xl"
            >
              {/* --- IMAGE CONTAINER (The "Interface View") --- */}
              <div className="relative aspect-video w-full overflow-hidden bg-[#0a3328] border-b border-white/5">
                {/* Browser-style Top Bar */}
                <div className="absolute top-0 left-0 w-full h-6 bg-white/5 flex items-center px-4 gap-1.5 z-20">
                  <div className="w-2 h-2 rounded-full bg-red-500/50" />
                  <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                  <div className="w-2 h-2 rounded-full bg-green-500/50" />
                </div>
                
                <Image 
                  src={project.image} 
                  alt={project.title}
                  fill
                  className="object-cover object-top p-2 pt-8 group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* --- CONTENT LAYER --- */}
              <div className="p-8 flex flex-col gap-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#839958] mb-1 block">
                      {project.tech}
                    </span>
                    <h4 className="text-2xl font-black text-white uppercase tracking-tighter">
                      {project.title}
                    </h4>
                  </div>
                  <div 
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white/20 group-hover:text-[#839958] transition-colors"
                    style={{ backgroundColor: `${project.color}15` }}
                  >
                    <Laptop size={20} />
                  </div>
                </div>

                <Link href={`/projects/${project.id}`}>
                  <motion.div 
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center justify-center gap-3 bg-[#f5f5dc] text-[#002b24] py-4 rounded-2xl w-full font-black text-xs uppercase tracking-widest group-hover:bg-[#839958] transition-colors mt-2"
                  >
                    View Details <ArrowRight size={16} />
                  </motion.div>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}