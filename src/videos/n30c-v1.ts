import type { PlanNoticia } from "../NoticiaHoy";

// 30 nov – Elder Dayán Díaz: "Mi tóxica bella" es tendencia
export const plan: PlanNoticia = {
  video: "n30c/v-cut.mp4",
  subtitulos: "n30c/v-cut-captions.json",
  seccion: "Noticias vallenatas",
  // Elder cantando (selfie cuadrada, sin audio) a pantalla completa con fondo difuminado
  apoyos: [{ desdeMs: 30700, hastaMs: 36800, src: "ap30/elder.mp4", desdeSeg: 20, proporcion: 1, etiqueta: "Elder Dayán Díaz" }],
  tarjetas: [
    {
      tipo: "cancion",
      desdeMs: 2850,
      hastaMs: 8300,
      etiqueta: "La nueva tendencia",
      titulo: "Mi tóxica bella",
      detalle: "Elder Dayán Díaz y La Máquina",
    },
    { tipo: "artistas", desdeMs: 8350, hastaMs: 11200, artistas: [{ nombre: "Elder Dayán Díaz", ms: 8540 }] },
    { tipo: "sobria", desdeMs: 11250, hastaMs: 17800, antetitulo: "Autoría del inolvidable compositor", titulo: "Omar Geles Suárez" },
    { tipo: "cifras", desdeMs: 17850, hastaMs: 25700, antetitulo: "En TikTok, casi", cifras: [{ numero: "900 mil", texto: "Videos" }] },
    {
      tipo: "cifras",
      desdeMs: 25750,
      hastaMs: 30650,
      antetitulo: "Coreada en la Feria de la Chinita",
      cifras: [{ numero: "+50 mil", texto: "Personas" }],
    },
    { tipo: "cifras", desdeMs: 36850, hastaMs: 41450, antetitulo: "Balance del 2026", cifras: [{ numero: "100%", texto: "Positivo" }] },
    {
      tipo: "lista",
      desdeMs: 41500,
      hastaMs: 52650,
      titulo: "Su 2026",
      items: [
        { texto: "Lanzamientos en la televisión", ms: 42647 },
        { texto: "Giras nacionales", ms: 46593 },
        { texto: "Gran proyección", ms: 49642 },
      ],
    },
  ],
  palabrasClave: ["\"Mi", "tendencia", "Elder", "Dayán", "Omar", "Geles", "900", "50", "100%", "positivo:"],
};
