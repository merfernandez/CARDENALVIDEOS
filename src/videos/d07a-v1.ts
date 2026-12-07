import type { PlanNoticia } from "../NoticiaHoy";

// 7 dic – Iván Villazón: "Por ti", de Rolando Ochoa (William muy cerca de la cámara: tarjetas abajo)
export const plan: PlanNoticia = {
  video: "d07a/v-cut.mp4",
  subtitulos: "d07a/v-cut-captions.json",
  seccion: "Noticias vallenatas",
  tarjetasAbajo: true,
  apoyos: [
    { desdeMs: 19600, hastaMs: 25300, src: "ap07/ivan.mp4", desdeSeg: 10, proporcion: 1080 / 1920 },
    { desdeMs: 25350, hastaMs: 28280, src: "ap07/ivan.mp4", desdeSeg: 28, proporcion: 1080 / 1920 },
  ],
  tarjetas: [
    { tipo: "sobria", desdeMs: 5200, hastaMs: 9450, antetitulo: "Iván Villazón · Nuevo sencillo", titulo: "Velitas, Navidad y fin de año" },
    { tipo: "cancion", desdeMs: 9500, hastaMs: 14400, etiqueta: "Anticipo de su producción", titulo: "Por ti", detalle: "Iván Villazón" },
    { tipo: "sobria", desdeMs: 14450, hastaMs: 19550, antetitulo: "Autoría y acordeón invitado", titulo: "Rolando Ochoa" },
  ],
  palabrasClave: ["Iván", "Villazón,", "cantores,", "velitas,", "\"Por", "Rolando", "Ochoa,", "acordeón."],
};
