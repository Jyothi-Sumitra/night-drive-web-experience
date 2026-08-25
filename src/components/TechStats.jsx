import { useRef } from "react";
import Reveal from "./Reveal.jsx";
import { useCountUp } from "../hooks/useCountUp.js";

function StatBlock({ value, decimals = 0, suffix = "", label, sub }) {
  const ref = useRef(null);
  const display = useCountUp(ref, value);

  return (
    <div ref={ref} className="border-t hairline pt-6">
      <div className="font-display text-[58px] leading-none text-platinum md:text-[68px]">
        {decimals > 0 ? display.toFixed(decimals) : Math.round(display)}
        <span className="text-[26px] text-silver">{suffix}</span>
      </div>
      <div className="mt-3 text-[12px] tracking-widest text-silver">{label.toUpperCase()}</div>
      {sub && <div className="mt-1 text-[12px] text-silver/70">{sub}</div>}
    </div>
  );
}

export default function TechStats() {
  return (
    <section className="border-t hairline bg-charcoal py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <p className="eyebrow mb-4">INTELLIGENT DRIVE</p>
          <h2 className="font-display max-w-[720px] text-[9vw] leading-[0.98] text-platinum sm:text-[5vw] lg:text-[3.6vw]">
            Technology that drives with quiet certainty
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-10">
          <StatBlock value={680} suffix=" hp" label="Peak power" sub="Twin-turbo hybrid inline-six" />
          <StatBlock value={3.2} decimals={1} suffix="s" label="0-100 km/h" sub="Launch control equipped" />
          <StatBlock value={3} label="ADAS Level" sub="Advanced Driver Assistance" />
          <StatBlock value={2} label="MBUX Gen" sub="Next-generation MBUX" />
        </div>
      </div>
    </section>
  );
}
