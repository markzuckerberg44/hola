import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-heading">Espacio de trabajo</div>
      <nav className="sidebar-nav" aria-label="Navegación del documento">
        <NavLink to="/" end className={({ isActive }) => isActive ? "sidebar-link active" : "sidebar-link"}>
          <span className="sidebar-icon" aria-hidden="true">▤</span>
          <span>Documento actual</span>
        </NavLink>
      </nav>
      <div className="sidebar-footer">Archivos recientes</div>
    </aside>
  );
}
