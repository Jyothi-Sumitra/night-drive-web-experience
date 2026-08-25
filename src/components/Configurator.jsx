import { useState } from "react";
import { motion } from "framer-motion";
import Reveal from "./Reveal.jsx";
import { EXTERIOR_COLORS, WHEEL_STYLES, INTERIOR_THEMES, AMBIENTS, HIDDEN_AMBIENT } from "../data/constants.js";
import { PHOTOS } from "../data/photos.js";

function SwatchRow({ label, children }) {
  return (
    <div className="border-t hairline py-6">
      <div className="mb-4 text-[12px] tracking-widest text-silver">{label.toUpperCase()}</div>
      <div className="flex flex-wrap gap-3">{children}</div>
    </div>
  );
}

export default function Configurator({ ambient, setAmbient, unlocked }) {
  const [exterior, setExterior] = useState(EXTERIOR_COLORS[0]);
  const [wheel, setWheel] = useState(WHEEL_STYLES[0]);
  const [interior, setInterior] = useState(INTERIOR_THEMES[0]);
  const ambientOptions = unlocked ? [...AMBIENTS, HIDDEN_AMBIENT] : AMBIENTS;

  return (
    <section id="shopping" className="relative border-t hairline bg-charcoal py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <p className="eyebrow mb-4">BUILD YOUR OWN</p>
          <h2 className="font-display max-w-[720px] text-[9vw] leading-[0.98] text-platinum sm:text-[5vw] lg:text-[3.6vw]">
            Configure your Night Drive
          </h2>
        </Reveal>

        <div id="configurator" className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] overflow-hidden border hairline bg-[#0c0d0f]">
              <img
                src={PHOTOS.sedanNight}
                alt="Configured vehicle preview"
                className="absolute inset-0 h-full w-full object-cover"
                style={{ filter: "grayscale(0.85) brightness(0.95)" }}
              />
              <motion.div
                className="absolute inset-0 mix-blend-color"
                animate={{ backgroundColor: exterior.hex }}
                transition={{ duration: 0.5 }}
                style={{ opacity: 0.75 }}
              />
              <motion.div
                className="absolute inset-0"
                animate={{ background: `radial-gradient(circle at 20% 85%, ${ambient.color}55, transparent 55%)` }}
                transition={{ duration: 0.8 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />
              <div className="absolute bottom-4 left-4 text-[11px] tracking-widest text-silver">
                {exterior.name.toUpperCase()} — {wheel.name.toUpperCase()}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 border-t hairline pt-6 text-[13px] text-silver">
              <span>Exterior — {exterior.name}</span>
              <span>Wheels — {wheel.name}</span>
              <span>Interior — {interior.name}</span>
              <span>Ambient — {ambient.name}</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <SwatchRow label="Exterior colour">
              {EXTERIOR_COLORS.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setExterior(c)}
                  title={c.name}
                  className={`h-9 w-9 rounded-full border transition-all ${
                    exterior.id === c.id ? "scale-110 border-white" : "border-white/20 hover:border-white/50"
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </SwatchRow>

            <SwatchRow label="Wheel style">
              {WHEEL_STYLES.map((w) => (
                <button
                  key={w.id}
                  onClick={() => setWheel(w)}
                  className={`rounded-[2px] border px-4 py-2 text-[12px] tracking-wide transition-colors ${
                    wheel.id === w.id ? "border-white bg-white text-obsidian" : "border-white/20 text-silver hover:border-white/50"
                  }`}
                >
                  {w.name}
                </button>
              ))}
            </SwatchRow>

            <SwatchRow label="Interior theme">
              {INTERIOR_THEMES.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setInterior(t)}
                  className={`rounded-[2px] border px-4 py-2 text-[12px] tracking-wide transition-colors ${
                    interior.id === t.id ? "border-white bg-white text-obsidian" : "border-white/20 text-silver hover:border-white/50"
                  }`}
                >
                  {t.name}
                </button>
              ))}
            </SwatchRow>

            <SwatchRow label="Ambient lighting">
              {ambientOptions.map((a) => (
                <button
                  key={a.id}
                  onClick={() => setAmbient(a)}
                  title={a.name}
                  className={`h-9 w-9 rounded-full border transition-all ${
                    ambient.id === a.id ? "scale-110 border-white" : "border-white/20 hover:border-white/50"
                  }`}
                  style={{ backgroundColor: a.color }}
                />
              ))}
            </SwatchRow>
          </div>
        </div>
      </div>
    </section>
  );
}
