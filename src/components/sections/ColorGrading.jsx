import React, { useState } from "react";
import { motion } from "framer-motion";

const ColorGrading = () => {
  const [sliderPos, setSliderPos] = useState(50);

  const handleSlider = (e) => {
    setSliderPos(Number(e.target.value));
  };

  const clipStyle = {
    clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
    WebkitClipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
  };

  return (
    <section className="py-12 bg-gray-900 text-white">
      <div className="max-w-4xl mx-auto text-center mb-8">
        <h2 className="text-3xl font-bold">Color Grading &amp; LookDev</h2>
      </div>
      {/* Motion wrapper for the slider box */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto"
      >
        <div className="aspect-video relative overflow-hidden rounded-xl box">
          {/* Graded image at the bottom */}
          <img
            src="/assets/thumbnails/graded.jpg"
            alt="Graded"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Raw image on top, clipped by slider */}
          <img
            src="/assets/thumbnails/raw.jpg"
            alt="Raw"
            className="absolute inset-0 w-full h-full object-cover"
            style={clipStyle}
          />
          {/* Vertical divider line */}
          <div
            style={{ left: `${sliderPos}%` }}
            className="absolute top-0 bottom-0 w-px bg-white pointer-events-none"
          />
          {/* Corner labels */}
          <div className="absolute top-2 left-2 text-sm text-white bg-black/50 px-2 py-0.5 rounded">
            LOG / RAW
          </div>
          <div className="absolute top-2 right-2 text-sm text-white bg-black/50 px-2 py-0.5 rounded">
            DAVINCI GRADED
          </div>
          {/* Optional dark overlay for better contrast */}
          <div className="absolute inset-0 bg-black/30 pointer-events-none" />
          {/* Slider control */}
          <input
            type="range"
            min="0"
            max="100"
            value={sliderPos}
            onChange={handleSlider}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 w-3/4 bg-gray-700 rounded-lg focus:outline-none"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default ColorGrading;
