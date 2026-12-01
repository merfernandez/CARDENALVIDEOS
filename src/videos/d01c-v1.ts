import type { PlanNoticia } from "../NoticiaHoy";

// 1 dic – Tres canciones para arrancar la temporada navideña
export const plan: PlanNoticia = {
  video: "d01c/v-cut.mp4",
  subtitulos: "d01c/v-cut-captions.json",
  seccion: "Noticias vallenatas",
  tarjetas: [
    { tipo: "sobria", desdeMs: 1400, hastaMs: 8400, antetitulo: "Cardenalistas", titulo: "¡Llegó diciembre!" },
    { tipo: "sobria", desdeMs: 19800, hastaMs: 26150, antetitulo: "Para arrancar la temporada navideña", titulo: "Tres canciones" },
    { tipo: "portada", desdeMs: 26200, hastaMs: 31500, src: "ap01/diomedes.jpg", lado: "izq", etiqueta: "1 · Diomedes Díaz" },
    { tipo: "portada", desdeMs: 33500, hastaMs: 37400, src: "ap01/binomio.jpg", lado: "der", etiqueta: "2 · Binomio de Oro" },
    { tipo: "portada", desdeMs: 39250, hastaMs: 43950, src: "ap01/beto.jpg", lado: "izq", etiqueta: "3 · Beto Zabaleta" },
    {
      tipo: "lista",
      desdeMs: 44000,
      hastaMs: 51150,
      titulo: "Canciones de Navidad",
      items: [
        { texto: "Mensaje de Navidad", ms: 44100 },
        { texto: "Navidad", ms: 45100 },
        { texto: "Bendito diciembre", ms: 46100 },
      ],
    },
  ],
  palabrasClave: ["diciembre,", "navideñas,", "Diomedes", "Binomio", "Oro,", "Beto", "Zabaleta", "Navidad\".", "\"Navidad\"."],
};
