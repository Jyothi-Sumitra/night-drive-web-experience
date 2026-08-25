import { motion } from "framer-motion";

export default function LightStreaks() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-16 h-24 overflow-hidden" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute h-[2px] rounded-full"
          style={{
            top: `${10 + i * 22}px`,
            width: "220px",
            background:
              i % 2 === 0
                ? "linear-gradient(90deg, transparent, #d8433a, transparent)"
                : "linear-gradient(90deg, transparent, #eef1f4, transparent)",
            filter: "blur(1px)",
          }}
          initial={{ x: "-20vw", opacity: 0 }}
          animate={{ x: "120vw", opacity: [0, 0.8, 0.8, 0] }}
          transition={{ duration: 3.4 + i, repeat: Infinity, ease: "linear", delay: i * 1.3 }}
        />
      ))}
    </div>
  );
}
