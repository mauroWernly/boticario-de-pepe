import type { CSSProperties } from "react";

import { SectionHead } from "@/components/site/section-head";

/** Capítulo I — La botica: manifiesto real con capitular y marginalia. */
export function Manifesto() {
  return (
    <section id="la-botica" className="ch" aria-labelledby="titulo-botica">
      <div className="wrap">
        <SectionHead
          chapter="Capítulo I — La botica"
          title={
            <>
              Entre la alquimia y la <em>magia</em>
            </>
          }
          id="titulo-botica"
        />
        <div className="folio">
          <div
            className="prose reveal"
            style={{ "--i": 0 } as CSSProperties}
          >
            <p className="dropcap">
              La filosofía del apotecario: En algún lugar entre la alquimia, la
              botánica y la magia, existe un universo dedicado a la creación de
              objetos extraordinarios. Inspirados en las antiguas farmacias,
              los laboratorios olvidados y los gabinetes de curiosidades,
              elaboramos pociones decorativas que evocan otros tiempos y
              despiertan nuevas historias.
            </p>
            <p>
              Cada frasco es preparado individualmente, combinando colores,
              pigmentos, texturas y elementos cuidadosamente seleccionados.
            </p>
            <p>
              Sus etiquetas recuerdan antiguas fórmulas; sus nombres sugieren
              ingredientes imposibles y sus contenidos parecen guardar secretos
              que nunca terminan de revelarse.
            </p>
          </div>

          <aside
            className="margin reveal"
            style={{ "--i": 1 } as CSSProperties}
            aria-label="Notas al margen"
          >
            <p>
              <b>01 · Preparación individual</b>
              Cada frasco se arma de a uno, combinando colores, pigmentos y
              texturas elegidos para esa pieza.
            </p>
            <p>
              <b>02 · Etiquetas de fórmula antigua</b>
              Recuerdan a las fórmulas de una botica de otro tiempo; los
              nombres sugieren ingredientes imposibles.
            </p>
            <p>
              <b>03 · Pedidos a medida</b>
              También tomamos encargos inspirados en videojuegos, historias y
              de lo que sea.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
