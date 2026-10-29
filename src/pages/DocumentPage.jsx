export default function DocumentPage() {
  return (
    <main className="editor-area">
      <div className="toolbar" aria-label="Herramientas de formato">
        <span className="toolbar-select">Arial <span aria-hidden="true">⌄</span></span>
        <span className="toolbar-select size-select">12 <span aria-hidden="true">⌄</span></span>
        <span className="toolbar-divider" />
        <button className="tool-button" type="button" aria-label="Negrita"><strong>B</strong></button>
        <button className="tool-button italic" type="button" aria-label="Cursiva">I</button>
        <button className="tool-button underline" type="button" aria-label="Subrayado">U</button>
        <span className="toolbar-divider" />
        <button className="tool-button align-button" type="button" aria-label="Alinear texto">☰</button>
        <button className="tool-button list-button" type="button" aria-label="Lista">☷</button>
      </div>

      <section className="page-wrap" aria-label="Página del documento">
        <article className="document-page">
          <p className="document-kicker">REUNIÓN DE EQUIPO · 2026</p>
          <h1 className="document-title">Plan de trabajo</h1>
          <p className="document-lead">
            En este espacio podemos organizar las ideas principales del proyecto y
            convertirlas en tareas concretas.
          </p>
          <h2>Objetivo</h2>
          <p>
            Definir las prioridades de la semana, registrar acuerdos y mantener al
            equipo informado sobre los próximos pasos.
          </p>
          <h2>Próximos pasos</h2>
          <ul>
            <li>Revisar las tareas pendientes.</li>
            <li>Asignar responsables y fechas.</li>
            <li>Compartir el resumen con el equipo.</li>
          </ul>
          <p className="document-signature">Última edición: hoy</p>
        </article>
      </section>
    </main>
  );
}
