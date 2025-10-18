import { Crown, TrendingUp } from 'lucide-react';
import { useState } from 'react';

export default function RankingCard({ dancarina, isFirst = false }) {
  const [isHovered, setIsHovered] = useState(false);
  
  if (isFirst) {
    return (
      <div 
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-red-400 via-red-500 to-red-600 p-1 shadow-2xl transform transition-all duration-300 hover:scale-105 ring-4 ring-red-300 ring-opacity-50"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Video Background */}
        {isHovered && dancarina.video && (
          <video
            className="absolute inset-0 w-full h-full object-cover rounded-3xl"
            autoPlay
            loop
            muted
            playsInline
          >
            <source src={dancarina.video} type="video/mp4" />
          </video>
        )}
        
        {/* Dark Overlay */}
        {isHovered && (
          <div className="absolute inset-0 bg-black/60 rounded-3xl z-10"></div>
        )}
        
        <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-8 h-full relative z-20">
          <div className="flex flex-col items-center text-center space-y-6">
            {/* Crown */}
            <div className="relative">
              <Crown className="w-12 h-12 text-yellow-300 drop-shadow-lg" />
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                <span className="text-xs font-bold text-red-800">1</span>
              </div>
            </div>

            {/* Photo */}
            <div className="relative">
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-yellow-300 shadow-xl">
                <img 
                  src={dancarina.foto} 
                  alt={dancarina.nome}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Name */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">{dancarina.nome}</h3>
              <a 
                href={`https://instagram.com/${dancarina.instagram}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-yellow-200 text-sm font-medium hover:text-yellow-100 transition-colors duration-200"
              >
                @{dancarina.instagram}
              </a>
            </div>

            {/* Alcance */}
            <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-3">
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-yellow-300" />
                <span className="text-white font-bold text-lg">{dancarina.alcance.toLocaleString()}</span>
                <span className="text-yellow-200 text-sm">alcance</span>
              </div>
            </div>

            <div className="text-yellow-300 text-lg font-bold">🏆 CAMPEÃ</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-red-500/80 to-red-700/80 p-1 shadow-xl transform transition-all duration-300 hover:scale-105"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Video Background */}
      {isHovered && dancarina.video && (
        <video
          className="absolute inset-0 w-full h-full object-cover rounded-2xl"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src={dancarina.video} type="video/mp4" />
        </video>
      )}
      
      {/* Dark Overlay */}
      {isHovered && (
        <div className="absolute inset-0 bg-black/60 rounded-2xl z-10"></div>
      )}
      
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 h-full relative z-20">
        <div className="flex flex-col items-center text-center space-y-4">
          {/* Position */}
          <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <span className="text-xl font-bold text-white">#{dancarina.posicao}</span>
          </div>

          {/* Photo */}
          <div className="w-20 h-20 rounded-full overflow-hidden border-3 border-white/30 shadow-lg">
            <img 
              src={dancarina.foto} 
              alt={dancarina.nome}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Name */}
          <div>
            <h3 className="text-lg font-bold text-white mb-1">{dancarina.nome}</h3>
            <a 
              href={`https://instagram.com/${dancarina.instagram}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white/80 text-xs hover:text-white transition-colors duration-200"
            >
              @{dancarina.instagram}
            </a>
          </div>

          {/* Alcance */}
          <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
            <div className="flex items-center space-x-1">
              <TrendingUp className="w-4 h-4 text-red-200" />
              <span className="text-white font-bold text-sm">{dancarina.alcance.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
