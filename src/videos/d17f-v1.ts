import type { PlanNoticia } from "../NoticiaHoy";

// 17 dic – Farid Leonardo Ortiz: maratónica gira de diciembre y "¿pa' cuándo el CD?" (desde el 2:09 del original)
export const plan: PlanNoticia = {
  video: "d17f/v-cut.mp4",
  subtitulos: "d17f/v-cut-captions.json",
  seccion: "Noticias vallenatas",
  // La agenda de diciembre (sin audio)
  apoyos: [{ desdeMs: 5650, hastaMs: 10700, src: "ap17/farid.mp4", desdeSeg: 1, proporcion: 1080 / 1920 }],
  tarjetas: [
    { tipo: "artistas", desdeMs: 900, hastaMs: 5600, artistas: [{ nombre: "Farid Leonardo Ortiz", ms: 950 }] },
    { tipo: "cifras", desdeMs: 10750, hastaMs: 13300, antetitulo: "Del 3 al 20 de diciembre", cifras: [{ numero: "17", texto: "Presentaciones" }] },
    { tipo: "sobria", desdeMs: 13350, hastaMs: 21700, antetitulo: "Sus seguidores le preguntan", titulo: "¿Pa' cuándo el CD?" },
    { tipo: "sobria", desdeMs: 21750, hastaMs: 28500, antetitulo: "La producción ya está lista", titulo: "Cantada, con animaciones y saludo" },
    { tipo: "sobria", desdeMs: 28550, hastaMs: 32000, antetitulo: "¿Viene una sorpresa", titulo: "Antes de que finalice el año?" },
    { tipo: "sobria", desdeMs: 32050, hastaMs: 35700, antetitulo: "¡Póngase pilas!", titulo: "Farid Leonardo Ortiz" },
  ],
  palabrasClave: ["príncipe", "Farid", "Leonardo", "Ortiz", "17", "CD?", "sorpresa", "¡Póngase"],
};
