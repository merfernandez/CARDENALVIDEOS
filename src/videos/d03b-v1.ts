import type { PlanNoticia } from "../NoticiaHoy";

// 3 dic – Hebert Vargas: primer artista del género en el Davi Arena de Medellín (4 dic)
export const plan: PlanNoticia = {
  video: "d03b/v-cut.mp4",
  subtitulos: "d03b/v-cut-captions.json",
  seccion: "Noticias vallenatas",
  tarjetas: [
    { tipo: "artistas", desdeMs: 800, hastaMs: 3300, artistas: [{ nombre: "Hebert Vargas", ms: 910 }] },
    { tipo: "sobria", desdeMs: 3350, hastaMs: 7500, antetitulo: "Primer artista del género en el", titulo: "Davi Arena de Medellín" },
    { tipo: "sobria", desdeMs: 7550, hastaMs: 10050, antetitulo: "La cita es este", titulo: "4 de diciembre" },
    { tipo: "sobria", desdeMs: 10100, hastaMs: 18600, antetitulo: "Un recorrido por sus éxitos", titulo: "30 años de trayectoria" },
    { tipo: "sobria", desdeMs: 18650, hastaMs: 25500, antetitulo: "4 de diciembre · Davi Arena", titulo: "Hebert Vargas, el romántico" },
  ],
  palabrasClave: ["Hebert", "Vargas", "Davi", "Arena", "Medellín.", "4", "30", "romántico"],
};
