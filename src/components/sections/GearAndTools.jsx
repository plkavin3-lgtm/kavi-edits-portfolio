import React from "react";
import { motion } from "framer-motion";
import {
  Video,
  Film,
  Scissors,
  AudioWaveform,
} from "lucide-react";

const tools = [
  {
    name: "DaVinci Resolve",
    subtitle: "Color Grading & Finishing",
    Icon: Video,
  },
  {
    name: "Adobe Premiere Pro",
    subtitle: "Commercial & Narrative Cuts",
    Icon: Film,
  },
  {
    name: "CapCut",
    subtitle: "High‑Retention Reels",
    Icon: Scissors,
  },
  {
    name: "Audacity",
    subtitle: "Sound Design & Cleanup",
    Icon: AudioWaveform,
  },
];

const GearAndTools = () => {
  return (
    <section className="py-12 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto text-center mb-10">
        <h2 className="text-3xl font-bold">Editing Pipeline &amp; Tools</h2>
      </div>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {tools.map(({ name, subtitle, Icon }) => (
          <motion.div
            key={name}
            whileHover={{ scale: 1.05 }}
            className="bg-gray-800 rounded-xl p-6 flex flex-col items-center text-center cursor-pointer"
          >
            <Icon size={48} className="mb-4 text-white" />
            <h3 className="text-xl font-semibold mb-2">{name}</h3>
            <p className="text-sm text-gray-300">{subtitle}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default GearAndTools;
