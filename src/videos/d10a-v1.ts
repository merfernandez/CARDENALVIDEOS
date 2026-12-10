import type { PlanNoticia } from "../NoticiaHoy";

// 10 dic – Antonio Eslait: "Tan sensual", el video polémico que se volvió viral
export const plan: PlanNoticia = {
  video: "d10a/v-cut.mp4",
  subtitulos: "d10a/v-cut-captions.json",
  seccion: "Noticias vallenatas",
  // El trend de "Tan sensual" (sin audio) a pantalla completa
  apoyos: [{ desdeMs: 28350, hastaMs: 40200, src: "ap10/apoyo.mp4", desdeSeg: 0, proporcion: 1080 / 1920 }],
  tarjetas: [
    { tipo: "artistas", desdeMs: 600, hastaMs: 4900, artistas: [{ nombre: "Antonio Eslait", ms: 850 }] },
    { tipo: "cancion", desdeMs: 4950, hastaMs: 10150, etiqueta: "Nueva canción", titulo: "Tan sensual", detalle: "Antonio Eslait" },
    { tipo: "sobria", desdeMs: 10200, hastaMs: 20450, antetitulo: "Un video polémico", titulo: "Reacciones en redes sociales" },
    { tipo: "sobria", desdeMs: 20500, hastaMs: 28300, antetitulo: "Antonio Eslait recibió", titulo: "El apoyo de sus colegas" },
    { tipo: "sobria", desdeMs: 40250, hastaMs: 44600, antetitulo: "En estos momentos", titulo: "¡Está viral!" },
    { tipo: "cancion", desdeMs: 44650, hastaMs: 52200, etiqueta: "En YouTube y redes sociales", titulo: "Tan sensual", detalle: "Antonio Eslait" },
  ],
  palabrasClave: ["Antonio", "Eslait", "\"Tan", "polémico", "trending", "viral,", "YouTube"],
};
