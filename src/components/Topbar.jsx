export default function Topbar() {
  return (
    <header className="topbar">
      <div className="topbar-brand">
        <span className="word-mark" aria-hidden="true">W</span>
        <span>Word</span>
      </div>
      <div className="document-name">
        <span>Documento de trabajo</span>
        <span className="saved-indicator">Guardado en este equipo</span>
      </div>
      <button className="share-button" type="button">Compartir</button>
    </header>
  );
}
