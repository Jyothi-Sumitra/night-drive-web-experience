import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Reveal from "./Reveal.jsx";
import { PHOTOS } from "../data/photos.js";

export default function ParisSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const citySlow = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);
  const carFast = useTransform(scrollYProgress, [0, 1], ["-18%", "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["30px", "-30px"]);

  return (
    <section id="services" ref={ref} className="relative h-[110vh] w-full overflow-hidden bg-black">
      <motion.div style={{ y: citySlow }} className="absolute inset-0 h-[120%] w-full">
        <img src={PHOTOS.parisNight} alt="Paris at night with the Eiffel Tower lit up" className="h-full w-full object-cover opacity-85" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/45" />

      <motion.div style={{ x: carFast }} className="absolute bottom-[14%] left-1/2 w-[62%] max-w-[680px] -translate-x-1/2">
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse 60% 65% at 50% 55%, transparent 40%, black 100%)" }}
        />
        <img
          src={PHOTOS.sedanHeadlights}
          alt="Vehicle driving through the city at night"
          className="w-full rounded-[2px] object-cover"
          style={{ aspectRatio: "16/9", filter: "sepia(0.25) saturate(1.25) hue-rotate(-8deg) brightness(0.9)" }}
        />
      </motion.div>

      <motion.div style={{ y: textY }} className="relative z-10 flex h-full flex-col items-start justify-center px-5 md:px-10">
        <div className="mx-auto w-full max-w-[1400px]">
          <Reveal>
            <p className="eyebrow mb-4">THE CAMPAIGN CONTINUES</p>
            <h2 className="font-display max-w-[820px] text-[13vw] leading-[0.95] text-platinum sm:text-[7vw] lg:text-[5.4vw]">
              Night Drive: Paris
            </h2>
            <p className="mt-6 max-w-[480px] text-[15px] leading-relaxed text-silver">
               A new chapter begins beneath the lights of Paris, where every road becomes part of the journey.
            </p>

          </Reveal>
        </div>
      </motion.div>
    </section>
  );
}
