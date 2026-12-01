import type { PlanNoticia } from "../NoticiaHoy";

// 1 dic – Daniel Restrepo y Jafid Nazar: las 7 canciones de "La Fórmula" (3 de diciembre)
export const plan: PlanNoticia = {
  video: "d01b/v-cut.mp4",
  subtitulos: "d01b/v-cut-captions.json",
  seccion: "Noticias vallenatas",
  // Cierre: la carátula a pantalla completa
  apoyos: [{ desdeMs: 28950, hastaMs: 30990, src: "ap26/la-formula.jpg", proporcion: 1 }],
  tarjetas: [
    { tipo: "portada", desdeMs: 300, hastaMs: 4500, src: "ap26/la-formula.jpg", lado: "izq", etiqueta: "Daniel Restrepo y Jafid Nazar" },
    { tipo: "cifras", desdeMs: 4550, hastaMs: 11200, antetitulo: "Con sus compositores", cifras: [{ numero: "7", texto: "Canciones" }] },
    {
      tipo: "lista",
      desdeMs: 12200,
      hastaMs: 16450,
      titulo: "Compositores",
      items: [
        { texto: "Sergio Luis Rodríguez", ms: 12730 },
        { texto: "Carlos Rueda", ms: 14330 },
        { texto: "José Iván Marín", ms: 15430 },
      ],
    },
    { tipo: "sobria", desdeMs: 16500, hastaMs: 22450, antetitulo: "Este jueves · Rueda de prensa", titulo: "Valledupar" },
    { tipo: "cifras", desdeMs: 22500, hastaMs: 28900, antetitulo: "En todas las plataformas", cifras: [{ numero: "3", texto: "De diciembre" }] },
  ],
  palabrasClave: ["Fórmula\"", "Daniel", "Restrepo", "Jafid", "siete", "Sergio", "Carlos", "José", "Valledupar.", "3"],
};
