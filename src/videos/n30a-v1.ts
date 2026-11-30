import type { PlanNoticia } from "../NoticiaHoy";

// 30 nov – Churo Díaz y Sergio Vargas: nueva versión de "Tiktokera" (4 de diciembre)
export const plan: PlanNoticia = {
  video: "n30a/v-cut.mp4",
  subtitulos: "n30a/v-cut-captions.json",
  seccion: "Noticias vallenatas",
  // Clip horizontal (sin audio) a pantalla completa con fondo difuminado
  apoyos: [
    { desdeMs: 16750, hastaMs: 26150, src: "ap30/churo.mp4", desdeSeg: 12, proporcion: 1280 / 720, etiqueta: "Churo Díaz y Sergio Vargas" },
    { desdeMs: 33950, hastaMs: 42550, src: "ap30/churo.mp4", desdeSeg: 23.5, proporcion: 1280 / 720 },
  ],
  tarjetas: [
    { tipo: "artistas", desdeMs: 6500, hastaMs: 11500, artistas: [{ nombre: "Churo Díaz", ms: 7390 }] },
    { tipo: "cancion", desdeMs: 11550, hastaMs: 16700, etiqueta: "Este viernes · Nueva versión", titulo: "Tiktokera", detalle: "Churo Díaz" },
    { tipo: "sobria", desdeMs: 26200, hastaMs: 33900, antetitulo: "Churo Díaz y Elías Mendoza", titulo: "Álbum «El Pluma Blanca»" },
  ],
  palabrasClave: ["Churo", "Díaz", "\"Tiktokera\"", "Sergio", "Vargas.", "merenguero", "Elías", "Mendoza.", "4"],
};
