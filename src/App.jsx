import { Route, Routes } from "react-router-dom";
import Sidebar from "./components/Sidebar.jsx";
import Topbar from "./components/Topbar.jsx";
import DocumentPage from "./pages/DocumentPage.jsx";

function NotFoundPage() {
  return (
    <main className="not-found">
      <h1>Página no encontrada</h1>
      <p>La ruta solicitada todavía no existe en esta práctica.</p>
    </main>
  );
}

export default function App() {
  return (
    <div className="app-shell">
      <Topbar />
      <div className="workspace">
        <Sidebar />
        <Routes>
          <Route path="/" element={<DocumentPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
    </div>
  );
}
