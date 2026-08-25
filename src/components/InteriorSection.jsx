import { motion } from "framer-motion";
import Reveal from "./Reveal.jsx";
import { AMBIENTS, HIDDEN_AMBIENT } from "../data/constants.js";
import { PHOTOS } from "../data/photos.js";

const FEATURES = [
  { t: "Ambient lighting", d: "64 configurable hues wash the cabin, syncing gently with speed, drive mode and the city outside." },
  { t: "Digital cockpit", d: "A 3D driver display and OLED centre screen respond to touch, voice and gesture in a single continuous surface." },
  { t: "Premium materials", d: "Nappa leather, open-pore wood and brushed metal are selected and matched by hand for every cabin." },
  { t: "Intelligent controls", d: "Haptic surfaces learn your habits, surfacing the controls you use most before you reach for them." },
];

export default function InteriorSection({ ambient, setAmbient, unlocked }) {
  const options = unlocked ? [...AMBIENTS, HIDDEN_AMBIENT] : AMBIENTS;

  return (
    <section id="discover" className="relative border-t hairline bg-obsidian py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <p className="eyebrow mb-4">CABIN</p>
          <h2 className="font-display max-w-[720px] text-[9vw] leading-[0.98] text-platinum sm:text-[5vw] lg:text-[3.6vw]">
            A private stage for the night
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] overflow-hidden border hairline bg-[#0c0d0f]">
              <img src={PHOTOS.interior} alt="Digital cockpit at night" className="absolute inset-0 h-full w-full object-cover" />
              <motion.div
                className="absolute inset-0 mix-blend-color"
                animate={{ backgroundColor: ambient.color }}
                transition={{ duration: 0.8 }}
                style={{ opacity: 0.5 }}
              />
              <motion.div
                className="absolute inset-0"
                animate={{ background: `radial-gradient(circle at 50% 100%, ${ambient.color}44, transparent 60%)` }}
                transition={{ duration: 0.8 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />
              <div className="absolute bottom-4 left-4 text-[11px] tracking-widest text-silver">
                DIGITAL COCKPIT — {ambient.name.toUpperCase()}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {options.map((a) => (
                <button
                  key={a.id}
                  onClick={() => setAmbient(a)}
                  className={`h-9 w-9 rounded-full border transition-all ${
                    ambient.id === a.id ? "scale-110 border-white" : "border-white/20 hover:border-white/50"
                  }`}
                  style={{ backgroundColor: a.color }}
                  aria-label={a.name}
                  title={a.name}
                />
              ))}
              <span className="ml-2 text-[12px] tracking-wide text-silver">{ambient.name}</span>
            </div>
          </div>

          <div className="flex flex-col justify-center gap-8 lg:col-span-5">
            {FEATURES.map((row, i) => (
              <Reveal key={row.t} delay={i * 0.08}>
                <div className="border-t hairline pt-5">
                  <h4 className="font-display text-[22px] text-platinum">{row.t}</h4>
                  <p className="mt-2 text-[14px] leading-relaxed text-silver">{row.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
