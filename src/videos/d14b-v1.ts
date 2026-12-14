import type { PlanNoticia } from "../NoticiaHoy";

// 14 dic – "Mensaje de Navidad" cumple 46 años (crónica en Diario del Norte)
export const plan: PlanNoticia = {
  video: "d14b/v-cut.mp4",
  subtitulos: "d14b/v-cut-captions.json",
  seccion: "Noticias vallenatas",
  apoyos: [
    // El disco de 1980
    {
      desdeMs: 19350,
      hastaMs: 27900,
      src: "ap14/fanaticada.jpg",
      proporcion: 1,
      etiqueta: "1980 · Diomedes Díaz y «Colacho» Mendoza",
    },
    // La crónica de hoy en Diario del Norte
    { desdeMs: 27950, hastaMs: 40000, src: "ap14/cronica.jpg", proporcion: 1080 / 1658 },
  ],
  tarjetas: [
    {
      tipo: "cancion",
      desdeMs: 6700,
      hastaMs: 15550,
      etiqueta: "Un clásico de la temporada",
      titulo: "Mensaje de Navidad",
      detalle: "46 años en los hogares colombianos",
    },
    { tipo: "sobria", desdeMs: 15600, hastaMs: 19300, antetitulo: "Lo recordó su compositor", titulo: "Rosendo Romero" },
  ],
  palabrasClave: ["\"Mensaje", "46", "Rosendo", "Romero.", "1980", "Diomedes", "Díaz"],
};
