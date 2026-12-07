import type { PlanNoticia } from "../NoticiaHoy";

// 7 dic – Luifer Cuello y Manuel Julián: "La chocha" (10 de diciembre) (tarjetas abajo)
export const plan: PlanNoticia = {
  video: "d07b/v-cut.mp4",
  subtitulos: "d07b/v-cut-captions.json",
  seccion: "Noticias vallenatas",
  tarjetasAbajo: true,
  apoyos: [
    // Portada de la canción
    { desdeMs: 2900, hastaMs: 7700, src: "ap07/luifer.jpg", proporcion: 1 },
    // "Luifer ha dado picaditos en redes sociales"
    { desdeMs: 10900, hastaMs: 18600, src: "ap07/luifer.mp4", desdeSeg: 25, proporcion: 1080 / 1920 },
  ],
  tarjetas: [
    { tipo: "sobria", desdeMs: 7750, hastaMs: 10850, antetitulo: "Fin de año y carnaval", titulo: "Luifer Cuello y Manuel Julián" },
    { tipo: "cancion", desdeMs: 18650, hastaMs: 21200, etiqueta: "Lo nuevo de Luifer Cuello", titulo: "La chocha", detalle: "Con Manuel Julián" },
    { tipo: "cifras", desdeMs: 21250, hastaMs: 26150, antetitulo: "En todas las plataformas", cifras: [{ numero: "10", texto: "De diciembre" }] },
  ],
  palabrasClave: ["Luifer", "Cuello", "Manuel", "Julián", "\"La", "chocha\",", "carnaval", "10", "diciembre"],
};
