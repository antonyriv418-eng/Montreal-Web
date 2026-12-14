"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowUp,
  Bookmark,
  ChevronDown,
  LayoutGrid,
  List,
  X,
} from "lucide-react";
import { featured, nominees, type Site } from "./sites";
import { useMotion } from "./motion";

function Ratings({ site }: { site: Site }) {
  return (
    <dl className="ratings flex">
      {Object.entries(site.scores).map(([key, value]) => (
        <div key={key}>
          <dt>{key}</dt>
          <dd>{value.toFixed(2)}</dd>
        </div>
      ))}
    </dl>
  );
}
const categories = [...new Set(nominees.map((s) => s.category))].sort();
const technologies = [...new Set(nominees.flatMap((s) => s.stack))].sort();
function Filter({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (s: string) => void;
}) {
  return (
    <label className="filter relative">
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">{label}</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <ChevronDown size={16} />
    </label>
  );
}
type Panel = Site | "about" | "saved" | null;
export default function Home() {
  useMotion();
  const [panel, setPanel] = useState<Panel>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [saved, setSaved] = useState<string[]>([]);
  const [list, setList] = useState(false);
  const [category, setCategory] = useState("");
  const [tech, setTech] = useState("");
  useEffect(() => {
    const read = () => {
      const params = new URLSearchParams(location.search);
      const cat = params.get("category") || "",
        stack = params.get("stack") || "";
      setCategory(categories.includes(cat) ? cat : "");
      setTech(technologies.includes(stack) ? stack : "");
    };
    read();
    try {
      const items = JSON.parse(localStorage.getItem("montreal") || "[]");
      if (Array.isArray(items)) setSaved(items);
    } catch {}
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, []);
  function filter(c: string, t: string) {
    const url = new URL(location.href);
    if (c) url.searchParams.set("category", c);
    else url.searchParams.delete("category");
    if (t) url.searchParams.set("stack", t);
    else url.searchParams.delete("stack");
    history.pushState(null, "", url);
    setCategory(c);
    setTech(t);
  }
  function open(p: Panel) {
    setPanel(p);
    dialog.current?.showModal();
  }
  function bookmark(site: Site) {
    const active = saved.includes(site.id);
    return (
      <button
        className="save circle"
        aria-label={(active ? "Quitar de guardados " : "Guardar ") + site.name}
        aria-pressed={active}
        onClick={() => {
          const next = active
            ? saved.filter((id) => id !== site.id)
            : [...saved, site.id];
          setSaved(next);
          try {
            localStorage.setItem("montreal", JSON.stringify(next));
          } catch {}
        }}
      >
        <Bookmark size={19} fill={active ? "currentColor" : "none"} />
      </button>
    );
  }
  const results = nominees.filter(
    (s) =>
      (!category || s.category === category) &&
      (!tech || s.stack.includes(tech)),
  );
  return (
    <main id="inicio">
      <header className="flex items-center justify-between">
        <a className="brand flex items-center" href="#inicio">
          <svg width="44" height="32" viewBox="0 0 44 32" aria-hidden>
            <path
              fill="currentColor"
              d="M0 30 9 2h10l-9 28zm13 0 9-28h10l-9 28zm13 0 9-28h9l-9 28z"
            />
          </svg>
          Montreal<sup>®</sup>
        </a>
        <nav className="flex items-center">
          <a href="#inicio">Inicio</a>
          <a href="#explorar">Explorar</a>
          <button onClick={() => open("about")}>Acerca de</button>
        </nav>
        <button
          className="saved flex items-center gap-2"
          onClick={() => open("saved")}
        >
          <Bookmark size={17} />
          Guardados{saved.length > 0 && " (" + saved.length + ")"}
        </button>
      </header>
      <section className="hero">
        <div className="art">
          <Image
            src="/forma.webp"
            alt={featured.alt}
            fill
            preload
            unoptimized
            className="object-cover"
          />
        </div>
        <div className="stamp flex items-center">
          <svg viewBox="-20 -20 40 40" aria-hidden width="32" height="32">
            {Array.from({ length: 12 }, (_, i) => (
              <path
                key={i}
                transform={"rotate(" + i * 15 + ")"}
                stroke="currentColor"
                strokeWidth="2.6"
                d="M0 -20V20"
              />
            ))}
          </svg>
          Site of the Day <time dateTime={featured.date}>14 DIC 2026</time>
        </div>
        <div className="feature">
          <h1>
            Forma<sup>®</sup>
          </h1>
          <p>
            Por <strong>{featured.studio}</strong>
            <span>/</span>
            {featured.country}
          </p>
        </div>
        <div className="actions flex items-center gap-3">
          <button
            className="cta flex items-center"
            onClick={() => open(featured)}
          >
            Ver proyecto <ArrowUpRight size={21} />
          </button>
          {bookmark(featured)}
        </div>
        <Ratings site={featured} />
      </section>
      <section id="explorar">
        <div className="toolbar flex flex-wrap items-center justify-between">
          <h2>
            Explorar
            <sup aria-live="polite">
              {String(results.length).padStart(2, "0")}
            </sup>
          </h2>
          <div className="tools flex items-center">
            <Filter
              label="Categoría"
              value={category}
              options={categories}
              onChange={(v) => filter(v, tech)}
            />
            <Filter
              label="Tecnología"
              value={tech}
              options={technologies}
              onChange={(v) => filter(category, v)}
            />
            <div className="mode flex">
              <button
                aria-label="Cuadrícula"
                aria-pressed={!list}
                onClick={() => setList(false)}
              >
                <LayoutGrid size={19} />
              </button>
              <button
                aria-label="Lista"
                aria-pressed={list}
                onClick={() => setList(true)}
              >
                <List size={21} />
              </button>
            </div>
          </div>
        </div>
        {(category || tech) && (
          <button
            className="reset flex items-center gap-2"
            onClick={() => filter("", "")}
          >
            <X size={16} />
            Limpiar filtros
          </button>
        )}
        {!results.length && (
          <p className="py-14 text-center">
            No hay nominados con esta combinación.
          </p>
        )}
        <div className={list ? "rows" : "grid md:grid-cols-2 lg:grid-cols-3"}>
          {results.map((site) => (
            <article className="relative" key={site.id}>
              <button
                className="card w-full text-left"
                onClick={() => open(site)}
              >
                <span className="thumb block overflow-hidden">
                  <Image
                    width={768}
                    height={339}
                    unoptimized
                    src={"/" + site.id + ".webp"}
                    alt={site.alt}
                  />
                </span>
                <span className="caption block">
                  <b>{site.name}</b>
                  <small>
                    {site.studio} · {site.category}
                  </small>
                </span>
              </button>
              {bookmark(site)}
            </article>
          ))}
        </div>
      </section>
      <footer className="flex justify-between">
        Montreal® 2026
        <a href="#inicio" className="flex items-center gap-1">
          Volver arriba <ArrowUp size={16} />
        </a>
      </footer>
      <dialog
        ref={dialog}
        data-lenis-prevent
        aria-labelledby="title"
        onClose={() => setPanel(null)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="sheet">
          <button
            autoFocus
            className="close circle"
            aria-label="Cerrar"
            onClick={() => dialog.current?.close()}
          >
            <X size={20} />
          </button>
          {panel === "about" ? (
            <>
              <h2 id="title">Montreal®</h2>
              <p>
                Una selección de diseño web independiente. Cada día destacamos
                un proyecto por su interfaz, experiencia de usuario e
                innovación.
              </p>
              <p>
                Esta edición de demostración presenta estudios, sitios y
                puntuaciones ficticios. Tus guardados se conservan en este
                navegador.
              </p>
            </>
          ) : panel === "saved" ? (
            <>
              <h2 id="title">Guardados</h2>
              {saved.length === 0 && (
                <p>
                  Aún no tienes sitios guardados. Usa el marcador de un proyecto
                  para añadirlo aquí.
                </p>
              )}
              {[featured, ...nominees]
                .filter((s) => saved.includes(s.id))
                .map((s) => (
                  <div key={s.id} className="favorite flex items-center">
                    <button
                      onClick={() => open(s)}
                      className="flex flex-1 items-center gap-4"
                    >
                      <Image
                        unoptimized
                        width={90}
                        height={40}
                        src={"/" + s.id + ".webp"}
                        alt=""
                      />
                      {s.name}
                    </button>
                    {bookmark(s)}
                  </div>
                ))}
            </>
          ) : (
            panel && (
              <>
                <small>
                  {panel.status === "Nominee" ? "Nominado" : "Site of the Day"}{" "}
                  · {panel.category}
                </small>
                <h2 id="title">{panel.name}</h2>
                <Image
                  className="w-full rounded-lg"
                  unoptimized
                  width={768}
                  height={339}
                  src={"/" + panel.id + ".webp"}
                  alt={panel.alt}
                />
                <div className="my-5 flex items-center justify-between">
                  {panel.studio} · {panel.country}
                  {bookmark(panel)}
                </div>
                <Ratings site={panel} />
                <p>
                  <strong>Tecnología</strong>
                  <br />
                  {panel.stack.join(" · ")}
                </p>
                <strong>Paleta</strong>
                <div className="mt-2 flex">
                  {panel.palette.map((color) => (
                    <span className="flex-1 text-xs" key={color}>
                      <span
                        className="block h-8 border border-black/10"
                        style={{ background: color }}
                      />
                      {color}
                    </span>
                  ))}
                </div>
              </>
            )
          )}
        </div>
      </dialog>
    </main>
  );
}
