import React, { useState } from 'react';
import { FaLink, FaPlay, FaSpotify } from 'react-icons/fa';
import { motion } from 'framer-motion';

/**
 * Composant SpotifyPlayer - Lecteur Spotify intégré ou lien
 */
const SpotifyPlayer = ({ playlistUrl, playlistName }) => {
  const [showPlayer, setShowPlayer] = useState(false);

  // Extrait l'ID de la playlist depuis l'URL
  const getPlaylistId = (url) => {
    const match = url.match(/playlist\/([a-zA-Z0-9]+)/);
    return match ? match[1] : null;
  };

  const playlistId = getPlaylistId(playlistUrl);

  return (
    <div className="space-y-4">
      {/* Toggle Lien / Lecteur */}
      <div className="flex justify-center gap-2">
        <button
          onClick={() => setShowPlayer(false)}
          className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
            !showPlayer
              ? 'bg-gradient-to-r from-netflix-red to-neon-purple text-white shadow-neon-strong'
              : 'bg-black/60 border border-neon-purple/30 text-white/70 hover:text-white'
          }`}
        >
          <FaLink />
          Lien
        </button>
        <button
          onClick={() => setShowPlayer(true)}
          className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
            showPlayer
              ? 'bg-gradient-to-r from-netflix-red to-neon-purple text-white shadow-neon-strong'
              : 'bg-black/60 border border-neon-purple/30 text-white/70 hover:text-white'
          }`}
        >
          <FaPlay />
          Lecteur
        </button>
      </div>

      {/* Affichage conditionnel */}
      {!showPlayer ? (
        // Mode Lien
        <motion.a
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          href={playlistUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-400 hover:to-green-500 text-white font-bold text-lg rounded-full shadow-[0_0_30px_rgba(34,197,94,0.6)] hover:shadow-[0_0_50px_rgba(34,197,94,0.9)] hover:scale-105 transition-all duration-300 w-full justify-center"
        >
          <FaSpotify className="text-3xl" />
          Écouter sur Spotify 🎵
        </motion.a>
      ) : (
        // Mode Lecteur intégré
        playlistId && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl overflow-hidden border-2 border-neon-purple/40 shadow-neon-purple"
          >
            <iframe
              src={`https://open.spotify.com/embed/playlist/${playlistId}?utm_source=generator&theme=0`}
              width="100%"
              height="380"
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              title={`Spotify playlist: ${playlistName}`}
              className="w-full"
            />
          </motion.div>
        )
      )}
    </div>
  );
};

export default SpotifyPlayer;
