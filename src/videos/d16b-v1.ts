import type { PlanNoticia } from "../NoticiaHoy";

// 16 dic – Iván Villazón inaugura el Centro Cultural de la Música Vallenata (21 dic)
export const plan: PlanNoticia = {
  video: "d16b/v-cut.mp4",
  subtitulos: "d16b/v-cut-captions.json",
  seccion: "Noticias vallenatas",
  apoyos: [
    {
      desdeMs: 18550,
      hastaMs: 25400,
      src: "ap16/recinto.jpg",
      proporcion: 1440 / 1740,
      etiqueta: "Centro Cultural de la Música Vallenata · Valledupar",
    },
    { desdeMs: 25450, hastaMs: 30400, src: "ap16/ivan.jpg", proporcion: 1280 / 720 },
  ],
  tarjetas: [
    { tipo: "artistas", desdeMs: 600, hastaMs: 3000, artistas: [{ nombre: "Iván Villazón", ms: 630 }] },
    {
      tipo: "sobria",
      desdeMs: 3050,
      hastaMs: 12600,
      antetitulo: "Artista estelar en la inauguración del",
      titulo: "Centro Cultural de la Música Vallenata",
    },
    { tipo: "cifras", desdeMs: 12650, hastaMs: 18500, antetitulo: "Inauguración", cifras: [{ numero: "21", texto: "De diciembre" }] },
    { tipo: "cifras", desdeMs: 30450, hastaMs: 37500, antetitulo: "Nueva producción", cifras: [{ numero: "14", texto: "De enero de 2027" }] },
    { tipo: "cancion", desdeMs: 37550, hastaMs: 45750, etiqueta: "Sonando fuertemente", titulo: "Por ti", detalle: "Iván Villazón" },
  ],
  palabrasClave: ["Iván", "Villazón,", "Villazón", "inauguración", "Valledupar.", "21", "14", "\"Por"],
};
