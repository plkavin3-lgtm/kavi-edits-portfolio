import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Play, X } from 'lucide-react';
import { editsData } from '../../data/editsData';

const categories = ['All', 'Commercial & Reels', 'Short Films', 'Event Promos'];

function ProjectCard({ edit, onSelect }) {
  const videoRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  return (
    <div
      data-cursor="play"
      onClick={() => onSelect(edit)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="work-card group relative bg-neutral-900/70 border border-white/10 rounded-xl overflow-hidden cursor-pointer hover:border-amber-500/60 hover:-translate-y-2 hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-300"
    >
      <div className="relative aspect-video bg-black overflow-hidden">
        <img
          src={edit.thumbnail}
          alt={edit.title}
          className={`w-full h-full object-cover transition-all duration-500 ${
            isHovered && edit.previewVideo ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
          }`}
        />

        {edit.previewVideo && (
          <video
            ref={videoRef}
            src={edit.previewVideo}
            muted
            loop
            playsInline
            preload="metadata"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        <div className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-amber-400 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-black group-hover:scale-110 transition-all duration-300">
          <Play className="w-4 h-4 fill-current ml-0.5" />
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors mb-1">
          {edit.title}
        </h3>
        <p className="text-xs text-neutral-400 mb-3">{edit.clientOrGenre}</p>
        <div className="flex flex-wrap gap-2">
          {edit.software.map((tool) => (
            <span
              key={tool}
              className="text-[11px] px-2.5 py-1 rounded bg-white/5 text-neutral-300 border border-white/5"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function WorkGrid() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedEdit, setSelectedEdit] = useState(null);
  const gridRef = useRef(null);

  const filteredEdits =
    activeCategory === 'All'
      ? editsData
      : editsData.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll('.work-card');
    gsap.fromTo(
      cards,
      { opacity: 0, y: 28, scale: 0.97 },
      { opacity: 1, y: 0, scale: 1, duration: 0.55, stagger: 0.1, ease: 'power3.out' }
    );
  }, [activeCategory]);

  return (
    <section id="work" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 ${
              activeCategory === cat
                ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/30 scale-105'
                : 'bg-white/5 text-neutral-300 hover:bg-white/10'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {filteredEdits.map((edit) => (
          <ProjectCard key={edit.id} edit={edit} onSelect={setSelectedEdit} />
        ))}
      </div>

      {selectedEdit && (
        <div
          onClick={() => setSelectedEdit(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-neutral-950 border border-white/15 rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-white/10">
              <h4 className="text-sm font-semibold text-white">{selectedEdit.title}</h4>
              <button
                onClick={() => setSelectedEdit(null)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-amber-500 hover:text-black transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="aspect-video bg-black">
              <video
                src={selectedEdit.fullVideo || selectedEdit.previewVideo}
                controls
                autoPlay
                playsInline
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}