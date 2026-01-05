import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import About from "@/components/about";
import Services from "@/components/services";
import ProjectGrid from "@/components/projectGrid";
import Publications from "@/components/publications";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <ProjectGrid />
      <Publications />
      
      <footer className="py-10 text-center border-t border-slate-100 text-slate-400 text-sm">
        © {new Date().getFullYear()} SHAFIN.CHOWDHURY • Built with Next.js
      </footer>
    </main>
  );
}