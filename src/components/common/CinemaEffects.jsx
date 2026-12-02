import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CinemaEffects() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 900);

    // Top DaVinci-style timeline scrub bar
    gsap.to('#timeline-progress', {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.2,
      },
    });

    // Scroll reveal for each section
    const sections = gsap.utils.toArray('.reveal-section');
    sections.forEach((sec) => {
      gsap.fromTo(
        sec,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sec,
            start: 'top 85%',
            once: true,
          },
        }
      );
    });

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <>
      {/* Top Timeline Playhead Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[3px] z-50 bg-white/5 pointer-events-none">
        <div
          id="timeline-progress"
          className="h-full bg-gradient-to-r from-amber-500 via-orange-400 to-amber-300 origin-left scale-x-0 shadow-[0_0_12px_rgba(245,158,11,0.8)]"
        />
      </div>

      {/* Cinema Slate Preloader Curtain */}
      <div
        className={`fixed inset-0 z-[60] bg-[#070707] flex flex-col items-center justify-center transition-all duration-700 pointer-events-none ${
          loaded ? 'opacity-0 -translate-y-full' : 'opacity-100 translate-y-0'
        }`}
      >
        <p className="text-xs tracking-[0.4em] text-amber-500 uppercase mb-2 animate-pulse">
          REC ● 24 FPS // RAW TO GRADE
        </p>
        <h2 className="text-3xl md:text-5xl font-black tracking-widest text-white">
          KAVI<span className="text-amber-500">.EDITS</span>
        </h2>
      </div>
    </>
  );
}
