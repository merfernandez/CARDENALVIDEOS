import type { PlanNoticia } from "../NoticiaHoy";

// 3 dic – Binomio de Oro de América: le regalan un acordeón a un niño en Caracas
export const plan: PlanNoticia = {
  video: "d03a/v-cut.mp4",
  subtitulos: "d03a/v-cut-captions.json",
  seccion: "Noticias vallenatas",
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
    { tipo: "sobria", desdeMs: 19500, hastaMs: 26750, antetitulo: "Le regalaron a un niño", titulo: "Un acordeón" },
    { tipo: "sobria", desdeMs: 26800, hastaMs: 37850, antetitulo: "En pleno Poliedro de Caracas", titulo: "Un regalo musical" },
    { tipo: "sobria", desdeMs: 37900, hastaMs: 41600, antetitulo: "Buen detalle", titulo: "Del Pollo Isra e Israel David" },
    { tipo: "sobria", desdeMs: 41650, hastaMs: 46500, antetitulo: "Binomio de Oro de América", titulo: "¡Vamos que vamos!" },
  ],
  palabrasClave: ["Binomio", "Oro", "Caracas,", "Poliedro", "Israel", "Romero", "David", "acordeón", "Isra"],
};
