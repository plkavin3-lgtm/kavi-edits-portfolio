import React from 'react';
import CustomCursor from './components/common/CustomCursor';
import CinemaEffects from './components/common/CinemaEffects';
import Navbar from './components/common/Navbar';
import ShowreelHero from './components/sections/ShowreelHero';
import WorkGrid from './components/sections/WorkGrid';
import ColorGrading from './components/sections/ColorGrading';
import GearAndTools from './components/sections/GearAndTools';
import BookEdit from './components/sections/BookEdit';

function App() {
  return (
    <div className="bg-[#0a0a0a] text-white min-h-screen overflow-x-hidden">
      <CustomCursor />
      <CinemaEffects />
      <Navbar />
      <ShowreelHero />
      <div id="work" className="scroll-mt-20 reveal-section">
        <WorkGrid />
      </div>
      <div id="color-grade" className="scroll-mt-20 reveal-section">
        <ColorGrading />
      </div>
      <div id="tools" className="scroll-mt-20 reveal-section">
        <GearAndTools />
      </div>
      <div id="book" className="scroll-mt-20 reveal-section">
        <BookEdit />
      </div>
    </div>
  );
}

export default App;