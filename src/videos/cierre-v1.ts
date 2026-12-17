import type { PlanNoticia } from "../NoticiaHoy";

// 18 dic – Cierre de año: agradecimiento, Las 50 Cardenales del Año (24 dic) y despedida del 2026 (31 dic)
export const plan: PlanNoticia = {
  video: "cierre/v-cut.mp4",
  subtitulos: "cierre/v-cut-captions.json",
  seccion: "Cierre de año",
  apoyos: [{ desdeMs: 22050, hastaMs: 31950, src: "ap17/las50.jpg", proporcion: 1 }],
  tarjetas: [
    { tipo: "sobria", desdeMs: 100, hastaMs: 3350, antetitulo: "Amigos cardenalistas", titulo: "¡Gracias!" },
    { tipo: "sobria", desdeMs: 3400, hastaMs: 9850, antetitulo: "En nombre de la Dirección General", titulo: "Mercy Edith Fernández Pacheco" },
    { tipo: "sobria", desdeMs: 9900, hastaMs: 13850, antetitulo: "Y de nuestro equipo", titulo: "Adaluz Trespalacios · Rafael Pérez Jr." },
    { tipo: "sobria", desdeMs: 13900, hastaMs: 22000, antetitulo: "Conectados cada día con", titulo: "Las noticias del folclor vallenato" },
    {
      tipo: "cifras",
      desdeMs: 32000,
      hastaMs: 38150,
      antetitulo: "Las 50 Cardenales del Año · 2 a 6 p. m.",
      cifras: [{ numero: "24", texto: "De diciembre" }],
    },
    {
      tipo: "cifras",
      desdeMs: 38200,
      hastaMs: 55600,
      antetitulo: "En vivo desde la cabina Cardenal",
      cifras: [{ numero: "31", texto: "Despedimos el 2026" }],
    },
    { tipo: "sobria", desdeMs: 55650, hastaMs: 66900, antetitulo: "Cardenal Stereo 91.7 FM", titulo: "La emisora más escuchada en La Guajira" },
  ],
  palabrasClave: ["Cardenalistas,", "Mercy", "Adaluz", "Rafael", "24", "50", "Cardenales", "31", "2027.", "Stereo"],
};
