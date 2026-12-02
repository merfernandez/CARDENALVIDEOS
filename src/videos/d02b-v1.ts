import type { PlanNoticia } from "../NoticiaHoy";

// 2 dic – Jorge Celedón: ferias de fin de año y nominación de "Me voy de ti"
export const plan: PlanNoticia = {
  video: "d02b/v-cut.mp4",
  subtitulos: "d02b/v-cut-captions.json",
  seccion: "Noticias vallenatas",
  // Celedón en tarima (sin audio) a pantalla completa
  apoyos: [
    { desdeMs: 16550, hastaMs: 20750, src: "ap02/celedon.mp4", desdeSeg: 2, proporcion: 1080 / 1920 },
    { desdeMs: 37850, hastaMs: 47200, src: "ap02/celedon.mp4", desdeSeg: 25, proporcion: 1080 / 1920 },
  ],
  tarjetas: [
    { tipo: "artistas", desdeMs: 150, hastaMs: 4950, artistas: [{ nombre: "Jorge Celedón", ms: 190 }] },
    {
      tipo: "lista",
      desdeMs: 7600,
      hastaMs: 16500,
      titulo: "Su show internacional en",
      items: [
        { texto: "Feria de Cali", ms: 8610 },
        { texto: "Feria de Manizales", ms: 9710 },
        { texto: "Fiestas del 20 de Enero", ms: 11410 },
      ],
    },
    {
      tipo: "cancion",
      desdeMs: 20800,
      hastaMs: 30600,
      etiqueta: "Nominada · Vallenato más sonado",
      titulo: "Me voy de ti",
      detalle: "Autoría de Rafa Manjarrés",
    },
    { tipo: "sobria", desdeMs: 30650, hastaMs: 37800, antetitulo: "Se puede convertir en", titulo: "La canción vallenata del año" },
  ],
  palabrasClave: ["Jorge", "Celedón,", "Celedón", "Jorgito", "Cali,", "Manizales", "Enero,", "nominado", "\"Me", "ti\"", "Rafa", "Manjarrés"],
};
