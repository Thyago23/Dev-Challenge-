import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight } from 'lucide-react';

const Login = ({ onLogin }) => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // 1. Lógica de rol instantánea
    const email = e.target[0].value.toLowerCase();
    const roleToSet = email.includes('tech') ? 'tech' : 'user';
    
    // 2. Guardamos datos en el navegador
    localStorage.setItem('userRole', roleToSet);
    localStorage.setItem('isAuthenticated', 'true');

    // 3. Redirección inmediata
    onLogin(); 
    navigate('/profile');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-white px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-12">
          {/* Título restaurado a WELCOME BACK en mayúsculas */}
          <h2 className="text-5xl font-black tracking-tighter mb-4 italic text-gray-900 uppercase">
            WELCOME <span className="text-[#01c38e]">BACK</span>
          </h2>
          <p className="text-gray-400 font-bold text-[10px] uppercase tracking-[0.3em]">Accede a tu nodo de reparación</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="relative">
            <Mail className="absolute left-5 top-5 text-gray-400" size={20} />
            <input 
              type="email" 
              placeholder="Email del Técnico o Usuario" 
              className="w-full p-5 pl-14 bg-gray-50 rounded-[25px] outline-none focus:ring-2 focus:ring-[#01c38e] font-bold text-sm transition-all border border-transparent focus:border-[#01c38e]"
              required
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-5 top-5 text-gray-400" size={20} />
            <input 
              type="password" 
              placeholder="Contraseña" 
              className="w-full p-5 pl-14 bg-gray-50 rounded-[25px] outline-none focus:ring-2 focus:ring-[#01c38e] font-bold text-sm transition-all border border-transparent focus:border-[#01c38e]"
              required
            />
          </div>

          {/* Botón original sin animación de carga */}
          <button 
            type="submit"
            className="w-full bg-black text-white p-6 rounded-[25px] font-black uppercase tracking-[0.2em] text-xs hover:bg-[#01c38e] transition-all flex items-center justify-center gap-3 shadow-2xl shadow-black/10 mt-8"
          >
            ENTRAR AL PROTOCOLO <ArrowRight size={18} />
          </button>
        </form>

        <p className="text-center mt-10 text-[10px] font-black text-gray-400 uppercase tracking-widest">
          ¿No tienes cuenta? <Link to="/register" className="text-[#01c38e] hover:underline">Regístrate aquí</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;