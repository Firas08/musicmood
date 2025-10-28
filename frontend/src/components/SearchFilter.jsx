import React, { useState } from 'react';
import { FaSearch, FaFilter, FaSortAmountDown, FaSortAmountUp } from 'react-icons/fa';
import { motion } from 'framer-motion';

/**
 * Composant SearchFilter - Recherche et filtrage de l'historique
 */
const SearchFilter = ({ onSearchChange, onFilterChange, onSortChange }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEmotion, setSelectedEmotion] = useState('all');
  const [sortOrder, setSortOrder] = useState('desc');

  const emotions = [
    { value: 'all', label: 'Toutes' },
    { value: 'happy', label: 'Joyeux' },
    { value: 'sad', label: 'Triste' },
    { value: 'calm', label: 'Calme' },
    { value: 'energetic', label: 'Énergique' },
    { value: 'romantic', label: 'Romantique' },
    { value: 'melancholic', label: 'Mélancolique' },
  ];

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearchChange(value);
  };

  const handleEmotionChange = (emotion) => {
    setSelectedEmotion(emotion);
    onFilterChange(emotion);
  };

  const handleSortToggle = () => {
    const newSort = sortOrder === 'desc' ? 'asc' : 'desc';
    setSortOrder(newSort);
    onSortChange(newSort);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-6 space-y-4"
    >
      {/* Barre de recherche */}
      <div className="relative">
        <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-neon-blue" />
        <input
          type="text"
          placeholder="🔍 Rechercher dans l'historique..."
          value={searchTerm}
          onChange={handleSearchChange}
          className="w-full pl-12 pr-4 py-3 bg-black/60 backdrop-blur-sm border border-neon-purple/40 rounded-2xl text-white placeholder-white/40 focus:border-neon-pink focus:shadow-neon-pink focus:outline-none transition-all duration-300"
        />
      </div>

      {/* Filtres et tri */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Label filtres */}
        <div className="flex items-center gap-2 text-white/70">
          <FaFilter className="text-neon-purple" />
          <span className="text-sm font-medium">Filtrer par émotion :</span>
        </div>

        {/* Boutons émotions */}
        <div className="flex flex-wrap gap-2">
          {emotions.map((emotion) => (
            <button
              key={emotion.value}
              onClick={() => handleEmotionChange(emotion.value)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedEmotion === emotion.value
                  ? 'bg-gradient-to-r from-netflix-red to-neon-purple text-white shadow-neon-strong'
                  : 'bg-black/60 backdrop-blur-sm border border-neon-purple/30 text-white/70 hover:border-neon-pink hover:text-white'
              }`}
            >
              {emotion.label}
            </button>
          ))}
        </div>

        {/* Bouton tri */}
        <button
          onClick={handleSortToggle}
          className="ml-auto flex items-center gap-2 px-4 py-2 bg-black/60 backdrop-blur-sm border border-neon-blue/40 rounded-full text-white/80 hover:border-neon-pink hover:shadow-neon-pink transition-all duration-300"
        >
          {sortOrder === 'desc' ? (
            <>
              <FaSortAmountDown />
              <span className="text-sm">Plus récent</span>
            </>
          ) : (
            <>
              <FaSortAmountUp />
              <span className="text-sm">Plus ancien</span>
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
};

export default SearchFilter;
