import type { PlanNoticia } from "../NoticiaHoy";

// 9 dic – Fusiones del vallenato con el merengue dominicano
export const plan: PlanNoticia = {
  video: "d09a/v-cut.mp4",
  subtitulos: "d09a/v-cut-captions.json",
  seccion: "Noticias vallenatas",
  tarjetas: [
    { tipo: "sobria", desdeMs: 1700, hastaMs: 7750, antetitulo: "Para este fin de año", titulo: "Fusiones con el merengue dominicano" },
    { tipo: "portada", desdeMs: 9300, hastaMs: 13550, src: "ap09/corriente.jpg", lado: "izq", etiqueta: "Elder Dayán y Eddy Herrera" },
    { tipo: "portada", desdeMs: 13600, hastaMs: 18600, src: "ap09/tiktokera.jpg", lado: "der", etiqueta: "Churo Díaz y Sergio Vargas" },
    { tipo: "portada", desdeMs: 20500, hastaMs: 27200, src: "ap09/grua.jpg", lado: "izq", etiqueta: "Mono Zabaleta y Kinito Méndez" },
    { tipo: "sobria", desdeMs: 27250, hastaMs: 34000, antetitulo: "Vallenato y merengue dominicano", titulo: "Una hermandad" },
  ],
  palabrasClave: ["merengue", "Elder", "Eddy", "Herrera,", "Churo", "Sergio", "Vargas,", "Mono", "Zabaleta", "Kinito", "Méndez.", "hermandad"],
};
