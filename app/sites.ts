export type Site = {
  id: string;
  name: string;
  studio: string;
  country: string;
  category: string;
  stack: string[];
  palette: string[];
  alt: string;
  scores: { UI: number; UX: number; Innovación: number };
} & ({ status: "Nominee" } | { status: "SOTD"; date: string });

export const featured: Site & { status: "SOTD" } = {
  id: "forma",
  name: "Forma®",
  studio: "Studio Nørd",
  country: "Dinamarca",
  category: "Portafolio",
  status: "SOTD",
  date: "2026-12-14",
  stack: ["Next.js", "Three.js", "GSAP"],
  palette: ["#101010", "#83817F", "#D9D5CF", "#FFFFFF"],
  alt: "Escultura de metal cromado con pliegues entrelazados",
  scores: { UI: 9.62, UX: 9.48, Innovación: 9.75 },
};
export const nominees: Site[] = [
  {
    id: "aeris",
    name: "Aeris",
    studio: "Bureau Atlas",
    country: "Canadá",
    category: "Moda",
    stack: ["Shopify", "Next.js", "GSAP"],
    palette: ["#FF4800", "#9BBAD4", "#151515", "#FFFFFF"],
    alt: "Campaña de gafas deportivas con cortavientos naranja",
    scores: { UI: 9.35, UX: 9.12, Innovación: 8.98 },
  },
  {
    id: "maison",
    name: "Maison Sol",
    studio: "Estudio Calma",
    country: "España",
    category: "Arquitectura",
    stack: ["Webflow", "GSAP"],
    palette: ["#C3AD94", "#EDE6DE", "#4E5034", "#221F19"],
    alt: "Villa mediterránea de hormigón junto a un olivo",
    scores: { UI: 9.28, UX: 9.14, Innovación: 8.86 },
  },
  {
    id: "freq",
    name: "FREQ®",
    studio: "Signal Office",
    country: "Alemania",
    category: "Producto",
    stack: ["Three.js", "Next.js", "GSAP"],
    palette: ["#CD0015", "#120D0D", "#888584", "#FFFFFF"],
    alt: "Auriculares negros suspendidos sobre fondo rojo",
    scores: { UI: 9.51, UX: 8.96, Innovación: 9.58 },
  },
  {
    id: "terrain",
    name: "Terrain",
    studio: "West Ridge",
    country: "Canadá",
    category: "Editorial",
    stack: ["Next.js", "Sanity"],
    palette: ["#223125", "#CDD5CF", "#1D2321", "#FFC442"],
    alt: "Senderista en un bosque de montaña con niebla",
    scores: { UI: 9.22, UX: 9.41, Innovación: 8.75 },
  },
  {
    id: "lume",
    name: "Lume",
    studio: "Atelier Lin",
    country: "Francia",
    category: "Producto",
    stack: ["Shopify", "GSAP"],
    palette: ["#C4ACD4", "#270430", "#EBDCEF", "#82709B"],
    alt: "Sérum facial rodeado de flores de lavanda",
    scores: { UI: 9.38, UX: 9.27, Innovación: 8.68 },
  },
  {
    id: "motion",
    name: "Motion",
    studio: "Frame Dept.",
    country: "Reino Unido",
    category: "Portafolio",
    stack: ["Webflow", "Three.js"],
    palette: ["#161616", "#FAFF00", "#BDBDBD", "#FFFFFF"],
    alt: "Retrato en blanco y negro de un bailarín en movimiento",
    scores: { UI: 9.15, UX: 8.94, Innovación: 9.47 },
  },
].map((site) => ({ ...site, status: "Nominee" as const }));
