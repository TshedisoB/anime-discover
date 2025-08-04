import React from 'react';
import { Star, Calendar, Play, Users } from 'lucide-react';
import { Anime } from '../store/animeApi';

interface AnimeCardProps {
  anime: Anime;
  onClick: () => void;
}

const AnimeCard: React.FC<AnimeCardProps> = ({ anime, onClick }) => {
  const formatScore = (score: number | null) => {
    return score ? score.toFixed(1) : 'N/A';
  };

  const formatMembers = (members: number) => {
    if (members >= 1000000) {
      return `${(members / 1000000).toFixed(1)}M`;
    } else if (members >= 1000) {
      return `${(members / 1000).toFixed(0)}K`;
    }
    return members.toString();
  };

  const truncateText = (text: string | null, maxLength: number) => {
    if (!text) return 'No synopsis available.';
    return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
  };

  return (
    <div 
      className="bg-gray-800 rounded-xl overflow-hidden hover:bg-gray-750 transition-all duration-300 cursor-pointer group hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/10"
      onClick={onClick}
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={anime.images.jpg.large_image_url}
          alt={anime.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {anime.trailer && (
          <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Play className="w-4 h-4 text-white" />
          </div>
        )}
        
        <div className="absolute top-3 left-3 flex gap-2">
          {anime.score && (
            <div className="bg-yellow-500/90 backdrop-blur-sm text-black px-2 py-1 rounded-full flex items-center gap-1 text-xs font-semibold">
              <Star className="w-3 h-3 fill-current" />
              {formatScore(anime.score)}
            </div>
          )}
          {anime.rank && anime.rank <= 100 && (
            <div className="bg-purple-500/90 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs font-semibold">
              #{anime.rank}
            </div>
          )}
        </div>
      </div>
      
      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-bold text-white text-sm leading-tight mb-1 group-hover:text-purple-300 transition-colors">
            {anime.title_english || anime.title}
          </h3>
          {anime.title_english && anime.title !== anime.title_english && (
            <p className="text-gray-400 text-xs">{anime.title}</p>
          )}
        </div>
        
        <div className="flex items-center justify-between text-xs text-gray-400">
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {anime.year || 'Unknown'}
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-3 h-3" />
            {formatMembers(anime.members)}
          </div>
        </div>
        
        <div className="flex flex-wrap gap-1">
          {anime.genres.slice(0, 3).map((genre) => (
            <span
              key={genre.mal_id}
              className="px-2 py-1 bg-gray-700 text-gray-300 rounded-full text-xs hover:bg-purple-600 hover:text-white transition-colors"
            >
              {genre.name}
            </span>
          ))}
          {anime.genres.length > 3 && (
            <span className="px-2 py-1 bg-gray-700 text-gray-400 rounded-full text-xs">
              +{anime.genres.length - 3}
            </span>
          )}
        </div>
        
        <p className="text-gray-400 text-xs leading-relaxed">
          {truncateText(anime.synopsis, 100)}
        </p>
        
        <div className="flex items-center justify-between pt-2 border-t border-gray-700">
          <span className="text-xs text-gray-500 uppercase tracking-wide">
            {anime.type} • {anime.episodes ? `${anime.episodes} eps` : 'Ongoing'}
          </span>
          <span className="text-xs text-gray-500">
            {anime.status}
          </span>
        </div>
      </div>
    </div>
  );
};

export default AnimeCard;