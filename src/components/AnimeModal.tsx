import React from 'react';
import { X, Star, Calendar, Users, Play, ExternalLink, Clock } from 'lucide-react';
import { Anime } from '../store/animeApi';

interface AnimeModalProps {
  anime: Anime;
  isOpen: boolean;
  onClose: () => void;
}

const AnimeModal: React.FC<AnimeModalProps> = ({ anime, isOpen, onClose }) => {
  if (!isOpen) return null;

  const formatMembers = (members: number) => {
    return members.toLocaleString();
  };

  const formatScore = (score: number | null) => {
    return score ? score.toFixed(2) : 'Not rated';
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black/70 rounded-full p-2 transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
          
          <div className="relative h-64 md:h-80 overflow-hidden rounded-t-2xl">
            <img
              src={anime.images.jpg.large_image_url}
              alt={anime.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
          </div>
        </div>
        
        <div className="p-6 space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              {anime.title_english || anime.title}
            </h2>
            {anime.title_english && anime.title !== anime.title_english && (
              <p className="text-gray-400 text-lg">{anime.title}</p>
            )}
            <p className="text-gray-500">{anime.title_japanese}</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gray-800 rounded-lg p-4 text-center">
              <div className="flex items-center justify-center mb-2">
                <Star className="w-5 h-5 text-yellow-500 fill-current" />
              </div>
              <div className="text-lg font-bold text-white">{formatScore(anime.score)}</div>
              <div className="text-xs text-gray-400">Score</div>
            </div>
            
            <div className="bg-gray-800 rounded-lg p-4 text-center">
              <div className="flex items-center justify-center mb-2">
                <Users className="w-5 h-5 text-blue-500" />
              </div>
              <div className="text-lg font-bold text-white">{formatMembers(anime.members)}</div>
              <div className="text-xs text-gray-400">Members</div>
            </div>
            
            <div className="bg-gray-800 rounded-lg p-4 text-center">
              <div className="flex items-center justify-center mb-2">
                <Calendar className="w-5 h-5 text-green-500" />
              </div>
              <div className="text-lg font-bold text-white">{anime.year || 'Unknown'}</div>
              <div className="text-xs text-gray-400">Year</div>
            </div>
            
            <div className="bg-gray-800 rounded-lg p-4 text-center">
              <div className="flex items-center justify-center mb-2">
                <Clock className="w-5 h-5 text-purple-500" />
              </div>
              <div className="text-lg font-bold text-white">{anime.episodes || 'N/A'}</div>
              <div className="text-xs text-gray-400">Episodes</div>
            </div>
          </div>
          
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">Synopsis</h3>
              <p className="text-gray-300 leading-relaxed">
                {anime.synopsis || 'No synopsis available.'}
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h4 className="text-sm font-semibold text-gray-400 mb-2 uppercase tracking-wide">Details</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Type:</span>
                    <span className="text-white">{anime.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Status:</span>
                    <span className="text-white">{anime.status}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Source:</span>
                    <span className="text-white">{anime.source}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Duration:</span>
                    <span className="text-white">{anime.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Rating:</span>
                    <span className="text-white">{anime.rating}</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="text-sm font-semibold text-gray-400 mb-2 uppercase tracking-wide">Statistics</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Rank:</span>
                    <span className="text-white">#{anime.rank || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Popularity:</span>
                    <span className="text-white">#{anime.popularity}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Favorites:</span>
                    <span className="text-white">{anime.favorites.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Scored by:</span>
                    <span className="text-white">{anime.scored_by?.toLocaleString() || 'N/A'}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="text-sm font-semibold text-gray-400 mb-2 uppercase tracking-wide">Genres</h4>
              <div className="flex flex-wrap gap-2">
                {anime.genres.map((genre) => (
                  <span
                    key={genre.mal_id}
                    className="px-3 py-1 bg-purple-600 text-white rounded-full text-sm hover:bg-purple-700 transition-colors"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            </div>
            
            {anime.themes.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold text-gray-400 mb-2 uppercase tracking-wide">Themes</h4>
                <div className="flex flex-wrap gap-2">
                  {anime.themes.map((theme) => (
                    <span
                      key={theme.mal_id}
                      className="px-3 py-1 bg-gray-700 text-gray-300 rounded-full text-sm hover:bg-gray-600 transition-colors"
                    >
                      {theme.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
          
          <div className="flex gap-3 pt-4 border-t border-gray-700">
            {anime.trailer && (
              <a
                href={anime.trailer.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                <Play className="w-4 h-4" />
                Watch Trailer
              </a>
            )}
            <a
              href={anime.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              View on MAL
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnimeModal;