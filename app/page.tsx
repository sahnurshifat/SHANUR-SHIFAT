"use client";

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import SocialLinks from '@/components/sections/SocialLinks';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Timeline from '@/components/sections/Timeline';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Navigation from '@/components/Navigation';
import CustomCursor from '@/components/CustomCursor';
import ParticleBackground from '@/components/ParticleBackground';

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div className="relative min-h-screen">
      <CustomCursor />
      <ParticleBackground />
      <Navigation />
      
      <main className="relative z-10">
        <Hero />
        <About />
        <SocialLinks />
        <Skills />
        <Projects />
        <Timeline />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
}