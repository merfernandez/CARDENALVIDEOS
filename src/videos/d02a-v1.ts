import type { PlanNoticia } from "../NoticiaHoy";

// 2 dic – Peter Manjarrés: "Yo soy feliz", éxito de fin de año (San Andrés de Sotavento)
export const plan: PlanNoticia = {
  video: "d02a/v-cut.mp4",
  subtitulos: "d02a/v-cut-captions.json",
  seccion: "Noticias vallenatas",
  // Show en San Andrés de Sotavento (sin audio y sin el texto pegado de arriba)
  apoyos: [
    {
      desdeMs: 16450,
      hastaMs: 25800,
      src: "ap02/peter.mp4",
      desdeSeg: 8,
      proporcion: 1080 / 1380,
      etiqueta: "San Andrés de Sotavento",
    },
  ],
  tarjetas: [
    { tipo: "cancion", desdeMs: 1100, hastaMs: 5300, etiqueta: "Éxito de fin de año", titulo: "Yo soy feliz", detalle: "Peter Manjarrés" },
    {
      tipo: "artistas",
      desdeMs: 6900,
      hastaMs: 10200,
      artistas: [
        { nombre: "Peter Manjarrés", ms: 6910 },
        { nombre: "Luis José Villa", ms: 8990 },
      ],
    },
    { tipo: "sobria", desdeMs: 12400, hastaMs: 16400, antetitulo: "Un momento muy especial en", titulo: "San Andrés de Sotavento" },
    { tipo: "sobria", desdeMs: 25850, hastaMs: 32250, antetitulo: "«Yo soy feliz»", titulo: "Todo un suceso musical" },
    { tipo: "sobria", desdeMs: 32300, hastaMs: 36100, antetitulo: "Fin de año con El Luchador", titulo: "Peter Manjarrés" },
  ],
  palabrasClave: ["\"Yo", "feliz\"", "Peter", "Manjarrés", "Luis", "Villa.", "Sotavento", "suceso"],
};
