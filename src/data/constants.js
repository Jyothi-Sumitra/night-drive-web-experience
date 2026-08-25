export const EXTERIOR_COLORS = [
  { id: "obsidian", name: "Obsidian Black", hex: "#0d0e10" },
  { id: "diamond", name: "Diamond White", hex: "#e9eaec" },
  { id: "selenite", name: "Selenite Grey", hex: "#6c7075" },
  { id: "cavansite", name: "Cavansite Blue", hex: "#3c5570" },
  { id: "designo", name: "Designo Graphite", hex: "#2b2d31" },
];

export const WHEEL_STYLES = [
  { id: "star", name: '18" Star-Spoke' },
  { id: "turbine", name: '20" Turbine' },
  { id: "classic", name: '19" Classic' },
];

export const INTERIOR_THEMES = [
  { id: "nightfall", name: "Nightfall Black" },
  { id: "platinum", name: "Platinum Beige" },
];

export const AMBIENTS = [
  { id: "glacier", name: "Glacier Blue", color: "#8fb4d9" },
  { id: "aurora", name: "Aurora White", color: "#eef1f4" },
  { id: "champagne", name: "Champagne Gold", color: "#d8b978" },
  { id: "ember", name: "Crimson Ember", color: "#c2554a" },
  { id: "graphite", name: "Graphite Silver", color: "#9aa0a8" },
];

// Hidden ambient mood — revealed only through the site's easter egg
// (click the logo mark seven times). Intentionally undocumented.
export const HIDDEN_AMBIENT = { id: "aura", name: "Aura", color: "#7c5cbf" };

export const VEHICLE_TABS = [
  {
    id: "exterior",
    label: "Exterior",
    heading: "A silhouette written in light",
    copy: "Every line has been drawn to carry light across the body at speed. The coupe-like roofline and hidden aerodynamic channels reduce drag while sharpening the car's presence beneath the city glow.",
    stat: "0.22",
    statLabel: "Drag coefficient (Cd)",
  },
  {
    id: "performance",
    label: "Performance",
    heading: "Composed at any velocity",
    copy: "A twin-turbocharged inline-six paired with a 48-volt hybrid system delivers effortless, linear power, tuned for the quiet authority of a late-night arrival rather than the noise of a straight line.",
    stat: "680",
    statLabel: "Horsepower (hp)",
  },
  {
    id: "technology",
    label: "Technology",
    heading: "Driving, anticipated",
    copy: "Predictive routing, adaptive night vision and a co-pilot that learns your rhythm. The car reads the road three moves ahead, so the drive stays effortless from the first mile to the last.",
    stat: "360°",
    statLabel: "Sensor coverage",
  },
  {
    id: "interior",
    label: "Interior",
    heading: "A cabin tuned like a concert hall",
    copy: "Hand-finished surfaces, acoustic glass and a 3D sound system reshape the cabin into a private auditorium, quiet enough to hear the city pass, rich enough to disappear into.",
    stat: "64",
    statLabel: "Ambient light colours",
  },
];
