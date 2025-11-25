import React, { useState } from 'react';
import { Map, Search, Star, Menu, MapPin } from 'lucide-react';
import MapVisualization from './components/MapVisualization';
import VehicleDetailSheet from './components/VehicleDetailSheet';
import RoutePlanner from './components/RoutePlanner';
import { Vehicle, AppView } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.MAP);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const renderContent = () => {
    switch (currentView) {
      case AppView.PLANNER:
        return <RoutePlanner onBack={() => setCurrentView(AppView.MAP)} />;
      case AppView.FAVORITES:
        return (
          <div className="flex flex-col items-center justify-center h-full text-slate-400 p-8 text-center">
            <Star size={48} className="mb-4 text-slate-200" />
            <h2 className="text-xl font-bold text-slate-700">Seus Favoritos</h2>
            <p>Salve linhas e rotas frequentes para acesso rápido.</p>
            <button 
                onClick={() => setCurrentView(AppView.MAP)}
                className="mt-6 text-violet-600 font-semibold"
            >
                Voltar ao Mapa
            </button>
          </div>
        );
      case AppView.MAP:
      default:
        return (
          <div className="relative h-full w-full">
            {/* Search Overlay */}
            <div className="absolute top-0 left-0 right-0 z-30 p-4 bg-gradient-to-b from-white/90 to-transparent pointer-events-none">
              <div className="pointer-events-auto bg-white rounded-xl shadow-lg flex items-center p-3 border border-gray-100 max-w-md mx-auto">
                <Menu className="text-gray-400 mr-3" />
                <input 
                  type="text" 
                  placeholder="Buscar linha, ponto ou destino..." 
                  className="flex-1 outline-none text-slate-700 placeholder:text-slate-400"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                {searchQuery ? (
                   <button onClick={() => setSearchQuery('')} className="text-gray-400 hover:text-gray-600 text-sm font-bold">X</button>
                ) : (
                   <Search className="text-violet-500" />
                )}
              </div>
            </div>

            {/* Map Area */}
            <div className="h-full w-full">
               <MapVisualization 
                  onVehicleClick={setSelectedVehicle} 
                  highlightedLine={searchQuery}
               />
            </div>

            {/* Floating Action Button for Route Planning */}
            <button
                onClick={() => setCurrentView(AppView.PLANNER)}
                className="absolute bottom-24 right-4 z-30 bg-violet-600 text-white p-4 rounded-2xl shadow-xl hover:bg-violet-700 transition-transform active:scale-95 md:bottom-8 md:right-8"
            >
                <div className="flex items-center gap-2">
                    <MapPin size={24} />
                    <span className="font-bold hidden md:inline">Planejar Rota</span>
                </div>
            </button>

            {/* Vehicle Details */}
            <VehicleDetailSheet 
              vehicle={selectedVehicle} 
              onClose={() => setSelectedVehicle(null)}
              onFavorite={(id) => console.log('Favorited', id)}
            />
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      {/* Main Content Area */}
      <main className="flex-1 relative overflow-hidden">
        {renderContent()}
      </main>

      {/* Bottom Navigation */}
      <nav className="h-20 bg-white border-t border-gray-200 flex items-center justify-around px-2 z-40 md:hidden">
        <button 
            onClick={() => setCurrentView(AppView.MAP)}
            className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${currentView === AppView.MAP ? 'text-violet-600' : 'text-gray-400 hover:text-gray-600'}`}
        >
          <Map size={24} />
          <span className="text-[10px] font-medium">Mapa</span>
        </button>
        <button 
            onClick={() => setCurrentView(AppView.PLANNER)}
            className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${currentView === AppView.PLANNER ? 'text-violet-600' : 'text-gray-400 hover:text-gray-600'}`}
        >
          <Search size={24} />
          <span className="text-[10px] font-medium">Buscar</span>
        </button>
        <button 
            onClick={() => setCurrentView(AppView.FAVORITES)}
            className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${currentView === AppView.FAVORITES ? 'text-violet-600' : 'text-gray-400 hover:text-gray-600'}`}
        >
          <Star size={24} />
          <span className="text-[10px] font-medium">Favoritos</span>
        </button>
      </nav>
    </div>
  );
};

export default App;