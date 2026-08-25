import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LINKS = ["Mercedes-Benz", "Discover", "Campaign"];

export default function Nav({ onLogoClick, unlocked }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [clicks, setClicks] = useState(0);
  const [toast, setToast] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (label) => {
    setOpen(false);
    const id = label === "Mercedes-Benz" ? "hero" : label.toLowerCase();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleLogo = () => {
    const next = clicks + 1;
    setClicks(next);
    if (next === 7 && !unlocked) {
      onLogoClick();
      setToast(true);
      setTimeout(() => setToast(false), 2600);
    }
  };

  return (
    <>
      <motion.header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled ? "border-b hairline bg-obsidian/85 backdrop-blur-md" : "bg-transparent"
        }`}
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 md:px-10">
          <button onClick={handleLogo} className="flex select-none items-center gap-2" aria-label="The Night Drive home">
            <svg width="22" height="22" viewBox="0 0 40 40" aria-hidden="true">
              <circle cx="20" cy="20" r="18" fill="none" stroke="#e7e8ea" strokeWidth="1.2" />
              <line x1="20" y1="6" x2="20" y2="18" stroke="#e7e8ea" strokeWidth="1.2" />
              <line x1="8" y1="27" x2="17" y2="21" stroke="#e7e8ea" strokeWidth="1.2" />
              <line x1="32" y1="27" x2="23" y2="21" stroke="#e7e8ea" strokeWidth="1.2" />
            </svg>
            <span className="font-display text-[15px] tracking-[0.18em] text-platinum">THE NIGHT DRIVE</span>
          </button>

          <nav className="hidden items-center gap-9 lg:flex">
            {LINKS.map((l) => (
              <button
                key={l}
                onClick={() => goTo(l)}
                className="font-body text-[13px] tracking-wide text-silver transition-colors hover:text-platinum"
              >
                {l}
              </button>
            ))}
          </nav>

          {/* <div className="hidden items-center gap-4 lg:flex">
            <button
              onClick={() => goTo("configurator")}
              className="rounded-[2px] border border-white/35 px-5 py-2 text-[12px] tracking-widest text-platinum transition-colors hover:border-white hover:bg-white/5"
            >
              CONFIGURE
            </button>
          </div> */}

          <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <line x1="3" y1="6" x2="21" y2="6" stroke="#f7f7f8" strokeWidth="1.4" />
              <line x1="3" y1="12" x2="21" y2="12" stroke="#f7f7f8" strokeWidth="1.4" />
              <line x1="3" y1="18" x2="21" y2="18" stroke="#f7f7f8" strokeWidth="1.4" />
            </svg>
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="overflow-hidden border-t hairline bg-obsidian lg:hidden"
            >
              {/* <div className="flex flex-col gap-1 px-5 py-4">
                {LINKS.map((l) => (
                  <button
                    key={l}
                    onClick={() => goTo(l)}
                    className="border-b hairline py-3 text-left text-[15px] text-platinum"
                  >
                    {l}
                  </button>
                ))}
                <button
                  onClick={() => goTo("configurator")}
                  className="mt-4 rounded-[2px] bg-white py-3 text-[12px] tracking-widest text-obsidian"
                >
                  CONFIGURE
                </button>
              </div> */}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed left-1/2 top-20 z-[60] -translate-x-1/2 rounded-[2px] border hairline bg-charcoal px-4 py-2 text-[11px] tracking-widest text-silver"
            role="status"
          >
            A NEW AMBIENT MOOD HAS BEEN UNLOCKED
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
