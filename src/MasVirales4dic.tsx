// "Las Más Virales" del viernes 4 de diciembre. Tiempos en ms del video ya sin silencios.
import { Video } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile, useVideoConfig } from "remotion";
import { ApoyoSobrio } from "./ApoyoSobrio";
import { CierreNoticias } from "./CierreNoticias";
import { Bajar, LogoFijo, Separador } from "./MasViralesVideo";
import { RotuloNoticia } from "./RotuloNoticia";
import { Subtitulos } from "./Subtitulos";
import { TarjetaCancion, TarjetaSobria } from "./TarjetasNoticia";

const VIDEO = "mv04/v-cut.mp4";
export const DURACION_MV4DIC_VIDEO_MS = 86700;
export const DURACION_MV4DIC_MS = DURACION_MV4DIC_VIDEO_MS + 4000;

const f = (ms: number, fps: number) => Math.round((ms / 1000) * fps);

const SEPARADORES = [
  { desdeMs: 7850, hastaMs: 9250, numero: 1, titulo: "Lideran en Spotify", detalle: "Silvestre · Celedón · Peter" },
  { desdeMs: 35650, hastaMs: 37050, numero: 2, titulo: "Elder Dayán Díaz", detalle: "Tendencia en TikTok" },
  { desdeMs: 51600, hastaMs: 53000, numero: 3, titulo: "Lanzamientos de la semana", detalle: "Iván Villazón · Daniel y Jafid · Churo" },
];

// Apoyos a pantalla completa con fondo difuminado (sin audio)
const APOYOS = [
  { desdeMs: 26900, hastaMs: 30400, src: "ap04/celedon-spotify.jpg", proporcion: 1 },
  { desdeMs: 30450, hastaMs: 35600, src: "ap04/peter-spotify.jpg", proporcion: 1 },
  { desdeMs: 37100, hastaMs: 45850, src: "ap04/elder.mp4", desdeSeg: 5, proporcion: 1080 / 1920 },
  { desdeMs: 55000, hastaMs: 62250, src: "ap30/ivan.mp4", desdeSeg: 1, proporcion: 1 },
  { desdeMs: 62300, hastaMs: 66900, src: "ap26/la-formula.jpg", proporcion: 1 },
  { desdeMs: 66950, hastaMs: 73300, src: "ap30/churo.mp4", desdeSeg: 25, proporcion: 1280 / 720 },
];

type Tarjeta = { desdeMs: number; hastaMs: number; el: React.ReactNode };
const sobria = (desdeMs: number, hastaMs: number, antetitulo: string, titulo: string): Tarjeta => ({
  desdeMs,
  hastaMs,
  el: <TarjetaSobria antetitulo={antetitulo} titulo={titulo} />,
});

const TARJETAS: Tarjeta[] = [
  // #1
  sobria(9300, 13850, "Lideran en Spotify", "Silvestre, Celedón y Peter"),
  sobria(13900, 22450, "Informe anual de Spotify", "El vallenato no se quedó atrás"),
  sobria(22500, 26850, "Silvestre Dangond", "Más de 22 millones de oyentes"),
  // #2
  {
    desdeMs: 45900,
    hastaMs: 51550,
    el: <TarjetaCancion etiqueta="Autoría de Omar Geles · 2022" titulo="Mi tóxica bella" detalle="+900 mil videos en TikTok" />,
  },
  // #3
  sobria(53050, 54950, "Lanzamientos", "De la semana"),
  sobria(73350, 86650, "Cardenal Stereo · Sistema Cardenal", "Las 3 más importantes del folclor"),
];

export const MasVirales4dic: React.FC = () => {
  const { fps } = useVideoConfig();
  const tramo = (t: { desdeMs: number; hastaMs: number }) => ({
    from: f(t.desdeMs, fps),
    durationInFrames: f(t.hastaMs - t.desdeMs, fps),
  });
  const cierre = f(DURACION_MV4DIC_VIDEO_MS, fps);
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
        src="mv04/v-cut-captions.json"
        hastaMs={DURACION_MV4DIC_VIDEO_MS}
        palabrasClave={[
          "silvestre", "dangond,", "dangond", "celedón", "peter", "manjarrés", "spotify.", "22", "14", "7",
          "elder", "dayán", "tiktok", "\"mi", "900", "geles", "iván", "villazón", "\"por", "daniel", "jafid",
          "\"la", "churo", "sergio", "\"tiktokera\".",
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
