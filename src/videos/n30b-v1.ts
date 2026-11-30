import type { PlanNoticia } from "../NoticiaHoy";

// 30 nov – Iván Villazón: gira de 30 conciertos y "Por ti" (4 de diciembre)
export const plan: PlanNoticia = {
  video: "n30b/v-cut.mp4",
  subtitulos: "n30b/v-cut-captions.json",
  seccion: "Noticias vallenatas",
  apoyos: [
    // El afiche del tour con todas las fechas
    { desdeMs: 8900, hastaMs: 16600, src: "ap30/ivan-tour.jpg", proporcion: 1088 / 1344 },
    // La portada de "Por ti"
    { desdeMs: 31950, hastaMs: 37200, src: "ap30/ivan.mp4", desdeSeg: 1, proporcion: 1 },
  ],
  tarjetas: [
    { tipo: "artistas", desdeMs: 1300, hastaMs: 3950, artistas: [{ nombre: "Iván Villazón", ms: 2189 }] },
    { tipo: "cifras", desdeMs: 4000, hastaMs: 8850, antetitulo: "Gira para cerrar el 2026", cifras: [{ numero: "30", texto: "Conciertos" }] },
    { tipo: "cifras", desdeMs: 16650, hastaMs: 20000, antetitulo: "Este viernes · Anticipo", cifras: [{ numero: "4", texto: "De diciembre" }] },
    { tipo: "cifras", desdeMs: 20050, hastaMs: 27850, antetitulo: "Nuevo álbum", cifras: [{ numero: "14", texto: "De enero" }] },
    { tipo: "cancion", desdeMs: 27900, hastaMs: 31900, etiqueta: "Autoría de Rolando Ochoa", titulo: "Por ti", detalle: "Iván Villazón" },
    { tipo: "sobria", desdeMs: 37250, hastaMs: 41900, antetitulo: "Iván Villazón", titulo: "¡Imparable!" },
  ],
  palabrasClave: ["¡Imparable!", "Iván", "Villazón,", "30", "conciertos", "4", "14", "enero", "\"Por", "Rolando", "Ochoa,"],
};
