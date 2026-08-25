import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./Reveal.jsx";
import { VEHICLE_TABS } from "../data/constants.js";
import { PHOTOS } from "../data/photos.js";

const TAB_PHOTOS = {
  exterior: PHOTOS.exterior,
  performance: PHOTOS.performance,
  technology: PHOTOS.dashboard,
  interior: PHOTOS.interior,
};

export default function VehicleIntro() {
  const [tab, setTab] = useState(0);
  const active = VEHICLE_TABS[tab];

  return (
    <section id="vehicle" className="relative border-t hairline bg-obsidian py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <p className="eyebrow mb-4">INTRODUCING</p>
          <h2 className="font-display text-[13vw] leading-[0.95] text-platinum sm:text-[7vw] lg:text-[5.2vw]">
            The new S-Class
          </h2>
        </Reveal>

        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-y hairline py-4 md:mt-16">
          {VEHICLE_TABS.map((t, i) => (
            <button
              key={t.id}
              onClick={() => setTab(i)}
              className={`relative pb-1 text-[13px] tracking-widest transition-colors ${
                tab === i ? "text-platinum" : "text-silver hover:text-platinum"
              }`}
            >
              {t.label.toUpperCase()}
              {tab === i && (
                <motion.span layoutId="tab-underline" className="absolute -bottom-[17px] left-0 h-[2px] w-full bg-white" />
              )}
            </button>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              >
                <h3 className="font-display text-[34px] leading-tight text-platinum md:text-[40px]">{active.heading}</h3>
                <p className="mt-5 max-w-[440px] text-[15px] leading-relaxed text-silver">{active.copy}</p>
                <div className="mt-10 border-t hairline pt-5">
                  <div className="font-display text-[52px] leading-none text-platinum">{active.stat}</div>
                  <div className="mt-2 text-[12px] tracking-widest text-silver">{active.statLabel.toUpperCase()}</div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-7">
            <div className="relative aspect-[16/10] overflow-hidden border hairline bg-charcoal">
              <AnimatePresence mode="wait">
                <motion.img
                  key={active.id}
                  src={TAB_PHOTOS[active.id]}
                  alt={active.heading}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
