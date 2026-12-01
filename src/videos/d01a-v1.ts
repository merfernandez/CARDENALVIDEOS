import type { PlanNoticia } from "../NoticiaHoy";

// 1 dic – Mario Cerchar y Chucho Ocampo: 32 conciertos en diciembre y el DVD "Al piso"
export const plan: PlanNoticia = {
  video: "d01a/v-cut.mp4",
  subtitulos: "d01a/v-cut-captions.json",
  seccion: "Noticias vallenatas",
  // "…formato en vivo al mejor estilo de Mario Cerchar" → William en ventana, el show habla solo
  ventana: [
    {
      desdeMs: 29800,
      hastaMs: 37900,
      apoyos: [{ src: "ap01/mario.mp4", hastaMs: 37900, desdeSeg: 3, posicion: "abajo" }],
    },
  ],
  tarjetas: [
    {
      tipo: "artistas",
      desdeMs: 5100,
      hastaMs: 8750,
      artistas: [
        { nombre: "Mario Cerchar", ms: 5130 },
        { nombre: "Chucho Ocampo", ms: 6330 },
      ],
    },
    { tipo: "cifras", desdeMs: 8800, hastaMs: 13800, antetitulo: "Del 4 al 30 de diciembre", cifras: [{ numero: "32", texto: "Conciertos" }] },
    { tipo: "sobria", desdeMs: 13850, hastaMs: 23450, antetitulo: "Lo confirmó su mánager", titulo: "Luchito Quintero" },
    { tipo: "cancion", desdeMs: 26100, hastaMs: 29750, etiqueta: "DVD en vivo", titulo: "Al piso", detalle: "Mario Cerchar y Chucho Ocampo" },
  ],
  palabrasClave: ["Mario", "Cerchar", "Chucho", "Ocampo", "32", "conciertos", "Luchito", "Quintero,", "DVD", "\"Al"],
};
