import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import InicioPage from './pages/InicioPage';
import UsuariosPage from './pages/UsuariosPage';
import LibrosPage from './pages/LibrosPage';

function App() {
  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<InicioPage />} />
          <Route path="/usuarios" element={<UsuariosPage />} />
          <Route path="/libros" element={<LibrosPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className="bg-white border-t border-slate-200 py-4 text-center text-xs text-slate-500">
        Biblioteca Lecturas para Todos · Desarrollo Frontend II (PFY2202)
      </footer>
    </div>
  );
}

export default App;