import type { PlanNoticia } from "../NoticiaHoy";

// 10 dic – Luifer Cuello y Manuel Julián: "La chocha" ya disponible (carnavales 2027)
export const plan: PlanNoticia = {
  video: "d10b/v-cut.mp4",
  subtitulos: "d10b/v-cut-captions.json",
  seccion: "Noticias vallenatas",
  apoyos: [{ desdeMs: 21600, hastaMs: 32950, src: "ap07/luifer.mp4", desdeSeg: 5, proporcion: 1080 / 1920 }],
  tarjetas: [
    {
      tipo: "artistas",
      desdeMs: 3800,
      hastaMs: 6250,
      artistas: [
        { nombre: "Luifer Cuello", ms: 3850 },
        { nombre: "Manuel Julián", ms: 5130 },
      ],
    },
    { tipo: "portada", desdeMs: 6300, hastaMs: 14700, src: "ap07/luifer.jpg", lado: "izq", etiqueta: "Bullerengue adaptado al vallenato" },
    { tipo: "sobria", desdeMs: 14750, hastaMs: 21550, antetitulo: "Se proyecta como el éxito de los", titulo: "Carnavales 2027" },
    { tipo: "cancion", desdeMs: 33000, hastaMs: 41850, etiqueta: "Ya disponible", titulo: "La chocha", detalle: "En Cardenal Stereo 91.7" },
  ],
  palabrasClave: ["Luifer", "Cuello", "Manuel", "Julián,", "\"La", "bullerengue", "carnavales", "2027", "Stereo"],
};
