const COLUMNS = [
  { title: "Vehicles", items: ["S-Class", "Configurator", "Electric range", "Ownership"] },
  { title: "Discover", items: ["The campaign", "Technology", "Interior", "Newsroom"] },
  { title: "Shopping", items: ["Build your own", "Find a retailer", "Financing", "Trade-in"] },
  { title: "Services", items: ["Maintenance", "Roadside", "Connect app", "Support"] },
];

export default function Footer() {
  return (
    <footer className="border-t hairline bg-obsidian pb-10 pt-16">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
          <div className="col-span-2 md:col-span-1">
            <span className="font-display text-[15px] tracking-[0.18em] text-platinum">THE NIGHT DRIVE</span>
            <p className="mt-4 text-[12px] leading-relaxed text-silver/80">
              A concept campaign. Intelligence, elevated after dark.
            </p>
          </div>
          {COLUMNS.map((c) => (
            <div key={c.title}>
              <div className="text-[12px] tracking-widest text-platinum">{c.title.toUpperCase()}</div>
              <ul className="mt-4 space-y-2">
                {c.items.map((it) => (
                  <li key={it} className="text-[13px] text-silver/80 transition-colors hover:text-platinum">
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 border-t hairline pt-6 text-[11px] leading-relaxed text-silver/60">
          <center><p className="mt-3">© 2026 The Night Drive — A Concept Campaign. VIN — NDR26-CONCEPT-0001.</p></center>
        </div>
      </div>
    </footer>
  );
}
