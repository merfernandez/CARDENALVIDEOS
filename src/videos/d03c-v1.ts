import type { PlanNoticia } from "../NoticiaHoy";

// 3 dic – El Puma del Vallenato presenta su álbum "Volvían a ser"
export const plan: PlanNoticia = {
  video: "d03c/v-cut.mp4",
  subtitulos: "d03c/v-cut-captions.json",
  seccion: "Noticias vallenatas",
  tarjetas: [
    { tipo: "sobria", desdeMs: 100, hastaMs: 3700, antetitulo: "Presenta su álbum", titulo: "El Puma del Vallenato" },
    { tipo: "cancion", desdeMs: 3750, hastaMs: 6650, etiqueta: "Nuevo álbum", titulo: "Volvían a ser", detalle: "El Puma del Vallenato" },
    { tipo: "sobria", desdeMs: 6700, hastaMs: 9100, antetitulo: "Una producción con", titulo: "10 canciones" },
    { tipo: "sobria", desdeMs: 10100, hastaMs: 13700, antetitulo: "Compositores", titulo: "Iván Calderón · Alejandro Sarmiento" },
    { tipo: "sobria", desdeMs: 13750, hastaMs: 19600, antetitulo: "Compositores", titulo: "Rolando Ochoa · Fabián Corrales" },
    { tipo: "sobria", desdeMs: 19650, hastaMs: 27650, antetitulo: "Con el acordeón de", titulo: "Harold Ortega" },
    { tipo: "cancion", desdeMs: 27700, hastaMs: 32000, etiqueta: "Ya disponible", titulo: "Volvían a ser", detalle: "En todas las plataformas digitales" },
  ],
  palabrasClave: ["Puma", "\"Volvían", "10", "Iván", "Alejandro", "Rolando", "Fabián", "Harold", "Ortega"],
};
