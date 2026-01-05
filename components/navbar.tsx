"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
  }, [isOpen]);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Skills", href: "#skill" },
    { name: "Projects", href: "#projects" },
    { name: "Archive", href: "#publications" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-[100] bg-[#F7F4D5]/90 backdrop-blur-lg border-b border-[#839958]/20 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center h-16 md:h-20">
        
        {/* LOGO / BRAND */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3 cursor-pointer z-[110]"
        >
          <div className="relative w-10 h-10 md:w-14 md:h-14">
            <Image
              src="/logol.png"
              alt="Logo"
              fill
              priority
              className="rounded-xl object-contain"
            />
          </div>

          <div className="flex flex-col">
            <span className="font-black text-base md:text-xl tracking-tighter text-blue-950 leading-none">
              Shafin
            </span>
            <span className="text-[8px] md:text-[9px] font-bold tracking-[0.25em] text-[#839958] uppercase">
              Chowdhury
            </span>
          </div>
        </motion.div>

        {/* DESKTOP LINKS */}
        <ul className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <motion.li key={link.name} whileHover={{ y: -1 }}>
              <a
                href={link.href}
                className="text-[13px] font-bold text-blue-950/80 hover:text-blue-950 transition-colors relative group tracking-wide"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#839958] transition-all duration-300 group-hover:w-full" />
              </a>
            </motion.li>
          ))}
        </ul>

        {/* ACTIONS */}
        <div className="flex items-center gap-3">
          <motion.a
            href="mailto:shafinchowdhury2001@gmail.com"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="hidden sm:flex bg-[#839958] text-white px-6 md:px-8 py-2 md:py-2.5 rounded-full text-[11px] md:text-xs font-black shadow-lg shadow-[#839958]/20 hover:bg-blue-950 transition-all uppercase tracking-widest"
          >
            Hire Me
          </motion.a>

          <button
            className="lg:hidden p-2 text-blue-950 hover:bg-black/5 rounded-lg transition-colors z-[110]"
            onClick={() => setIsOpen(true)}
            aria-label="Open Menu"
          >
            <Menu size={26} />
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-[#F7F4D5] z-[200] lg:hidden flex flex-col"
          >
            {/* CLOSE */}
            <button
              className="absolute top-6 right-6 p-2 text-blue-950"
              onClick={() => setIsOpen(false)}
            >
              <X size={32} />
            </button>

            {/* TOP / HERO-LIKE CONTENT (NO NEW TEXT) */}
           

            {/* CONTACT / NAV STACK */}
            <ul className="pb-16 flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-3xl font-black text-blue-950 uppercase tracking-tight hover:text-[#839958] transition-colors"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}

              <motion.a
                href="mailto:shafinchowdhury2001@gmail.com"
                whileTap={{ scale: 0.95 }}
                className="mt-6 bg-[#839958] text-white px-10 py-3 rounded-full text-sm font-black uppercase tracking-widest"
              >
                Hire Me
              </motion.a>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
