import React from 'react';
import { Vehicle, TransportType } from '../types';
import { X, Clock, Users, MapPin, Bus, Train } from 'lucide-react';

interface Props {
  vehicle: Vehicle | null;
  onClose: () => void;
  onFavorite: (id: string) => void;
}

const VehicleDetailSheet: React.FC<Props> = ({ vehicle, onClose, onFavorite }) => {
  if (!vehicle) return null;

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-[0_-5px_20px_rgba(0,0,0,0.15)] z-50 animate-slide-up p-6 pb-24 md:pb-6 md:w-96 md:left-auto md:right-4 md:bottom-4 md:rounded-3xl border border-gray-100">
      <div className="w-12 h-1.5 bg-gray-300 rounded-full mx-auto mb-6 md:hidden"></div>
      
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div className={`p-3 rounded-xl ${vehicle.type === TransportType.SUBWAY ? 'bg-red-100 text-red-600' : 'bg-emerald-100 text-emerald-600'}`}>
            {vehicle.type === TransportType.BUS ? <Bus size={24} /> : <Train size={24} />}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800">{vehicle.lineCode}</h2>
            <p className="text-sm text-slate-500 font-medium">Sentido {vehicle.destination}</p>
          </div>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full text-gray-500">
          <X size={20} />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-violet-50 p-4 rounded-xl flex items-center gap-3">
          <Clock className="text-violet-600" size={20} />
          <div>
            <p className="text-xs text-violet-400 uppercase font-bold">Chegada</p>
            <p className="font-bold text-violet-700">{vehicle.etaNextStop}</p>
          </div>
        </div>
        
        <div className="bg-orange-50 p-4 rounded-xl flex items-center gap-3">
          <Users className="text-orange-500" size={20} />
          <div>
            <p className="text-xs text-orange-400 uppercase font-bold">Lotação</p>
            <p className="font-bold text-orange-700 capitalize">
              {vehicle.crowdingLevel === 'high' ? 'Cheio' : vehicle.crowdingLevel === 'medium' ? 'Médio' : 'Vazio'}
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-3 text-sm text-slate-600">
          <div className="w-2 h-2 rounded-full bg-slate-300"></div>
          <span className="flex-1">Próxima: Av. Brasil</span>
        </div>
        <div className="flex items-center gap-3 text-sm font-medium text-slate-900">
          <div className="w-2 h-2 rounded-full bg-violet-600 ring-4 ring-violet-200"></div>
          <span className="flex-1">Ponto Atual (Você)</span>
        </div>
        <div className="flex items-center gap-3 text-sm text-slate-600">
          <div className="w-2 h-2 rounded-full bg-slate-300"></div>
          <span className="flex-1">Centro Histórico</span>
        </div>
      </div>

      <button 
        onClick={() => onFavorite(vehicle.id)}
        className="w-full mt-6 bg-slate-900 text-white py-3.5 rounded-xl font-semibold hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
      >
        <MapPin size={18} />
        Acompanhar Viagem
      </button>
    </div>
  );
};

export default VehicleDetailSheet;