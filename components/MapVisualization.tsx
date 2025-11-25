import React, { useEffect, useState } from 'react';
import { Coordinates, TransportType, Vehicle, Stop } from '../types';
import { Bus, Train, MapPin, User, Navigation } from 'lucide-react';
import { MOCK_STOPS, MOCK_VEHICLES, INITIAL_USER_POS } from '../constants';

interface MapVisualizationProps {
  onVehicleClick: (v: Vehicle) => void;
  highlightedLine?: string;
}

const MapVisualization: React.FC<MapVisualizationProps> = ({ onVehicleClick, highlightedLine }) => {
  const [vehicles, setVehicles] = useState<Vehicle[]>(MOCK_VEHICLES);
  const [userPos, setUserPos] = useState<Coordinates>(INITIAL_USER_POS);

  // Simulate Vehicle Movement
  useEffect(() => {
    const interval = setInterval(() => {
      setVehicles((prev) =>
        prev.map((v) => {
          // Simple random walk simulation within bounds
          const moveX = (Math.random() - 0.5) * 1.5;
          const moveY = (Math.random() - 0.5) * 1.5;
          let newX = Math.max(5, Math.min(95, v.location.x + moveX));
          let newY = Math.max(5, Math.min(95, v.location.y + moveY));
          
          return {
            ...v,
            location: { x: newX, y: newY },
            // Slightly rotate towards movement
            heading: Math.atan2(moveY, moveX) * (180 / Math.PI),
          };
        })
      );
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const getIconForType = (type: TransportType, className: string) => {
    switch (type) {
      case TransportType.BUS: return <Bus className={className} />;
      case TransportType.SUBWAY: 
      case TransportType.TRAIN: return <Train className={className} />;
      default: return <Bus className={className} />;
    }
  };

  const filteredVehicles = highlightedLine 
    ? vehicles.filter(v => v.lineCode.includes(highlightedLine) || v.destination.toLowerCase().includes(highlightedLine.toLowerCase()))
    : vehicles;

  return (
    <div className="relative w-full h-full overflow-hidden bg-slate-100 map-pattern touch-none">
      
      {/* Simulated Roads (SVG Background) */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
        <polyline points="0,0 100,100" stroke="#94a3b8" strokeWidth="8" fill="none" />
        <polyline points="0,100 100,0" stroke="#94a3b8" strokeWidth="8" fill="none" />
        <polyline points="50,0 50,100" stroke="#94a3b8" strokeWidth="8" fill="none" />
        <polyline points="0,50 100,50" stroke="#94a3b8" strokeWidth="8" fill="none" />
        {/* Curved path */}
        <path d="M 0 20 Q 50 20 50 80 T 100 80" stroke="#94a3b8" strokeWidth="8" fill="none" />
      </svg>

      {/* Stops */}
      {MOCK_STOPS.map((stop) => (
        <div
          key={stop.id}
          className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group cursor-pointer"
          style={{ left: `${stop.location.x}%`, top: `${stop.location.y}%` }}
        >
          <div className="bg-white border-2 border-slate-400 rounded-full p-1 shadow-sm group-hover:scale-110 transition-transform">
             <div className="w-2 h-2 bg-slate-600 rounded-full"></div>
          </div>
          <span className="mt-1 text-[10px] font-bold text-slate-600 bg-white/80 px-1 rounded backdrop-blur-sm whitespace-nowrap">
            {stop.name}
          </span>
        </div>
      ))}

      {/* User Location */}
      <div
        className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10"
        style={{ left: `${userPos.x}%`, top: `${userPos.y}%` }}
      >
        <div className="relative">
          <div className="absolute inset-0 bg-violet-600 rounded-full opacity-20 animate-ping"></div>
          <div className="bg-violet-600 text-white p-1.5 rounded-full shadow-lg border-2 border-white">
            <User size={16} fill="currentColor" />
          </div>
        </div>
      </div>

      {/* Vehicles */}
      {filteredVehicles.map((vehicle) => (
        <button
          key={vehicle.id}
          onClick={() => onVehicleClick(vehicle)}
          className="absolute transform -translate-x-1/2 -translate-y-1/2 z-20 group transition-all duration-1000 ease-linear"
          style={{ 
            left: `${vehicle.location.x}%`, 
            top: `${vehicle.location.y}%`,
          }}
        >
          <div className={`relative flex flex-col items-center ${vehicle.type === TransportType.SUBWAY ? 'text-red-600' : 'text-emerald-600'}`}>
            <div className={`
              p-2 rounded-lg shadow-lg border-2 border-white 
              ${vehicle.type === TransportType.SUBWAY ? 'bg-red-500' : 'bg-emerald-500'} 
              text-white transition-transform hover:scale-110
            `}>
              {getIconForType(vehicle.type, "w-5 h-5")}
            </div>
            
            {/* Line Badge */}
            <div className="absolute -top-3 -right-3 bg-slate-900 text-white text-xs font-bold px-1.5 py-0.5 rounded shadow border border-white">
              {vehicle.lineCode}
            </div>

            {/* Destination tooltip (always visible on desktop, or if highlighted) */}
            <div className="mt-1 bg-black/75 text-white text-[10px] px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap backdrop-blur-sm">
              Sentido: {vehicle.destination}
            </div>
          </div>
        </button>
      ))}
      
      {/* Compass / Map Control Decoration */}
      <div className="absolute top-4 right-4 bg-white p-2 rounded-lg shadow-md text-slate-600">
        <Navigation size={20} className="transform rotate-45" />
      </div>

    </div>
  );
};

export default MapVisualization;