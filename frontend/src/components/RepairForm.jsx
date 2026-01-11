import React, { useState, useEffect } from 'react';
import { Settings, ShieldCheck, PenTool, Database, Laptop, Smartphone, Monitor, Tv, QrCode, X, CheckCircle, Fingerprint } from 'lucide-react';

const RepairForm = () => {
  const [formData, setFormData] = useState({
    device_id: '',
    category: 'Laptop',
    description: '',
    shop_id: 'NODE-772-BETA'
  });

  const [showCertificate, setShowCertificate] = useState(false);
  const [certId, setCertId] = useState('');

  // Generador de Hash aleatorio para el certificado
  const generateHash = () => {
    const chars = '0123456789ABCDEF';
    let result = 'POR-';
    for (let i = 0; i < 12; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  const categories = [
    { name: 'Laptop', icon: <Laptop size={18} />, co2: 300 },
    { name: 'Smartphone', icon: <Smartphone size={18} />, co2: 60 },
    { name: 'Tablet', icon: <Monitor size={18} />, co2: 120 },
    { name: 'Monitor', icon: <Tv size={18} />, co2: 150 },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.device_id || !formData.description) {
      alert("ERROR: Debes completar todos los campos del protocolo.");
      return;
    }

    const newCertId = generateHash();
    setCertId(newCertId);

    // --- LÓGICA DE CONEXIÓN (FASE B) ---
    // Creamos el nuevo registro de reparación
    const newRepair = {
      id: newCertId,
      device_id: formData.device_id,
      name: formData.category,
      status: "Reparado",
      co2: categories.find(c => c.name === formData.category)?.co2 || 0,
      date: new Date().toLocaleDateString(),
      description: formData.description
    };

    // Recuperamos lo que ya existe en el navegador, añadimos lo nuevo y guardamos
    const existingRepairs = JSON.parse(localStorage.getItem('myDevices') || '[]');
    localStorage.setItem('myDevices', JSON.stringify([newRepair, ...existingRepairs]));
    // ----------------------------------

    setShowCertificate(true);
  };

  return (
    <div className="min-h-screen bg-gray-50/50 py-12 px-6 relative">
      
      {/* --- MODAL DE CERTIFICADO --- */}
      {showCertificate && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-xl rounded-[40px] overflow-hidden shadow-2xl relative border-t-8 border-[#01c38e]">
            <button 
              onClick={() => setShowCertificate(false)}
              className="absolute top-6 right-6 text-gray-300 hover:text-black transition-colors"
            >
              <X size={24} />
            </button>

            <div className="p-10 text-center">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-[#01c38e]/10 rounded-full flex items-center justify-center text-[#01c38e]">
                  <ShieldCheck size={40} />
                </div>
              </div>
              
              <h3 className="text-3xl font-black tracking-tighter uppercase italic mb-2 text-gray-900">Certificado Emitido</h3>
              <p className="text-gray-400 font-bold uppercase text-[10px] tracking-[0.2em] mb-8">Proof of Repair Protocol v2.0</p>
              
              <div className="bg-gray-50 rounded-3xl p-8 border-2 border-dashed border-gray-200 mb-8 relative group">
                <div className="flex justify-between items-start mb-6">
                  <div className="text-left">
                    <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">ID Único de Reparación</p>
                    <p className="font-mono font-black text-lg text-black">{certId}</p>
                  </div>
                  <QrCode size={60} className="text-black opacity-20" />
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-left border-t border-gray-200 pt-6">
                  <div>
                    <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Impacto</p>
                    <p className="font-black text-[#01c38e]">+{categories.find(c => c.name === formData.category)?.co2}kg CO2</p>
                  </div>
                  <div>
                    <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Status</p>
                    <p className="font-black text-black uppercase italic">Verificado</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <button className="flex-1 bg-black text-white p-5 rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] hover:bg-[#01c38e] hover:text-black transition-all">
                  Imprimir QR
                </button>
                <button 
                  onClick={() => setShowCertificate(false)}
                  className="flex-1 border-2 border-gray-100 p-5 rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] hover:bg-gray-50 transition-all"
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <div className="flex items-center gap-2 text-[#01c38e] font-black text-[10px] tracking-[0.3em] uppercase mb-2">
              <Settings size={14} className="animate-spin" style={{ animationDuration: '3s' }} /> Terminal de Registro
            </div>
            <h2 className="text-5xl font-black tracking-tighter text-gray-900 italic uppercase">Nuevo <span className="text-[#01c38e]">Protocolo</span></h2>
          </div>
          <div className="text-right hidden md:block">
            <p className="text-gray-400 font-bold text-[10px] uppercase tracking-widest italic">ID de Estación</p>
            <p className="font-mono text-sm font-black text-black">#NODE-772-BETA</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-6">
            <div className="bg-white p-8 rounded-[30px] shadow-sm border border-gray-100">
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3 ml-1">Serial Number / Device ID</label>
                  <div className="relative">
                    <Database className="absolute left-4 top-4 text-gray-300" size={18} />
                    <input 
                      type="text" 
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-[#01c38e] outline-none font-bold text-xs uppercase placeholder:text-gray-300 transition-all"
                      placeholder="SN-992384-X"
                      value={formData.device_id}
                      onChange={(e) => setFormData({...formData, device_id: e.target.value.toUpperCase()})}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3 ml-1">Categoría de Hardware</label>
                  <select 
                    className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-[#01c38e] outline-none font-bold text-gray-600 appearance-none cursor-pointer"
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                  >
                    {categories.map(cat => (
                      <option key={cat.name} value={cat.name}>{cat.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mb-8">
                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3 ml-1">Diagnóstico y Reparación Realizada</label>
                <textarea 
                  rows="4"
                  className="w-full p-5 bg-gray-50 rounded-3xl border-none focus:ring-2 focus:ring-[#01c38e] outline-none font-bold text-xs uppercase resize-none placeholder:text-gray-300"
                  placeholder="Describe la intervención técnica..."
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  required
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-black text-white py-6 rounded-2xl font-black uppercase tracking-[0.3em] text-[11px] hover:bg-[#01c38e] hover:text-black transition-all flex items-center justify-center gap-3 group"
              >
                <ShieldCheck size={20} className="group-hover:scale-110 transition-transform" /> Firmar Certificado Digital
              </button>
            </div>
          </form>

          <div className="space-y-6">
            <div className="bg-[#01c38e] text-white p-8 rounded-[30px] shadow-lg shadow-[#01c38e]/20 relative overflow-hidden group">
              <div className="relative z-10">
                <p className="font-black text-[10px] uppercase tracking-[0.4em] mb-4 opacity-70 italic">Ahorro de Huella</p>
                <div className="text-7xl font-black mb-1 tracking-tighter">
                   {categories.find(c => c.name === formData.category)?.co2 || 0}
                   <span className="text-xl ml-1 opacity-40 italic">KG</span>
                </div>
                <p className="font-bold text-[10px] leading-tight opacity-90 italic uppercase tracking-widest">CO2 evitado en este protocolo</p>
              </div>
              <Fingerprint className="absolute -bottom-6 -right-6 opacity-10 group-hover:scale-110 transition-transform duration-700" size={160} />
            </div>

            <div className="bg-white p-8 rounded-[30px] border border-gray-100 shadow-sm">
              <h4 className="font-black text-[10px] uppercase tracking-widest mb-6 flex items-center gap-2 text-gray-400 italic">
                <div className="w-2 h-2 rounded-full bg-[#01c38e] animate-pulse"></div> Guía de Impacto
              </h4>
              <ul className="space-y-5">
                {categories.map(cat => (
                  <li key={cat.name} className="flex items-center justify-between group cursor-default">
                    <div className="flex items-center gap-3 font-black text-[10px] text-gray-400 group-hover:text-[#01c38e] transition-colors uppercase tracking-widest">
                      <span className={`${formData.category === cat.name ? 'text-[#01c38e]' : 'text-gray-200'}`}>{cat.icon}</span> {cat.name}
                    </div>
                    <span className="font-mono text-[10px] font-black text-gray-300 group-hover:text-black transition-colors">+{cat.co2}kg</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RepairForm;