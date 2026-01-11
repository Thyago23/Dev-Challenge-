import React, { useState } from "react";
import { User, Wrench, Mail, Lock, ShieldCheck, ArrowRight, Fingerprint, CheckCircle2, Key } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const [role, setRole] = useState("user");
  const [licenseCode, setLicenseCode] = useState(""); // Nuevo estado para la licencia
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // VALIDACIÓN DE NIVEL 1: Solo si es Técnico
    if (role === "tech" && licenseCode !== "POR-2026-TECH") {
      setLoading(false);
      alert("ERROR DE PROTOCOLO: El código de licencia técnica no es válido.");
      return;
    }

    // Simulación de proceso técnico
    setTimeout(() => {
      setLoading(false);
      setShowSuccess(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#fafafa] flex items-center justify-center p-6 relative overflow-hidden">
      {/* OVERLAY DE ÉXITO (MODAL) */}
      {showSuccess && (
        <div className="absolute inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-md rounded-[40px] p-10 shadow-2xl border border-gray-100 flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-[#01c38e]/10 rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 className="text-[#01c38e]" size={40} />
            </div>
            <h3 className="text-3xl font-black tracking-tighter uppercase italic mb-2">Cuenta Creada</h3>
            <p className="text-gray-400 font-bold uppercase text-[10px] tracking-[0.2em] mb-8 leading-relaxed">
              {role === "tech" ? "Perfil técnico verificado e inyectado." : "Perfil de usuario inyectado exitosamente."}
            </p>
            <button
              onClick={() => navigate("/login")}
              className="w-full bg-black text-white p-5 rounded-2xl font-black text-[11px] uppercase tracking-[0.4em] flex items-center justify-center gap-3 hover:bg-[#01c38e] hover:text-black transition-all group"
            >
              Ir al Login
              <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        </div>
      )}

      {/* BACKGROUND DECORATION */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: `radial-gradient(circle, #000 1px, transparent 1px)`, backgroundSize: '20px 20px' }}>
      </div>
      
      <div className={`w-full max-w-[1100px] bg-white rounded-[40px] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] overflow-hidden flex flex-col md:flex-row relative z-10 border border-gray-100 transition-all duration-500 ${showSuccess ? 'blur-md scale-95 opacity-50' : ''}`}>
        
        {/* LADO IZQUIERDO */}
        <div className="md:w-5/12 bg-black p-12 lg:p-16 flex flex-col justify-between relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#01c38e] blur-[120px] opacity-20"></div>
          <div>
            <div className="flex items-center gap-2 mb-12">
              <div className="w-8 h-8 bg-[#01c38e] rounded-lg flex items-center justify-center">
                <ShieldCheck className="text-black" size={20} />
              </div>
              <span className="font-black text-xl tracking-tighter text-white uppercase italic">PoR.</span>
            </div>
            <h2 className="text-5xl lg:text-6xl font-black text-white tracking-tighter leading-[0.9] italic uppercase mb-6">
              System <br /> <span className="text-[#01c38e]">Access</span>
            </h2>
          </div>
          <div className="space-y-6">
            <div className="flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center">
                <Fingerprint size={18} className="text-[#01c38e]" />
              </div>
              <span className="text-white font-black italic text-[10px] uppercase tracking-widest">Protocolo Seguro v2.0</span>
            </div>
          </div>
        </div>

        {/* LADO DERECHO */}
        <div className="md:w-7/12 p-12 lg:p-20 bg-white">
          <div className="max-w-md mx-auto">
            <header className="mb-10">
              <h3 className="text-3xl font-black tracking-tighter uppercase italic mb-2">Registro</h3>
              <div className="h-1 w-12 bg-[#01c38e]"></div>
            </header>

            <form onSubmit={handleRegister} className="space-y-5">
              <div className="bg-gray-50 p-1.5 rounded-2xl flex gap-2 mb-8">
                <button
                  type="button"
                  onClick={() => setRole("user")}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${
                    role === "user" ? "bg-white text-black shadow-sm" : "text-gray-400"
                  }`}
                >
                  <User size={14} /> Usuario
                </button>
                <button
                  type="button"
                  onClick={() => setRole("tech")}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${
                    role === "tech" ? "bg-white text-black shadow-sm" : "text-gray-400"
                  }`}
                >
                  <Wrench size={14} /> Técnico
                </button>
              </div>

              <div className="space-y-4">
                <div className="group border-b-2 border-gray-100 focus-within:border-[#01c38e] transition-all py-2">
                  <label className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1 block">Identificador</label>
                  <div className="flex items-center gap-3">
                    <User size={16} className="text-gray-300" />
                    <input type="text" placeholder="NOMBRE COMPLETO" className="w-full bg-transparent outline-none font-bold text-xs uppercase" required />
                  </div>
                </div>

                <div className="group border-b-2 border-gray-100 focus-within:border-[#01c38e] transition-all py-2">
                  <label className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1 block">Email</label>
                  <div className="flex items-center gap-3">
                    <Mail size={16} className="text-gray-300" />
                    <input type="email" placeholder="EMAIL@PROTOCOLO.COM" className="w-full bg-transparent outline-none font-bold text-xs uppercase" required />
                  </div>
                </div>

                <div className="group border-b-2 border-gray-100 focus-within:border-[#01c38e] transition-all py-2">
                  <label className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1 block">Password</label>
                  <div className="flex items-center gap-3">
                    <Lock size={16} className="text-gray-300" />
                    <input type="password" placeholder="••••••••" className="w-full bg-transparent outline-none font-bold text-xs" required />
                  </div>
                </div>

                {/* CAMPO DINÁMICO DE LICENCIA PARA TÉCNICOS */}
                {role === "tech" && (
                  <div className="group border-b-2 border-[#01c38e]/30 focus-within:border-[#01c38e] transition-all py-2 bg-[#01c38e]/5 px-3 rounded-t-lg animate-in slide-in-from-top-2 duration-300">
                    <label className="text-[9px] font-black text-[#01c38e] uppercase tracking-[0.2em] mb-1 block italic">Código de Verificación PoR</label>
                    <div className="flex items-center gap-3">
                      <Key size={16} className="text-[#01c38e]" />
                      <input 
                        type="text" 
                        value={licenseCode}
                        onChange={(e) => setLicenseCode(e.target.value.toUpperCase())}
                        placeholder="POR-XXXX-XXXX" 
                        className="w-full bg-transparent outline-none font-black text-xs uppercase placeholder:text-[#01c38e]/30" 
                        required 
                      />
                    </div>
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-black text-white p-5 rounded-2xl font-black text-[11px] uppercase tracking-[0.4em] flex items-center justify-center gap-3 hover:bg-[#01c38e] hover:text-black transition-all group relative"
              >
                {loading ? "Sincronizando..." : "Registrar"}
                <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;