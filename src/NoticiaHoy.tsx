import { Bajar } from "./MasViralesVideo";
import { Video } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile, useVideoConfig } from "remotion";
import { z } from "zod";
import { ApoyoSobrio, type ApoyoPlan } from "./ApoyoSobrio";
import { CierreNoticias } from "./CierreNoticias";
import { FotoEsquina, type FotoPlan } from "./FotoEsquina";
import { PortadaAlbum } from "./PortadaAlbum";
import { VideoConVentana, type VentanaPlan } from "./VentanaPresentador";
import { ApoyoCompleto, type TramoDividido } from "./PantallaDividida";
import { ROJO } from "./brand";
import { RotuloNoticia } from "./RotuloNoticia";
import { Subtitulos } from "./Subtitulos";
import {
  TarjetaArtistas,
  TarjetaCancion,
  TarjetaCifras,
  TarjetaLista,
  TarjetaRedes,
  TarjetaSobria,
} from "./TarjetasNoticia";
import { plan as v1 } from "./videos/hoy-v1";
import { plan as v2 } from "./videos/hoy-v2";
import { plan as v3 } from "./videos/hoy-v3";
import { plan as d29v1 } from "./videos/d29-v1";
import { plan as d29v2 } from "./videos/d29-v2";
import { plan as d29v3 } from "./videos/d29-v3";
import { plan as n3v1 } from "./videos/n3-v1";
import { plan as chv1 } from "./videos/ch-v1";
import { plan as rpv1 } from "./videos/rp-v1";
import { plan as fsv1 } from "./videos/fs-v1";
import { plan as ivv1 } from "./videos/iv-v1";
import { plan as bov1 } from "./videos/bo-v1";
import { plan as drv1 } from "./videos/dr-v1";
import { plan as cbv1 } from "./videos/cb-v1";
import { plan as v2nv1 } from "./videos/v2n-v1";
import { plan as fcv1 } from "./videos/fc-v1";
import { plan as lhv1 } from "./videos/lh-v1";
import { plan as esv1 } from "./videos/es-v1";
import { plan as hdv1 } from "./videos/hd-v1";
import { plan as v10bv1 } from "./videos/v10b-v1";
import { plan as v10cv1 } from "./videos/v10c-v1";
import { plan as ch2v1 } from "./videos/ch2-v1";
import { plan as v11bv1 } from "./videos/v11b-v1";
import { plan as v11cv1 } from "./videos/v11c-v1";
import { plan as egv1 } from "./videos/eg-v1";
import { plan as n17av1 } from "./videos/n17a-v1";
import { plan as n17bv1 } from "./videos/n17b-v1";
import { plan as n18av1 } from "./videos/n18a-v1";
import { plan as n18bv1 } from "./videos/n18b-v1";
import { plan as n19av1 } from "./videos/n19a-v1";
import { plan as n19bv1 } from "./videos/n19b-v1";
import { plan as n23av1 } from "./videos/n23a-v1";
import { plan as n23bv1 } from "./videos/n23b-v1";
import { plan as n23cv1 } from "./videos/n23c-v1";
import { plan as n24av1 } from "./videos/n24a-v1";
import { plan as n24bv1 } from "./videos/n24b-v1";
import { plan as n24cv1 } from "./videos/n24c-v1";
import { plan as n25av1 } from "./videos/n25a-v1";
import { plan as n25bv1 } from "./videos/n25b-v1";
import { plan as n25cv1 } from "./videos/n25c-v1";
import { plan as n26av1 } from "./videos/n26a-v1";
import { plan as n26bv1 } from "./videos/n26b-v1";
import { plan as n26cv1 } from "./videos/n26c-v1";
import { plan as n30av1 } from "./videos/n30a-v1";
import { plan as n30bv1 } from "./videos/n30b-v1";
import { plan as n30cv1 } from "./videos/n30c-v1";
import { plan as d01av1 } from "./videos/d01a-v1";
import { plan as d01bv1 } from "./videos/d01b-v1";
import { plan as d01cv1 } from "./videos/d01c-v1";
import { plan as d02av1 } from "./videos/d02a-v1";
import { plan as d02bv1 } from "./videos/d02b-v1";
import { plan as d03av1 } from "./videos/d03a-v1";
import { plan as d03bv1 } from "./videos/d03b-v1";
import { plan as d03cv1 } from "./videos/d03c-v1";
import { plan as d07av1 } from "./videos/d07a-v1";
import { plan as d07bv1 } from "./videos/d07b-v1";
import { plan as d09av1 } from "./videos/d09a-v1";
import { plan as d10av1 } from "./videos/d10a-v1";
import { plan as d10bv1 } from "./videos/d10b-v1";
import { plan as d14av1 } from "./videos/d14a-v1";
import { plan as d14bv1 } from "./videos/d14b-v1";
import { plan as d14cv1 } from "./videos/d14c-v1";
import { plan as d16av1 } from "./videos/d16a-v1";
import { plan as d16bv1 } from "./videos/d16b-v1";
import { plan as d16cv1 } from "./videos/d16c-v1";
import { plan as d17bv1 } from "./videos/d17b-v1";
import { plan as cierrev1 } from "./videos/cierre-v1";
import { plan as d17fv1 } from "./videos/d17f-v1";

type Tramo = { desdeMs: number; hastaMs: number };
export type TarjetaPlan = Tramo &
  (
    | { tipo: "sobria"; antetitulo: string; titulo: string }
    | { tipo: "artistas"; artistas: { nombre: string; ms: number }[] }
    | { tipo: "cancion"; etiqueta: string; titulo: string; detalle: string }
    | { tipo: "redes"; texto: string; redes: string[] }
    | { tipo: "lista"; titulo: string; items: { texto: string; ms: number }[] }
    | { tipo: "portada"; src: string; lado: "izq" | "der"; etiqueta: string }
    | {
        tipo: "cifras";
        antetitulo: string;
        cifras: { numero: string; texto: string }[];
      }
  );

// Plan de una noticia del día: video de William, tarjetas, apoyos y cierre
export type PlanNoticia = {
  video: string;
  subtitulos: string;
  seccion: string;
  tarjetas: TarjetaPlan[];
  apoyos?: ApoyoPlan[];
  // Fotos de apoyo en las esquinas de arriba (no tapan la cara)
  fotos?: FotoPlan[];
  // El presentador se reduce a una ventana y el apoyo ocupa la pantalla
  ventana?: VentanaPlan[];
  // Apoyo a pantalla completa con cortina (la voz del presentador sigue)
  completa?: TramoDividido[];
  palabrasClave: string[];
  // Noticias serias: subtítulos sin recuadro ni pop
  sobrio?: boolean;
  // Cuando William está muy cerca de la cámara: tarjetas abajo, bajo los subtítulos
  tarjetasAbajo?: boolean;
};

export const PLANES_HOY = {
  v1,
  v2,
  v3,
  d29v1,
  d29v2,
  d29v3,
  n3v1,
  chv1,
  rpv1,
  fsv1,
  ivv1,
  bov1,
  drv1,
  cbv1,
  v2nv1,
  fcv1,
  lhv1,
  esv1,
  hdv1,
  v10bv1,
  v10cv1,
  ch2v1,
  v11bv1,
  v11cv1,
  egv1,
  n17av1,
  n17bv1,
  n18av1,
  n18bv1,
  n19av1,
  n19bv1,
  n23av1,
  n23bv1,
  n23cv1,
  n24av1,
  n24bv1,
  n24cv1,
  n25av1,
  n25bv1,
  n25cv1,
  n26av1,
  n26bv1,
  n26cv1,
  n30av1,
  n30bv1,
  n30cv1,
  d01av1,
  d01bv1,
  d01cv1,
  d02av1,
  d02bv1,
  d03av1,
  d03bv1,
  d03cv1,
  d07av1,
  d07bv1,
  d09av1,
  d10av1,
  d10bv1,
  d14av1,
  d14bv1,
  d14cv1,
  d16av1,
  d16bv1,
  d16cv1,
  d17bv1,
  cierrev1,
  d17fv1,
};

export const noticiaHoySchema = z.object({
  plan: z.enum(
    Object.keys(PLANES_HOY) as [
      keyof typeof PLANES_HOY,
      ...(keyof typeof PLANES_HOY)[],
    ],
  ),
  rotuloSeg: z.number(),
  cierreExtraSeg: z.number(),
});

const NOMBRE = "William de la Rosa";
const CARGO = "Director artístico del Sistema Cardenal";

const Posicion: React.FC<{ abajo?: boolean; children: React.ReactNode }> = ({
  abajo,
  children,
}) => (abajo ? <Bajar>{children}</Bajar> : <>{children}</>);

export const NoticiaHoy: React.FC<z.infer<typeof noticiaHoySchema>> = ({
  plan,
  rotuloSeg,
  cierreExtraSeg,
}) => {
  const { fps, durationInFrames } = useVideoConfig();
  const p = PLANES_HOY[plan];
  const f = (ms: number) => Math.round((ms / 1000) * fps);
  const cierre = durationInFrames - Math.round(cierreExtraSeg * fps);
  const tramo = (t: Tramo) => ({
    from: f(t.desdeMs),
    durationInFrames: f(t.hastaMs - t.desdeMs),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#111" }}>
      {p.ventana ? (
        <VideoConVentana src={p.video} tramos={p.ventana} />
      ) : (
        <Video src={staticFile(p.video)} objectFit="cover" />
      )}
      {p.apoyos ? <ApoyoSobrio apoyos={p.apoyos} /> : null}
      {p.completa ? (
        <ApoyoCompleto tramos={p.completa} colorLinea={ROJO} />
      ) : null}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(0,0,0,0.4) 100%)",
        }}
      />
      {(p.fotos ?? []).map((ft) => (
        <Sequence
          key={`foto-${ft.desdeMs}`}
          {...tramo(ft)}
          name={`Foto ${ft.src}`}
        >
          <FotoEsquina
            src={ft.src}
            lado={ft.lado}
            desdeSeg={ft.desdeSeg}
            encuadre={ft.encuadre}
          />
        </Sequence>
      ))}
      {p.tarjetas.map((t) => (
        <Sequence key={t.desdeMs} {...tramo(t)} name={t.tipo}>
          <Posicion abajo={p.tarjetasAbajo}>
            {t.tipo === "sobria" ? (
              <TarjetaSobria antetitulo={t.antetitulo} titulo={t.titulo} />
            ) : t.tipo === "cifras" ? (
              <TarjetaCifras antetitulo={t.antetitulo} cifras={t.cifras} />
            ) : t.tipo === "portada" ? (
              <PortadaAlbum src={t.src} lado={t.lado} etiqueta={t.etiqueta} />
            ) : t.tipo === "lista" ? (
              <TarjetaLista
                titulo={t.titulo}
                desdeMs={t.desdeMs}
                items={t.items}
              />
            ) : t.tipo === "redes" ? (
              <TarjetaRedes texto={t.texto} redes={t.redes} />
            ) : t.tipo === "artistas" ? (
              <TarjetaArtistas desdeMs={t.desdeMs} artistas={t.artistas} />
            ) : (
              <TarjetaCancion
                etiqueta={t.etiqueta}
                titulo={t.titulo}
                detalle={t.detalle}
              />
            )}
          </Posicion>
        </Sequence>
      ))}
      <Subtitulos
        src={p.subtitulos}
        hastaMs={(cierre / fps) * 1000}
        palabrasClave={p.palabrasClave}
        ocultos={[
          ...(p.ventana ?? []),
          ...(p.apoyos ?? []),
          ...(p.completa ?? []),
        ]}
        estilo={{
          fontSize: 54,
          top: 1250,
          borde: 9,
          agruparMs: 1700,
          sobrio: p.sobrio,
        }}
      />
      <Sequence
        from={6}
        durationInFrames={Math.round(rotuloSeg * fps) - 6}
        name="Rótulo William"
      >
        <RotuloNoticia
          seccion={p.seccion}
          nombre={NOMBRE}
          cargo={CARGO}
          instagram="wdelarosac"
        />
      </Sequence>
      <Sequence from={cierre} name="Cierre">
        <CierreNoticias
          seccion={p.seccion}
          invitacion="Síguenos en"
          web="www.cardenalstereo.com"
        />
      </Sequence>
    </AbsoluteFill>
  );
};
