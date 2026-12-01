import type { PlanNoticia } from "../NoticiaHoy";

// 1 dic – Mario Cerchar y Chucho Ocampo: 32 conciertos en diciembre y el DVD "Al piso"
export const plan: PlanNoticia = {
  video: "d01a/v-cut.mp4",
  subtitulos: "d01a/v-cut-captions.json",
  seccion: "Noticias vallenatas",
  // "…formato en vivo al mejor estilo de Mario Cerchar" → William en ventana, el show habla solo
  ventana: [
    {
      desdeMs: 27450,
      hastaMs: 37900,
      apoyos: [{ src: "ap01/mario.mp4", hastaMs: 37900, desdeSeg: 3, posicion: "abajo" }],
    },
  ],
  tarjetas: [
    {
      tipo: "artistas",
      desdeMs: 4800,
      hastaMs: 8800,
      artistas: [
        { nombre: "Mario Cerchar", ms: 4837 },
        { nombre: "Chucho Ocampo", ms: 6634 },
      ],
    },
    { tipo: "cifras", desdeMs: 8850, hastaMs: 13600, antetitulo: "Del 4 al 30 de diciembre", cifras: [{ numero: "32", texto: "Conciertos" }] },
    { tipo: "sobria", desdeMs: 13650, hastaMs: 23050, antetitulo: "Lo confirmó su mánager", titulo: "Luchito Quintero" },
    { tipo: "cancion", desdeMs: 23100, hastaMs: 27400, etiqueta: "DVD en vivo", titulo: "Al piso", detalle: "Mario Cerchar y Chucho Ocampo" },
  ],
  palabrasClave: ["Mario", "Cerchar", "Chucho", "Ocampo", "32", "conciertos", "Luchito", "Quintero,", "DVD", "\"Al"],
};
