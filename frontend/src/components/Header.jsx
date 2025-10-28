import React from 'react';
import { FaMusic, FaHeart } from 'react-icons/fa';

/**
 * Composant Header - Affiche le logo et le titre de l'application
 */
const Header = () => {
  return (
    <header className="text-center mb-12 animate-fade-in">
      <div className="flex items-center justify-center gap-4 mb-4">
        <FaMusic className="text-6xl text-netflix-red animate-float drop-shadow-[0_0_20px_rgba(229,9,20,0.8)]" />
        <h1 className="text-6xl font-bold bg-gradient-to-r from-netflix-red via-neon-purple to-neon-pink bg-clip-text text-transparent drop-shadow-lg animate-glow">
          MusicMood
        </h1>
      </div>
      <p className="text-2xl text-white/90 flex items-center justify-center gap-2">
        Trouve ta playlist selon ton humeur
        <FaHeart className="text-neon-pink animate-pulse drop-shadow-[0_0_15px_rgba(255,0,110,0.8)]" />
      </p>
      <div className="mt-4 text-white/70 text-sm">
        🎧 Décris comment tu te sens et découvre la playlist parfaite 🎵
      </div>
    </header>
  );
};

export default Header;
