import React, { useState, useEffect, useMemo } from 'react';
import { Sparkles, TrendingUp, Calendar } from 'lucide-react';
import { useGetAnimeListQuery } from './store/animeApi';
import AnimeCard from './components/AnimeCard';
import AnimeModal from './components/AnimeModal';
import SearchBar from './components/SearchBar';
import LoadingSkeleton from './components/LoadingSkeleton';
import LoadingSpinner from './components/LoadingSpinner';
import Pagination from './components/Pagination';
import ErrorMessage from './components/ErrorMessage';
import type { Anime } from './store/animeApi';

function App() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState('');
  const [selectedAnime, setSelectedAnime] = useState<Anime | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery);
      setCurrentPage(1); // Reset to first page when searching
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const {
    data: animeData,
    error,
    isLoading,
    isFetching,
    refetch,
  } = useGetAnimeListQuery({
    page: currentPage,
    q: debouncedSearchQuery || undefined,
    limit: 20,
  });

  const handleAnimeClick = (anime: Anime) => {
    setSelectedAnime(anime);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedAnime(null);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
  };

  const handleSearchClear = () => {
    setSearchQuery('');
    setDebouncedSearchQuery('');
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const stats = useMemo(() => {
    if (!animeData) return null;
    
    return {
      totalAnime: animeData.pagination.items.total.toLocaleString(),
      currentResults: animeData.data.length,
      averageScore: (
        animeData.data.reduce((sum, anime) => sum + (anime.score || 0), 0) / 
        animeData.data.filter(anime => anime.score).length
      ).toFixed(1),
    };
  }, [animeData]);

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
        <div className="container mx-auto px-4 py-8">
          <ErrorMessage
            message="Failed to load anime data. Please check your connection and try again."
            onRetry={refetch}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
      <header className="bg-black/20 backdrop-blur-sm border-b border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-center mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  Anime Discovery
                </h1>
                <p className="text-gray-400 text-sm">Anime information from Jikan API</p>
              </div>
            </div>
          </div>
          
          <SearchBar
            value={searchQuery}
            onChange={handleSearchChange}
            onClear={handleSearchClear}
          />
        </div>
      </header>

      {/* Stats Bar */}
      {stats && !isLoading && (
        <div className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-center gap-8 text-sm">
              <div className="flex items-center gap-2 text-gray-300">
                <TrendingUp className="w-4 h-4 text-purple-400" />
                <span>{stats.totalAnime} Total Anime</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <Calendar className="w-4 h-4 text-blue-400" />
                <span>{stats.currentResults} Results</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <Sparkles className="w-4 h-4 text-yellow-400" />
                <span>Avg Score: {stats.averageScore}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Search Results Header */}
        {debouncedSearchQuery && !isLoading && animeData && (
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-white mb-2">
              Search results for "{debouncedSearchQuery}"
            </h2>
            <p className="text-gray-400">
              Found {animeData.pagination.items.total.toLocaleString()} results
            </p>
          </div>
        )}

        {/* Loading State */}
        {isLoading ? (
          <LoadingSkeleton />
        ) : (
          <>
            {/* Anime Grid */}
            {animeData && animeData.data.length > 0 ? (
              <>
                <div className="relative">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {animeData.data.map((anime) => (
                      <AnimeCard
                        key={anime.mal_id}
                        anime={anime}
                        onClick={() => handleAnimeClick(anime)}
                      />
                    ))}
                  </div>
                  
                  {/* Loading Overlay */}
                  {isFetching && !isLoading && (
                    <div className="absolute inset-0 bg-gray-900/50 backdrop-blur-sm flex items-center justify-center rounded-xl">
                      <LoadingSpinner />
                    </div>
                  )}
                </div>

                {/* Pagination */}
                <Pagination
                  currentPage={currentPage}
                  totalPages={animeData.pagination.last_visible_page}
                  hasNextPage={animeData.pagination.has_next_page}
                  onPageChange={handlePageChange}
                />
              </>
            ) : (
              <div className="text-center py-12">
                <div className="text-gray-400 text-lg mb-2">No anime found</div>
                {debouncedSearchQuery && (
                  <p className="text-gray-500">
                    Try adjusting your search terms or{' '}
                    <button
                      onClick={handleSearchClear}
                      className="text-purple-400 hover:text-purple-300 underline"
                    >
                      browse all anime
                    </button>
                  </p>
                )}
              </div>
            )}
          </>
        )}
      </main>

      {/* Modal */}
      {selectedAnime && (
        <AnimeModal
          anime={selectedAnime}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}

export default App;