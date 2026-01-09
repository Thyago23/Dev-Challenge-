import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import RepairForm from './components/RepairForm';
import VerifyPage from './components/VerifyPage';

function App() {
  return (
    <Router>
      {/* Eliminamos bg-gray-50 para que el fondo sea fluido con tus componentes */}
      <div className="min-h-screen bg-white font-sans">
        
        {/* Barra de navegación: se mantiene arriba, pero sin limitar el ancho a 4xl */}
        <nav className="bg-white shadow-sm p-6 border-b border-gray-100">
          <div className="max-w-[1600px] mx-auto flex justify-between items-center px-4">
            <Link to="/" className="text-2xl font-black text-[#01c38e] tracking-tighter uppercase">
              Proof of Repair
            </Link>
            <div className="flex gap-6 items-center">
              <Link to="/" className="text-gray-500 hover:text-[#01c38e] font-bold text-sm uppercase tracking-widest">
                Panel Técnico
              </Link>
              <span className="bg-[#01c38e]/10 text-[#01c38e] text-[10px] px-4 py-1 rounded-full font-black border border-[#01c38e]/20">
                ECO-PROTOCOL v1.0
              </span>
            </div>
          </div>
        </nav>

        {/* Contenedor Principal dinámico: QUITÉ el título de aquí para que no se duplique */}
        <main className="w-full">
          <Routes>
            {/* RUTA 1: El Formulario (Inicio) */}
            {/* Quitamos los div de título y el max-w-4xl que hacían todo estrecho */}
            <Route path="/" element={<RepairForm />} />

            {/* RUTA 2: La Verificación (Lo que abre el QR) */}
            <Route path="/verify/:id" element={<VerifyPage />} />
          </Routes>
        </main>

        <footer className="mt-20 py-10 border-t border-gray-100 text-center text-gray-400 text-[10px] font-bold uppercase tracking-[0.3em]">
          <p>Proyecto para Dev Challenge 2026 - Eco-Tech Solutions</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;