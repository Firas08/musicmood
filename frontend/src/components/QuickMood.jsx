import React from 'react';
import { motion } from 'framer-motion';

/**
 * Composant QuickMood - Sélection rapide d'humeur
 */
const QuickMood = ({ onSelect }) => {
  const moods = [
    { emoji: '😊', label: 'Excellent', text: 'Je me sens excellent et plein de joie' },
    { emoji: '🙂', label: 'Bien', text: 'Je me sens bien et détendu' },
    { emoji: '😐', label: 'Moyen', text: 'Je me sens moyen, ni bien ni mal' },
    { emoji: '😕', label: 'Pas top', text: 'Je ne me sens pas très bien aujourd\'hui' },
    { emoji: '😢', label: 'Terrible', text: 'Je me sens vraiment triste et abattu' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="backdrop-blur-xl bg-black/30 border border-neon-blue/30 p-6 rounded-3xl shadow-[0_0_20px_rgba(0,245,255,0.3)] mb-8"
    >
      <h3 className="text-xl font-semibold text-center mb-4 bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-transparent">
        ☀️ Comment te sens-tu aujourd'hui ?
      </h3>
      <div className="flex flex-wrap justify-center gap-3">
        {moods.map((mood, index) => (
          <motion.button
            key={index}
            whileHover={{ scale: 1.1, y: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelect(mood.text)}
            className="flex flex-col items-center gap-2 px-6 py-3 bg-black/60 backdrop-blur-sm border border-neon-blue/40 rounded-2xl hover:border-neon-pink hover:shadow-neon-pink transition-all duration-300 group"
            title={`Cliquer pour: ${mood.text}`}
          >
            <span className="text-4xl transform group-hover:scale-125 transition-transform duration-300">
              {mood.emoji}
            </span>
            <span className="text-white/80 text-sm font-medium group-hover:text-white transition-colors">
              {mood.label}
            </span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};

export default QuickMood;
