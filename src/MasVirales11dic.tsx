// "Las Más Virales" del viernes 11 de diciembre. Tiempos en ms del video ya sin silencios.
import { Video } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile, useVideoConfig } from "remotion";
import { ApoyoSobrio } from "./ApoyoSobrio";
import { CierreNoticias } from "./CierreNoticias";
import { Bajar, LogoFijo, Separador } from "./MasViralesVideo";
import { RotuloNoticia } from "./RotuloNoticia";
import { Subtitulos } from "./Subtitulos";
import { TarjetaCancion, TarjetaSobria } from "./TarjetasNoticia";

const VIDEO = "mv11/v-cut.mp4";
export const DURACION_MV11DIC_VIDEO_MS = 89950;
export const DURACION_MV11DIC_MS = DURACION_MV11DIC_VIDEO_MS + 4000;

const f = (ms: number, fps: number) => Math.round((ms / 1000) * fps);

const SEPARADORES = [
  { desdeMs: 9350, hastaMs: 10750, numero: 1, titulo: "Diomedes Díaz", detalle: "El más sonado en Colombia" },
  { desdeMs: 40100, hastaMs: 41500, numero: 2, titulo: "Anunciaron su regreso", detalle: "Poncho Zuleta · Jean Carlos Centeno" },
  { desdeMs: 66250, hastaMs: 67650, numero: 3, titulo: "Lanzamiento de la semana", detalle: "Luifer Cuello y Manuel Julián" },
];

// Apoyos a pantalla completa con fondo difuminado (sin audio)
const APOYOS = [
  { desdeMs: 10800, hastaMs: 17000, src: "ap11/diomedes.jpg", proporcion: 736 / 414 },
  { desdeMs: 46900, hastaMs: 54200, src: "ap11/poncho.jpg", proporcion: 1, etiqueta: "Poncho Zuleta y El Cocha Molina" },
  { desdeMs: 57400, hastaMs: 62250, src: "ap11/jeank.jpg", proporcion: 630 / 400, etiqueta: "Jean Carlos Centeno" },
  { desdeMs: 67700, hastaMs: 74050, src: "ap07/luifer.mp4", desdeSeg: 25, proporcion: 1080 / 1920 },
  { desdeMs: 74100, hastaMs: 80700, src: "ap07/luifer.jpg", proporcion: 1 },
];

type Tarjeta = { desdeMs: number; hastaMs: number; el: React.ReactNode };
const sobria = (desdeMs: number, hastaMs: number, antetitulo: string, titulo: string): Tarjeta => ({
  desdeMs,
  hastaMs,
  el: <TarjetaSobria antetitulo={antetitulo} titulo={titulo} />,
});

const TARJETAS: Tarjeta[] = [
  // #1
  sobria(17050, 27800, "7 y 8 de diciembre", "La música del Cacique sonó en todas partes"),
  sobria(27850, 31700, "El más grande", "Diomedes Díaz"),
  sobria(31750, 40050, "22 de diciembre", "13 años de su partida"),
  // #2
  sobria(41550, 46850, "Dos artistas vallenatos", "Anunciaron su regreso"),
  sobria(54250, 57350, "Gira en enero por", "Estados Unidos"),
  sobria(62300, 66200, "Jean Carlos Centeno", "14 conciertos en Colombia y Venezuela"),
  // #3
  {
    desdeMs: 80750,
    hastaMs: 83850,
    el: <TarjetaCancion etiqueta="Luifer Cuello y Manuel Julián" titulo="La chocha" detalle="Éxito de temporada para el carnaval" />,
  },
  sobria(83900, 89900, "Cardenal Stereo · Sistema Cardenal", "¡Feliz fin de semana!"),
];

export const MasVirales11dic: React.FC = () => {
  const { fps } = useVideoConfig();
  const tramo = (t: { desdeMs: number; hastaMs: number }) => ({
    from: f(t.desdeMs, fps),
    durationInFrames: f(t.hastaMs - t.desdeMs, fps),
  });
  const cierre = f(DURACION_MV11DIC_VIDEO_MS, fps);
  return (
    <AbsoluteFill style={{ backgroundColor: "#111" }}>
      <Video src={staticFile(VIDEO)} objectFit="cover" />
      <ApoyoSobrio apoyos={APOYOS} />
      <AbsoluteFill
        style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(0,0,0,0.4) 100%)" }}
      />
      {TARJETAS.map((t) => (
        <Sequence key={t.desdeMs} {...tramo(t)}>
          <Bajar>{t.el}</Bajar>
        </Sequence>
      ))}
      <Subtitulos
        src="mv11/v-cut-captions.json"
        hastaMs={DURACION_MV11DIC_VIDEO_MS}
        palabrasClave={[
          "diomedes", "díaz,", "díaz.", "cacique", "13", "22", "poncho", "zuleta", "cocha\"", "molina,",
          "estados", "jean", "centeno,", "14", "luifer", "cuello", "manuel", "julián", "\"la", "chocha\",",
        ]}
        estilo={{ fontSize: 56, top: 1250, borde: 9, agruparMs: 1500 }}
        ocultos={[...SEPARADORES, ...APOYOS]}
      />
      <Sequence from={f(1300, fps)} durationInFrames={f(5000, fps)} name="Rótulo William">
        <RotuloNoticia
          seccion="Las más virales"
          nombre="William de la Rosa"
          cargo="Director artístico del Sistema Cardenal"
          instagram="wdelarosac"
        />
      </Sequence>
      <Sequence durationInFrames={cierre} name="Logo Las Más Virales">
        <LogoFijo />
      </Sequence>
      {SEPARADORES.map((s) => (
        <Sequence key={s.numero} {...tramo(s)} name={`Separador #${s.numero}`}>
          <Separador numero={s.numero} titulo={s.titulo} detalle={s.detalle} />
        </Sequence>
      ))}
      <Sequence from={cierre} name="Cierre">
        <CierreNoticias seccion="Las más virales" invitacion="Síguenos en" web="www.cardenalstereo.com" />
      </Sequence>
    </AbsoluteFill>
  );
};
