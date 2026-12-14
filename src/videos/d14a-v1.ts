import type { PlanNoticia } from "../NoticiaHoy";

// 14 dic – Silvestre Dangond anuncia "Vivir bonito", su álbum número 18
export const plan: PlanNoticia = {
  video: "d14a/v-cut.mp4",
  subtitulos: "d14a/v-cut-captions.json",
  seccion: "Noticias vallenatas",
  // Cierre: la portada a pantalla completa
  apoyos: [{ desdeMs: 36600, hastaMs: 45550, src: "ap14/vivir-bonito.jpg", proporcion: 1 }],
  tarjetas: [
    { tipo: "artistas", desdeMs: 1100, hastaMs: 5500, artistas: [{ nombre: "Silvestre Dangond", ms: 1130 }] },
    { tipo: "cifras", desdeMs: 5550, hastaMs: 10750, antetitulo: "Su álbum número", cifras: [{ numero: "18", texto: "En su carrera" }] },
    { tipo: "portada", desdeMs: 10800, hastaMs: 15100, src: "ap14/vivir-bonito.jpg", lado: "izq", etiqueta: "Nuevo álbum" },
    { tipo: "cifras", desdeMs: 15150, hastaMs: 25350, antetitulo: "De compositores amigos", cifras: [{ numero: "12", texto: "Canciones inéditas" }] },
    { tipo: "sobria", desdeMs: 25400, hastaMs: 36550, antetitulo: "Buenos comentarios", titulo: "El silvestrismo está de fiesta" },
  ],
  palabrasClave: ["Silvestre", "Dangond", "Dangond.", "18", "\"Vivir", "12", "inéditas", "silvestrismo"],
};
