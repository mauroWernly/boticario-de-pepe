import { SectionHead } from "@/components/site/section-head";

const promises: Array<{ item: string; note: string; val: string }> = [
  {
    item: "Preparación individual",
    note: "Cada frasco se arma de a uno, a mano.",
    val: "Siempre",
  },
  {
    item: "Colores, pigmentos y texturas",
    note: "Combinados y seleccionados para cada pieza.",
    val: "A mano",
  },
  {
    item: "Etiquetas de fórmula antigua",
    note: "Cada una recuerda a una botica de otro tiempo.",
    val: "De época",
  },
  {
    item: "Pedidos personalizados",
    note: "Videojuegos, historias y de lo que sea.",
    val: "A medida",
  },
];

/** Capítulo III — El gabinete: libro de cuentas con promesas verificables. */
export function Ledger() {
  return (
    <section id="el-gabinete" className="ch" aria-labelledby="titulo-gabinete">
      <div className="wrap">
        <SectionHead
          chapter="Capítulo III — El gabinete"
          title={
            <>
              Lo que hay dentro del <em>frasco</em>
            </>
          }
          id="titulo-gabinete"
        />
        <div className="ledger-grid">
          <div className="reveal">
            <div className="ledger-h sc">
              <span>En cada frasco</span>
              <span>La botica</span>
            </div>
            <ul className="ledger">
              {promises.map((row) => (
                <li className="row" key={row.item}>
                  <span className="item">
                    {row.item}
                    <small>{row.note}</small>
                  </span>
                  <span className="lead" aria-hidden="true" />
                  <span className="val">{row.val}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="skip reveal" aria-label="Notas pendientes">
            <div className="skip-block">
              <span className="sc">Pendiente de confirmar</span>
              <h3>Lo que no vas a encontrar</h3>
              <p>
                La lista de lo que la botica no ofrece está pendiente de
                confirmar con la botica. Preferimos no inventarla.
              </p>
            </div>
            <div className="skip-block">
              <span className="sc">Canal pendiente</span>
              <h3>Pedidos a medida</h3>
              <p>
                Tomamos encargos inspirados en videojuegos, historias y de lo
                que sea. El canal de contacto todavía está pendiente de
                definir.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
