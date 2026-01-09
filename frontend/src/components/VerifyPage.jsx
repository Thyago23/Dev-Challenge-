import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const VerifyPage = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [history, setHistory] = useState([]); 
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        // 1. Obtener datos de la reparación actual
        const response = await fetch(`http://192.168.100.28:3000/api/verify/${id}`);
        const result = await response.json();
        
        if (response.ok) {
          setData(result);
          
          // 2. Obtener historial usando el serial recibido
          const resHistory = await fetch(`http://192.168.100.28:3000/api/history/${result.serial_number}`);
          const historyData = await resHistory.json();
          setHistory(historyData);
        }
      } catch (error) {
        console.error("Error cargando datos:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, [id]);

  if (loading) return <div className="text-center mt-20 font-medium">Verificando en el Eco-Protocol...</div>;
  if (!data) return <div className="text-center mt-20 text-red-500">Certificado no válido.</div>;

  return (
    <div className="max-w-2xl mx-auto my-10 p-8 bg-white border-t-8 border-green-500 rounded-2xl shadow-2xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 tracking-tight">Certificado de Reparación</h1>
        <p className="text-green-600 font-mono text-xs mt-1 uppercase tracking-widest">Autenticidad Verificada</p>
      </div>

      {/* Datos Principales */}
      <div className="grid grid-cols-2 gap-6 border-b pb-6 mb-6">
        <div>
          <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Dispositivo</p>
          <p className="text-lg font-bold text-gray-800">{data.model_name}</p>
        </div>
        <div>
          <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Serial Number</p>
          <p className="text-lg font-mono text-blue-600 font-bold">{data.serial_number}</p>
        </div>
        <div>
          <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Taller Autorizado</p>
          <p className="text-lg font-semibold text-gray-700">{data.shop_name}</p>
        </div>
        <div>
          <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Fecha de Emisión</p>
          <p className="text-lg text-gray-700">{new Date(data.repair_date).toLocaleDateString()}</p>
        </div>
      </div>

      {/* Impacto Ambiental */}
      <div className="bg-green-50 border border-green-100 p-6 rounded-2xl text-center mb-10">
        <p className="text-sm text-green-700 font-bold uppercase tracking-tight">Impacto de esta sesión</p>
        <p className="text-5xl font-black text-green-600">-{data.co2_saved_this_session}.00kg</p>
        <p className="text-xs text-green-500 mt-1 font-medium">CO₂ evitado mediante reparación</p>
      </div>

      {/* PUNTO 2: LÍNEA DE TIEMPO (Historial de Vida Útil) */}
      <div className="mt-8">
        <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
          <span className="bg-blue-100 p-1 rounded">📜</span> Pasaporte del Dispositivo
        </h3>
        <div className="space-y-6 border-l-4 border-blue-50 ml-4 pl-6">
          {history.map((event, index) => (
            <div key={index} className="relative">
              {/* Círculo de la línea de tiempo */}
              <div className={`absolute -left-[32px] top-1 w-4 h-4 rounded-full border-4 border-white shadow-sm ${index === 0 ? 'bg-green-500' : 'bg-blue-400'}`}></div>
              <p className="text-xs font-black text-gray-400 uppercase tracking-tighter">
                {new Date(event.repair_date).toLocaleDateString()}
              </p>
              <p className="text-md font-bold text-gray-700 leading-tight">{event.description}</p>
              <p className="text-xs text-blue-500 font-medium">@ {event.shop_name}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 text-center pt-6 border-t border-gray-100">
        <p className="text-[10px] text-gray-300 font-mono break-all">UUID: {data.id}</p>
      </div>
    </div>
  );
};

export default VerifyPage;