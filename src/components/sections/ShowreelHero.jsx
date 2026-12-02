import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

// Full‑screen hero section with Framer Motion animations and scroll‑parallax video.
// - Dark background #0a0a0a
// - Muted, autoplaying, looping video (src="/showreel/hero-reel.mp4")
// - Dark gradient overlay for readability
// - Centered title, subtitle and a CTA button with simple fade‑up reveal.

const ShowreelHero = () => {
  const containerRef = useRef(null);

  // Scroll progress of the hero section (existing parallax logic retained for reference)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  // New scroll‑based Y translation for the background video
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);

  return (
    <section
      ref={containerRef}
      className="relative flex items-center justify-center h-screen bg-[#0a0a0a] overflow-hidden"
    >
      {/* Video background with parallax */}
      <motion.div style={{ y }} className="absolute inset-0">
        <video
          className="w-full h-full object-cover"
          src="/showreel/hero-reel.mp4"
          autoPlay
          muted
          loop
          playsInline
        />
      </motion.div>

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

      {/* Content container */}
      <div className="relative z-10 text-center text-white px-4">
        {/* Animated title and subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-4">KAVIYARASAN PL</h1>
          <p className="text-xl md:text-2xl mb-8">Video Editor • Colorist • Filmmaker</p>
        </motion.div>
        {/* CTA button */}
        <a
          href="#showreel"
          className="inline-block bg-white/10 hover:bg-white/20 transition-colors px-6 py-3 rounded-full text-base font-medium"
        >
          Watch Showreel
        </a>
      </div>
    </section>
  );
};

export default ShowreelHero;
