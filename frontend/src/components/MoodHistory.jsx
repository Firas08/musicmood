import React, { useState, useMemo } from 'react';
import { FaTrash, FaSpotify, FaClock, FaHistory, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import SearchFilter from './SearchFilter';

const ITEMS_PER_PAGE = 9; // 9 cartes par page (3x3 grille)

/**
 * Mapping des émotions vers des emojis et couleurs
 */
const emotionConfig = {
  happy: { emoji: '😊', color: 'from-yellow-400 to-orange-500', bgGlow: 'rgba(251,191,36,0.2)', label: 'Joyeux' },
  sad: { emoji: '😢', color: 'from-blue-400 to-blue-600', bgGlow: 'rgba(59,130,246,0.2)', label: 'Triste' },
  calm: { emoji: '😌', color: 'from-green-400 to-teal-500', bgGlow: 'rgba(52,211,153,0.2)', label: 'Calme' },
  energetic: { emoji: '⚡', color: 'from-red-500 to-pink-600', bgGlow: 'rgba(239,68,68,0.2)', label: 'Énergique' },
  neutral: { emoji: '😐', color: 'from-gray-400 to-gray-600', bgGlow: 'rgba(156,163,175,0.2)', label: 'Neutre' },
  angry: { emoji: '😠', color: 'from-red-600 to-red-800', bgGlow: 'rgba(220,38,38,0.2)', label: 'En colère' },
  romantic: { emoji: '❤️', color: 'from-pink-500 to-rose-600', bgGlow: 'rgba(236,72,153,0.2)', label: 'Romantique' },
  default: { emoji: '🎭', color: 'from-purple-500 to-indigo-600', bgGlow: 'rgba(168,85,247,0.2)', label: 'Autre' },
};

/**
 * Formatte une date ISO en format relatif ou absolu
 */
const formatDate = (isoDate) => {
  const date = new Date(isoDate);
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "À l'instant";
  if (diffMins < 60) return `Il y a ${diffMins} min`;
  if (diffHours < 24) return `Il y a ${diffHours}h`;
  if (diffDays < 7) return `Il y a ${diffDays}j`;

  return date.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'short',
    year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
  });
};

/**
 * Composant de carte de mood moderne
 */
const MoodCard = ({ mood, onDelete, index }) => {
  const config = emotionConfig[mood.detectedEmotion?.toLowerCase()] || emotionConfig.default;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ delay: index * 0.03, duration: 0.3 }}
      whileHover={{ scale: 1.02, y: -5 }}
      className="group relative"
    >
      {/* Carte principale */}
      <div
        className="relative bg-gradient-to-br from-black/90 via-black/80 to-black/70 backdrop-blur-xl border border-white/10 rounded-3xl p-6 overflow-hidden transition-all duration-500 hover:border-white/30 hover:shadow-2xl"
        style={{ boxShadow: `0 10px 40px ${config.bgGlow}` }}
      >
        {/* Background glow animé */}
        <div
          className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${config.color} rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500`}
        ></div>

        {/* Header avec emoji et temps */}
        <div className="relative flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="text-5xl drop-shadow-2xl animate-float">
              {config.emoji}
            </div>
            <div>
              <div className={`text-lg font-bold bg-gradient-to-r ${config.color} bg-clip-text text-transparent`}>
                {config.label}
              </div>
              <div className="flex items-center gap-1 text-white/50 text-xs mt-1">
                <FaClock className="text-[10px]" />
                {formatDate(mood.createdAt)}
              </div>
            </div>
          </div>

          {/* Bouton supprimer */}
          <button
            onClick={() => onDelete(mood.id)}
            className="opacity-0 group-hover:opacity-100 transition-opacity p-2 rounded-full bg-red-500/20 hover:bg-red-500/40 text-red-400 hover:text-red-300"
            title="Supprimer"
          >
            <FaTrash className="text-sm" />
          </button>
        </div>

        {/* Citation de l'humeur */}
        <div className="relative mb-4">
          <p className="text-white/90 text-sm italic line-clamp-2 leading-relaxed">
            "{mood.userInput}"
          </p>
        </div>

        {/* Playlist avec Spotify */}
        <div className="relative flex items-center justify-between gap-3 pt-4 border-t border-white/10">
          <div className="flex-1 min-w-0">
            <p className="text-white/60 text-xs mb-1">Playlist recommandée</p>
            <p className="text-white text-sm font-medium truncate">
              {mood.playlistName}
            </p>
          </div>
          <a
            href={mood.playlistUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-400 hover:to-green-500 text-white text-sm font-medium rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-500/50"
          >
            <FaSpotify className="text-lg" />
            <span className="hidden sm:inline">Écouter</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
};

/**
 * Composant de pagination
 */
const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const pages = [];
  const maxVisible = 5;

  let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
  let endPage = Math.min(totalPages, startPage + maxVisible - 1);

  if (endPage - startPage < maxVisible - 1) {
    startPage = Math.max(1, endPage - maxVisible + 1);
  }

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  return (
    <div className="flex items-center justify-center gap-2 mt-8">
      {/* Bouton précédent */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="p-3 rounded-xl bg-white/10 hover:bg-white/20 text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300 hover:scale-105"
      >
        <FaChevronLeft />
      </button>

      {/* Première page */}
      {startPage > 1 && (
        <>
          <button
            onClick={() => onPageChange(1)}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all duration-300 hover:scale-105"
          >
            1
          </button>
          {startPage > 2 && <span className="text-white/50">...</span>}
        </>
      )}

      {/* Pages numérotées */}
      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`px-4 py-2 rounded-xl transition-all duration-300 hover:scale-105 ${
            page === currentPage
              ? 'bg-gradient-to-r from-netflix-red to-neon-purple text-white shadow-lg'
              : 'bg-white/10 hover:bg-white/20 text-white'
          }`}
        >
          {page}
        </button>
      ))}

      {/* Dernière page */}
      {endPage < totalPages && (
        <>
          {endPage < totalPages - 1 && <span className="text-white/50">...</span>}
          <button
            onClick={() => onPageChange(totalPages)}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all duration-300 hover:scale-105"
          >
            {totalPages}
          </button>
        </>
      )}

      {/* Bouton suivant */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="p-3 rounded-xl bg-white/10 hover:bg-white/20 text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300 hover:scale-105"
      >
        <FaChevronRight />
      </button>
    </div>
  );
};

/**
 * Composant MoodHistory - Affiche l'historique en grille moderne avec pagination
 */
const MoodHistory = ({ history, onDelete, isLoading }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEmotion, setSelectedEmotion] = useState('all');
  const [sortOrder, setSortOrder] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);

  // Filtre et trie l'historique
  const filteredHistory = useMemo(() => {
    if (!history) return [];

    let filtered = [...history];

    if (searchTerm) {
      filtered = filtered.filter((mood) =>
        mood.userInput?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mood.playlistName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mood.detectedEmotion?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedEmotion !== 'all') {
      filtered = filtered.filter(
        (mood) => mood.detectedEmotion?.toLowerCase() === selectedEmotion
      );
    }

    filtered.sort((a, b) => {
      const dateA = new Date(a.createdAt);
      const dateB = new Date(b.createdAt);
      return sortOrder === 'desc' ? dateB - dateA : dateA - dateB;
    });

    return filtered;
  }, [history, searchTerm, selectedEmotion, sortOrder]);

  // Réinitialise à la page 1 quand les filtres changent
  useMemo(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedEmotion, sortOrder]);

  // Pagination
  const totalPages = Math.ceil(filteredHistory.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentMoods = filteredHistory.slice(startIndex, endIndex);

  if (!history) {
    return (
      <div className="backdrop-blur-xl bg-black/40 border border-neon-purple/30 p-8 rounded-3xl">
        <div className="text-center text-white/60">Chargement...</div>
      </div>
    );
  }

  if (history.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="backdrop-blur-xl bg-black/40 border border-neon-purple/30 p-12 rounded-3xl text-center"
      >
        <div className="text-7xl mb-4 animate-float">🎭</div>
        <h3 className="text-white text-2xl font-bold mb-2">Aucune humeur enregistrée</h3>
        <p className="text-white/70">Partage ton humeur pour voir ton historique ici !</p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Header de la section */}
      <div className="backdrop-blur-xl bg-gradient-to-br from-black/60 to-black/40 border border-netflix-red/30 p-6 rounded-3xl">
        <div className="flex items-center justify-center gap-3 mb-4">
          <FaHistory className="text-4xl text-netflix-red drop-shadow-[0_0_20px_rgba(229,9,20,0.8)] animate-pulse" />
          <h2 className="text-3xl font-bold bg-gradient-to-r from-netflix-red via-neon-purple to-neon-pink bg-clip-text text-transparent">
            Ton Voyage Musical
          </h2>
        </div>

        {/* Recherche et filtres */}
        <SearchFilter
          onSearchChange={setSearchTerm}
          onFilterChange={setSelectedEmotion}
          onSortChange={setSortOrder}
        />

        {/* Compteur */}
        <div className="text-center mt-4 text-white/60 text-sm">
          {filteredHistory.length > 0 ? (
            <>
              Affichage de {startIndex + 1}-{Math.min(endIndex, filteredHistory.length)} sur{' '}
              {filteredHistory.length} humeur{filteredHistory.length > 1 ? 's' : ''}
              {filteredHistory.length !== history.length && ` (${history.length} au total)`}
            </>
          ) : (
            <>0 humeur</>
          )}
        </div>
      </div>

      {/* Grille de cartes */}
      {filteredHistory.length === 0 ? (
        <div className="backdrop-blur-xl bg-black/40 border border-white/10 p-12 rounded-3xl text-center">
          <div className="text-6xl mb-4">🔍</div>
          <p className="text-white/60">Aucun résultat trouvé</p>
        </div>
      ) : (
        <>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {currentMoods.map((mood, index) => (
                <MoodCard
                  key={mood.id}
                  mood={mood}
                  onDelete={onDelete}
                  index={index}
                />
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Pagination */}
          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </>
      )}
    </motion.div>
  );
};

export default MoodHistory;
