import React, { useEffect } from 'react';
import { FaHeart, FaSmile } from 'react-icons/fa';
import { motion } from 'framer-motion';
import SpotifyPlayer from './SpotifyPlayer';
import ShareButton from './ShareButton';
import { launchConfetti } from '../utils/confetti';

/**
 * Mapping des émotions vers des emojis
 */
const emotionEmojis = {
  happy: '😊',
  sad: '😢',
  calm: '😌',
  energetic: '⚡',
  angry: '😠',
  romantic: '❤️',
  melancholic: '🌧️',
  excited: '🤩',
  relaxed: '🧘',
  nostalgic: '🌅',
  default: '🎭',
};

/**
 * Mapping des émotions vers des traductions françaises
 */
const emotionTranslations = {
  happy: 'Joyeux',
  sad: 'Triste',
  calm: 'Calme',
  energetic: 'Énergique',
  angry: 'En colère',
  romantic: 'Romantique',
  melancholic: 'Mélancolique',
  excited: 'Excité',
  relaxed: 'Détendu',
  nostalgic: 'Nostalgique',
};

/**
 * Mapping des émotions vers des animations
 */
const emotionAnimations = {
  happy: 'animate-bounce-slow',
  sad: 'animate-pulse-slow',
  calm: 'animate-float',
  energetic: 'animate-wiggle',
  angry: 'animate-wiggle',
  romantic: 'animate-pulse',
  melancholic: 'animate-float',
  excited: 'animate-bounce-slow',
  relaxed: 'animate-wave',
  nostalgic: 'animate-float',
  default: 'animate-float',
};

/**
 * Composant MoodResult - Affiche le résultat avec confetti et player intégré
 */
const MoodResult = ({ result }) => {
  const { emotion, playlistName, playlistUrl, userInput } = result || {};

  if (!result) return null;

  const emoji = emotionEmojis[emotion?.toLowerCase()] || emotionEmojis.default;
  const emotionFr = emotionTranslations[emotion?.toLowerCase()] || emotion;
  const emojiAnimation = emotionAnimations[emotion?.toLowerCase()] || emotionAnimations.default;

  // Lance les confetti lors du montage
  useEffect(() => {
    launchConfetti();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, type: 'spring' }}
      className="backdrop-blur-xl bg-black/50 border-2 border-neon-pink/40 p-8 rounded-3xl shadow-neon-pink mb-8 hover:border-neon-pink/80 hover:shadow-[0_0_60px_rgba(255,0,110,0.8)] transition-all duration-300"
    >
      <div className="text-center">
        {/* Emoji de l'émotion avec animation dynamique */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className={`text-8xl mb-4 drop-shadow-[0_0_30px_rgba(255,0,110,0.6)] ${emojiAnimation}`}
        >
          {emoji}
        </motion.div>

        {/* Message d'humeur détectée */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-6"
        >
          <h2 className="text-3xl font-bold text-white mb-2">
            Ton humeur semble :{' '}
            <span className="bg-gradient-to-r from-netflix-red via-neon-purple to-neon-pink bg-clip-text text-transparent bg-200 animate-gradient-shift">
              {emotionFr}
            </span>
          </h2>
          <p className="text-white/80 italic">"{userInput}"</p>
        </motion.div>

        {/* Séparateur décoratif */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.4 }}
          className="flex items-center justify-center gap-2 mb-6"
        >
          <div className="h-1 w-20 bg-gradient-to-r from-transparent via-neon-purple to-transparent rounded shadow-neon-purple"></div>
          <FaHeart className="text-neon-pink text-xl animate-pulse drop-shadow-[0_0_15px_rgba(255,0,110,0.9)]" />
          <div className="h-1 w-20 bg-gradient-to-r from-transparent via-neon-purple to-transparent rounded shadow-neon-purple"></div>
        </motion.div>

        {/* Playlist recommandée */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-black/60 backdrop-blur-md border border-neon-purple/30 p-6 rounded-2xl mb-6 shadow-neon-purple"
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <FaSmile className="text-neon-blue text-2xl drop-shadow-[0_0_10px_rgba(0,245,255,0.8)]" />
            <h3 className="text-2xl font-semibold bg-gradient-to-r from-neon-purple to-neon-pink bg-clip-text text-transparent">
              Playlist recommandée
            </h3>
          </div>
          <p className="text-xl text-white/90 font-medium mb-4">🎵 {playlistName}</p>
        </motion.div>

        {/* Spotify Player intégré */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <SpotifyPlayer playlistUrl={playlistUrl} playlistName={playlistName} />
        </motion.div>

        {/* Bouton de partage */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-6 flex justify-center"
        >
          <ShareButton emotion={emotion} playlistUrl={playlistUrl} playlistName={playlistName} />
        </motion.div>

        {/* Message encourageant */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-6 text-white/70 text-sm"
        >
          ✨ Profite bien de ta musique ! ✨
        </motion.div>
      </div>
    </motion.div>
  );
};

export default MoodResult;
