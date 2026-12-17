import type { PlanNoticia } from "../NoticiaHoy";

// 17 dic – Peter Manjarrés: la tendencia de "Luchador" y "Yo soy feliz"
export const plan: PlanNoticia = {
  video: "d17b/v-cut.mp4",
  subtitulos: "d17b/v-cut-captions.json",
  seccion: "Noticias vallenatas",
  apoyos: [{ desdeMs: 22350, hastaMs: 29750, src: "ap17/luchador.jpg", proporcion: 1 }],
  tarjetas: [
    { tipo: "portada", desdeMs: 300, hastaMs: 4650, src: "ap17/luchador.jpg", lado: "izq", etiqueta: "Álbum «Luchador»" },
    { tipo: "artistas", desdeMs: 4700, hastaMs: 8000, artistas: [{ nombre: "Peter Manjarrés", ms: 4730 }] },
    { tipo: "sobria", desdeMs: 8050, hastaMs: 12050, antetitulo: "Mensajes y reportes", titulo: "A nivel nacional" },
    { tipo: "cancion", desdeMs: 12100, hastaMs: 22300, etiqueta: "Abandera «Luchador»", titulo: "Yo soy feliz", detalle: "Peter Manjarrés" },
  ],
  palabrasClave: ["\"Luchador\"", "Peter", "Manjarrés", "\"Yo", "feliz\",", "Caballero", "Colombia"],
};
