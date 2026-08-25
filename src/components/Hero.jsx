import { motion } from "framer-motion";
import LightStreaks from "./LightStreaks.jsx";
import { PHOTOS } from "../data/photos.js";

const WORDS = ["The", "Night", "Drive"];

export default function Hero() {
  const goTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative flex h-[100svh] min-h-[640px] w-full items-end overflow-hidden bg-black">
      <img src={PHOTOS.seoulStreet} alt="Paris city street at night" className="absolute inset-0 h-full w-full object-cover opacity-80" />
      <LightStreaks />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-black/70" />

      <motion.div
        className="absolute bottom-[6%] left-1/2 w-[82%] max-w-[820px] -translate-x-1/2 animate-drift"
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
      >
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse 60% 65% at 50% 55%, transparent 45%, #0a0a0b 100%)" }}
        />
        <img
          src={PHOTOS.sedanNight}
          alt="Luxury sedan on a wet city street at night"
          className="w-full rounded-[2px] object-cover opacity-95 drop-shadow-2xl"
          style={{ aspectRatio: "16/8" }}
        />
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 pb-20 md:px-10 md:pb-24">
        <motion.p
          className="eyebrow mb-5"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          MERCEDES-BENZ CONCEPT &nbsp;&middot;&nbsp; LATE NIGHT, AFTER DARK
        </motion.p>

        <h1 className="font-display flex flex-wrap text-[15vw] font-semibold leading-[0.92] tracking-tight text-platinum sm:text-[9vw] lg:text-[7.2vw]">
          {WORDS.map((word, i) => (
            <span
              key={word}
              className="mr-[0.28em] inline-block overflow-hidden pb-[0.12em] -mb-[0.12em]"
            >
              <motion.span
                className="inline-block"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1, delay: 0.35 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="font-display mt-4 text-[20px] tracking-[0.1em] text-silver sm:text-[24px]"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
        >
          Intelligence. Elevated.
        </motion.p>

        <motion.div
          className="mt-9 flex flex-wrap gap-4"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
        >
          <button
            onClick={() => goTo("vehicle")}
            className="rounded-[2px] bg-white px-7 py-3 text-[12px] tracking-[0.2em] text-obsidian transition-colors hover:bg-platinum"
          >
            DISCOVER
          </button>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-silver"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      >
        <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
          <path d="M1 1 L8 8 L15 1" stroke="currentColor" strokeWidth="1.2" />
          <path d="M1 13 L8 20 L15 13" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
        </svg>
      </motion.div>
    </section>
  );
}
