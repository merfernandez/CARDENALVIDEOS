import type { PlanNoticia } from "../NoticiaHoy";

// 14 dic – Haffit David: reconocimiento "Talento y Proyección Artística 2026"
export const plan: PlanNoticia = {
  video: "d14c/v-cut.mp4",
  subtitulos: "d14c/v-cut-captions.json",
  seccion: "Noticias vallenatas",
  tarjetas: [
    { tipo: "artistas", desdeMs: 1300, hastaMs: 4400, artistas: [{ nombre: "Haffit David", ms: 2450 }] },
    { tipo: "sobria", desdeMs: 4450, hastaMs: 10350, antetitulo: "Reconocimiento", titulo: "Talento y Proyección Artística 2026" },
    { tipo: "sobria", desdeMs: 10400, hastaMs: 16950, antetitulo: "Cámara Internacional de la Mujer", titulo: "Congreso de la República" },
    { tipo: "sobria", desdeMs: 17000, hastaMs: 26200, antetitulo: "Agradeció a", titulo: "Dios, su familia y sus seguidores" },
    { tipo: "cancion", desdeMs: 26250, hastaMs: 31050, etiqueta: "Su primer álbum", titulo: "Zúmbalo", detalle: "Haffit David" },
    { tipo: "sobria", desdeMs: 31100, hastaMs: 38600, antetitulo: "Se proyecta para el 2027", titulo: "Giras nacionales e internacionales" },
    { tipo: "sobria", desdeMs: 38650, hastaMs: 42650, antetitulo: "En diciembre", titulo: "Actuando por toda Colombia" },
  ],
  palabrasClave: ["Haffit", "David,", "David", "\"Talento", "Congreso", "\"Zúmbalo\".", "2027", "giras"],
};
