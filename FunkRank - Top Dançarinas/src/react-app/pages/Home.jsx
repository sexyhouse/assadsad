import { useEffect, useState } from 'react';
import { Trophy, Sparkles, Heart } from 'lucide-react';
import RankingCard from '@/react-app/components/RankingCard';

export default function Home() {
  const [dancarinas, setDancarinas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Dados de exemplo - você pode editar aqui as dançarinas
    const rankingData = [
      {
        id: 1,
        nome: "Camila Santos",
        instagram: "camilafunk",
        foto: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face",
        posicao: 1,
        alcance: 9000,
        video: "https://youtu.be/NL6Bx4w-JwQ?si=NsBdwLkdXOAvgPyl"
      },
      {
        id: 2,
        nome: "Letícia Silva",
        instagram: "letidanca",
        foto: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&h=300&fit=crop&crop=face",
        posicao: 2,
        alcance: 8500,
        video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
      },
      {
        id: 3,
        nome: "Bruna Costa",
        instagram: "brunafunk",
        foto: "https://images.unsplash.com/photo-1506863530036-1efeddceb993?w=300&h=300&fit=crop&crop=face",
        posicao: 3,
        alcance: 8200,
        video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
      },
      {
        id: 4,
        nome: "Jessica Lima",
        instagram: "jessicadance",
        foto: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face",
        posicao: 4,
        alcance: 7800,
        video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
      },
      {
        id: 5,
        nome: "Amanda Oliveira",
        instagram: "amandafunk",
        foto: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
        posicao: 5,
        alcance: 7300,
        video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4"
      }
    ];

    // Simula carregamento
    setTimeout(() => {
      setDancarinas(rankingData);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin w-12 h-12 border-4 border-white/30 border-t-white rounded-full mx-auto"></div>
          <p className="text-white/80 text-lg">Carregando ranking...</p>
        </div>
      </div>
    );
  }

  const [primeira, ...outras] = dancarinas;

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="p-3 bg-white/20 backdrop-blur-sm rounded-full">
              <Trophy className="w-8 h-8 text-red-200" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              Funk<span className="text-red-200">Rank</span>
            </h1>
            <div className="p-3 bg-white/20 backdrop-blur-sm rounded-full">
              <Heart className="w-8 h-8 text-red-300" />
            </div>
          </div>
          <p className="text-xl text-white/90 mb-2">
            TOP 5 Dançarinas por Alcance
          </p>
          <div className="flex items-center justify-center space-x-2 text-white/70">
            <Sparkles className="w-5 h-5" />
            <span>Ranking atualizado mensalmente</span>
            <Sparkles className="w-5 h-5" />
          </div>
        </div>

        {/* Ranking Vertical */}
        <div className="flex flex-col items-center gap-6 max-w-2xl mx-auto">
          {/* Primeira Colocada - Destaque */}
          <div className="w-full max-w-md">
            <RankingCard dancarina={primeira} isFirst={true} />
          </div>

          {/* Outras Colocadas */}
          <div className="w-full space-y-4">
            {outras.map((dancarina) => (
              <div key={dancarina.id} className="max-w-sm mx-auto">
                <RankingCard dancarina={dancarina} />
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
            <span className="text-white/80">Powered by</span>
            <span className="text-white font-bold">FunkRank</span>
            <Heart className="w-4 h-4 text-red-300" />
          </div>
        </div>
      </div>
    </div>
  );
}
