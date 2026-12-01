import type { PlanNoticia } from "../NoticiaHoy";

// 1 dic – Tres canciones para arrancar la temporada navideña
export const plan: PlanNoticia = {
  video: "d01c/v-cut.mp4",
  subtitulos: "d01c/v-cut-captions.json",
  seccion: "Noticias vallenatas",
  tarjetas: [
    { tipo: "sobria", desdeMs: 1400, hastaMs: 8400, antetitulo: "Cardenalistas", titulo: "¡Llegó diciembre!" },
    { tipo: "sobria", desdeMs: 18700, hastaMs: 24050, antetitulo: "Para arrancar la temporada navideña", titulo: "Tres canciones" },
    { tipo: "portada", desdeMs: 24100, hastaMs: 31300, src: "ap01/diomedes.jpg", lado: "izq", etiqueta: "1 · Diomedes Díaz" },
    { tipo: "portada", desdeMs: 31350, hastaMs: 36450, src: "ap01/binomio.jpg", lado: "der", etiqueta: "2 · Binomio de Oro" },
    { tipo: "portada", desdeMs: 36500, hastaMs: 42400, src: "ap01/beto.jpg", lado: "izq", etiqueta: "3 · Beto Zabaleta" },
    {
      tipo: "lista",
      desdeMs: 42450,
      hastaMs: 51150,
      titulo: "Canciones de Navidad",
      items: [
        { texto: "Mensaje de Navidad", ms: 42450 },
        { texto: "Navidad", ms: 43800 },
        { texto: "Bendito diciembre", ms: 45150 },
      ],
    },
  ],
  palabrasClave: ["diciembre,", "navideñas,", "Diomedes", "Binomio", "Oro,", "Beto", "Zabaleta", "Navidad\".", "\"Navidad\"."],
};
