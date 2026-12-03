import type { PlanNoticia } from "../NoticiaHoy";

// 3 dic – Binomio de Oro de América: le regalan un acordeón a un niño en Caracas
export const plan: PlanNoticia = {
  video: "d03a/v-cut.mp4",
  subtitulos: "d03a/v-cut-captions.json",
  seccion: "Noticias vallenatas",
  // La entrega del acordeón en tarima (sin audio, solo la parte del concierto)
  apoyos: [
    { desdeMs: 19500, hastaMs: 26750, src: "ap03/binomio.mp4", desdeSeg: 41, proporcion: 1080 / 1920 },
    { desdeMs: 26800, hastaMs: 37850, src: "ap03/binomio.mp4", desdeSeg: 55, proporcion: 1080 / 1920 },
  ],
  tarjetas: [
    { tipo: "sobria", desdeMs: 300, hastaMs: 8650, antetitulo: "Binomio de Oro de América", titulo: "Sorpresa en Caracas, Venezuela" },
    { tipo: "sobria", desdeMs: 9700, hastaMs: 13950, antetitulo: "Concierto en el", titulo: "Poliedro de Caracas" },
    {
      tipo: "artistas",
      desdeMs: 14000,
      hastaMs: 19450,
      artistas: [
        { nombre: "Israel Romero", ms: 14050 },
        { nombre: "Israel David", ms: 16210 },
      ],
    },
    { tipo: "sobria", desdeMs: 37900, hastaMs: 41600, antetitulo: "Buen detalle", titulo: "Del Pollo Irra e Israel David" },
    { tipo: "sobria", desdeMs: 41650, hastaMs: 46500, antetitulo: "Binomio de Oro de América", titulo: "¡Vamos que vamos!" },
  ],
  palabrasClave: ["Binomio", "Oro", "Caracas,", "Poliedro", "Israel", "Romero", "David", "acordeón", "Irra"],
};
