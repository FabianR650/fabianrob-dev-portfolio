/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";

import Header from "@/app/components/layout/Header"; 
import Hero from "@/app/components/hero/Hero";
import Gallery from "@/app/components/gallery/Gallery";
import Skills from "@/app/components/about/Skills";
import ProjectsSection from "@/app/components/projects/ProjectsSection";
import Footer from "@/app/components/layout/Footer";
import ContactModal from "@/app/components/contact/ContactModal";

import { useDarkMode } from "@/app/providers/DarkModeProvider";

export default function Home() {
  const [open, setOpen] = useState(false);

  // GLOBAL THEME — the only source of truth
  const { darkMode } = useDarkMode();

  return (
    <div className={darkMode ? "dark" : ""}>
      <main className="dark:bg-slate-950 transition-colors duration-300">

        {/* Header now ONLY needs setOpen */}
        <Header setOpen={setOpen} />

        <ContactModal open={open} setOpen={setOpen} />

        <Hero />
        <Gallery />
        <ProjectsSection />
        <Skills />
        <Footer />

      </main>

      {/* 🔥 MAIL ICON TRIGGER */}
      <button
        onClick={() => setOpen(true)}
        className="
          fixed bottom-4 right-4 bg-cyan-500 p-3 rounded-full shadow-lg 
          hover:scale-110 transition-transform sm:bottom-6 z-50
        "
      >
        <img src="/icons/email.svg" alt="Email" className="h-6 w-6" />
      </button>
    </div>
  );
}
