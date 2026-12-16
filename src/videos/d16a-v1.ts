import type { PlanNoticia } from "../NoticiaHoy";

// 16 dic – Silvestre Dangond: lanzamiento en vivo de "Vivir bonito" (4 de junio de 2027)
export const plan: PlanNoticia = {
  video: "d16a/v-cut.mp4",
  subtitulos: "d16a/v-cut-captions.json",
  seccion: "Noticias vallenatas",
  apoyos: [{ desdeMs: 30000, hastaMs: 34450, src: "ap14/vivir-bonito.jpg", proporcion: 1 }],
  tarjetas: [
    { tipo: "artistas", desdeMs: 1900, hastaMs: 8650, artistas: [{ nombre: "Silvestre Dangond", ms: 1950 }] },
    { tipo: "portada", desdeMs: 8700, hastaMs: 12200, src: "ap14/vivir-bonito.jpg", lado: "izq", etiqueta: "Su nuevo álbum" },
    { tipo: "cifras", desdeMs: 12250, hastaMs: 15300, antetitulo: "Lanzamiento en vivo", cifras: [{ numero: "4", texto: "De junio de 2027" }] },
    { tipo: "sobria", desdeMs: 15350, hastaMs: 19450, antetitulo: "En el Templo", titulo: "Parque de la Leyenda Vallenata" },
    { tipo: "cifras", desdeMs: 19500, hastaMs: 29950, antetitulo: "Arranca la preventa", cifras: [{ numero: "17", texto: "De diciembre" }] },
    { tipo: "sobria", desdeMs: 34500, hastaMs: 48700, antetitulo: "«Vivir bonito» · Álbum número 18", titulo: "Sus compositores" },
    {
      tipo: "cancion",
      desdeMs: 54400,
      hastaMs: 63650,
      etiqueta: "Lanzamiento · 4 de junio",
      titulo: "Vivir bonito",
      detalle: "Parque de la Leyenda Vallenata",
    },
  ],
  palabrasClave: ["Silvestre", "Dangond", "Dangond.", "\"Vivir", "4", "junio", "2027", "17", "preventa", "18."],
};
