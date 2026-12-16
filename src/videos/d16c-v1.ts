import type { PlanNoticia } from "../NoticiaHoy";

// 16 dic – Elder Dayán Díaz: su gran año
export const plan: PlanNoticia = {
  video: "d16c/v-cut.mp4",
  subtitulos: "d16c/v-cut-captions.json",
  seccion: "Noticias vallenatas",
  apoyos: [
    // Homenaje al Binomio (sin audio)
    { desdeMs: 14150, hastaMs: 19500, src: "ap16/homenaje.mp4", desdeSeg: 20, proporcion: 1080 / 1920 },
    // Su unión con Carlos Rueda
    { desdeMs: 24750, hastaMs: 32950, src: "ap16/rueda.jpg", proporcion: 1 },
    // Jurado de Yo me llamo
    { desdeMs: 33000, hastaMs: 41400, src: "ap16/yomellamo.jpg", proporcion: 1080 / 1440, etiqueta: "Jurado de «Yo me llamo» · Caracol" },
  ],
  tarjetas: [
    { tipo: "artistas", desdeMs: 1400, hastaMs: 4200, artistas: [{ nombre: "Elder Dayán Díaz", ms: 1450 }] },
    { tipo: "sobria", desdeMs: 9500, hastaMs: 14100, antetitulo: "Oriundo de", titulo: "Fundación, Magdalena" },
    { tipo: "cancion", desdeMs: 19550, hastaMs: 24700, etiqueta: "Homenaje al Binomio", titulo: "Ponte chévere", detalle: "Canción del carnaval" },
    { tipo: "cancion", desdeMs: 41450, hastaMs: 48750, etiqueta: "Sensación viral en TikTok", titulo: "Mi tóxica bella", detalle: "Elder Dayán Díaz" },
    { tipo: "cifras", desdeMs: 48800, hastaMs: 55400, antetitulo: "En diciembre, con Carlos Rueda", cifras: [{ numero: "24", texto: "Conciertos" }] },
    { tipo: "sobria", desdeMs: 55450, hastaMs: 57250, antetitulo: "Elder Dayán Díaz", titulo: "¡Buena esa, cantor!" },
  ],
  palabrasClave: ["Elder", "Dayán", "Fundación,", "Binomio,", "\"Ponte", "Carlos", "Rueda,", "\"Yo", "\"Mi", "24"],
};
