import React, { useState } from 'react';
import { Search, MapPin, ArrowRight, Clock, Banknote, ChevronRight, Loader2, Navigation } from 'lucide-react';
import { getSmartRoutes } from '../services/geminiService';
import { RouteSuggestion } from '../types';

interface Props {
  onBack: () => void;
}

const RoutePlanner: React.FC<Props> = ({ onBack }) => {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [loading, setLoading] = useState(false);
  const [routes, setRoutes] = useState<RouteSuggestion[]>([]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!origin || !destination) return;

    setLoading(true);
    const results = await getSmartRoutes(origin, destination);
    setRoutes(results);
    setLoading(false);
  };

  const useCurrentLocation = () => {
    setOrigin("Minha Localização Atual");
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      <div className="bg-white p-4 shadow-sm z-10 sticky top-0">
        <div className="flex items-center gap-2 mb-4">
          <button onClick={onBack} className="p-2 -ml-2 hover:bg-gray-100 rounded-full">
            <ArrowRight className="transform rotate-180 text-slate-600" />
          </button>
          <h1 className="text-xl font-bold text-slate-800">Planejar Rota</h1>
        </div>

        <form onSubmit={handleSearch} className="space-y-3 relative">
            {/* Connecting line decoration */}
            <div className="absolute left-[19px] top-10 bottom-10 w-0.5 bg-gray-200 border-l-2 border-dotted border-gray-300 -z-10"></div>

            <div className="relative">
                <div className="absolute left-3 top-3.5 text-violet-500">
                    <div className="w-3 h-3 rounded-full border-2 border-current bg-white"></div>
                </div>
                <input
                    type="text"
                    placeholder="Ponto de partida"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    className="w-full pl-10 pr-10 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:outline-none text-slate-800"
                />
                 {origin === '' && (
                    <button type="button" onClick={useCurrentLocation} className="absolute right-3 top-3 text-slate-400 hover:text-violet-500">
                        <Navigation size={18} />
                    </button>
                 )}
            </div>

            <div className="relative">
                <div className="absolute left-3 top-3.5 text-red-500">
                    <MapPin size={14} fill="currentColor" />
                </div>
                <input
                    type="text"
                    placeholder="Para onde você vai?"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:outline-none text-slate-800"
                />
            </div>

            <button 
                type="submit" 
                disabled={loading || !origin || !destination}
                className="w-full bg-violet-600 text-white py-3 rounded-xl font-semibold hover:bg-violet-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
                {loading ? <Loader2 className="animate-spin" /> : <Search size={20} />}
                Buscar Melhores Rotas
            </button>
        </form>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {loading && (
            <div className="text-center py-10 text-slate-500">
                <p>Calculando melhores trajetos com IA...</p>
            </div>
        )}

        {!loading && routes.length === 0 && origin && destination && (
            <div className="text-center py-10 text-slate-400">
                <p>Nenhuma rota encontrada.</p>
            </div>
        )}

        {routes.map((route) => (
          <div key={route.id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:border-violet-200 transition-colors cursor-pointer group">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-bold text-lg text-slate-800 group-hover:text-violet-600 transition-colors">{route.summary}</h3>
                <div className="flex gap-4 mt-1 text-sm text-slate-500">
                  <span className="flex items-center gap-1"><Clock size={14} /> {route.duration}</span>
                  <span className="flex items-center gap-1"><Banknote size={14} /> {route.cost}</span>
                </div>
              </div>
              <ChevronRight className="text-gray-300 group-hover:text-violet-500" />
            </div>

            <div className="space-y-3 mt-4 pt-4 border-t border-gray-50">
              {route.steps.map((step, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="mt-1">
                     {step.mode === 'walk' && <div className="p-1 bg-gray-100 rounded text-gray-600"><Navigation size={12} /></div>}
                     {step.mode === 'bus' && <div className="p-1 bg-emerald-100 rounded text-emerald-600"><div className="text-[10px] font-bold">BUS</div></div>}
                     {step.mode === 'subway' && <div className="p-1 bg-red-100 rounded text-red-600"><div className="text-[10px] font-bold">MET</div></div>}
                  </div>
                  <div className="text-sm">
                    <p className="text-slate-700">{step.instruction}</p>
                    {step.detail && <span className="text-xs font-bold px-1.5 py-0.5 bg-slate-100 rounded text-slate-600 mt-1 inline-block">{step.detail}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RoutePlanner;