import { motion } from "framer-motion";

export default function LightRail({ color }) {
  return (
    <motion.div
      className="fixed right-0 top-0 z-40 hidden h-full w-[3px] lg:block"
      animate={{ backgroundColor: color, boxShadow: `0 0 18px 1px ${color}` }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      style={{ opacity: 0.65 }}
      aria-hidden="true"
    />
  );
}
