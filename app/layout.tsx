import "@fontsource-variable/inter";
import "lenis/dist/lenis.css";
import "./globals.css";

export const metadata = {
  title: "Montreal — Premios de diseño web",
  description:
    "Descubre el sitio del día y explora la selección de sitios nominados de Montreal.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
