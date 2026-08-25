import { useState } from "react";
import LightRail from "./components/LightRail.jsx";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import VehicleIntro from "./components/VehicleIntro.jsx";
import TechStats from "./components/TechStats.jsx";
import InteriorSection from "./components/InteriorSection.jsx";
// import Configurator from "./components/Configurator.jsx";
import ParisSection from "./components/ParisSection.jsx";
import Footer from "./components/Footer.jsx";
import { AMBIENTS } from "./data/constants.js";

export default function App() {
  const [ambient, setAmbient] = useState(AMBIENTS[0]);
  const [unlocked, setUnlocked] = useState(false);

  return (
    <div className="min-h-screen w-full bg-obsidian text-platinum">
      <LightRail color={ambient.color} />
      <Nav onLogoClick={() => setUnlocked(true)} unlocked={unlocked} />
      <Hero />
      <VehicleIntro />
      <TechStats />
      <InteriorSection ambient={ambient} setAmbient={setAmbient} unlocked={unlocked} />
      {/* <Configurator ambient={ambient} setAmbient={setAmbient} unlocked={unlocked} /> */}
      <ParisSection />
      <Footer />
    </div>
  );
}
