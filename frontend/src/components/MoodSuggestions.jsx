import React from 'react';
import { motion } from 'framer-motion';
import { FaLightbulb } from 'react-icons/fa';

/**
 * Composant MoodSuggestions - Suggestions d'humeurs cliquables
 */
const MoodSuggestions = ({ onSelect }) => {
  const suggestions = [
    { emoji: '😰', text: 'Je suis stressé et anxieux' },
    { emoji: '😊', text: 'Content et motivé pour la journée' },
    { emoji: '😌', text: 'Nostalgique et pensif' },
    { emoji: '⚡', text: 'Énergique et prêt à bouger' },
    { emoji: '😢', text: 'Un peu triste et mélancolique' },
    { emoji: '🔥', text: 'Déterminé et concentré' },
    { emoji: '😴', text: 'Fatigué mais serein' },
    { emoji: '🎉', text: 'Excité et joyeux' },
  ];

  return (
    <div className="mb-4">
      <div className="flex items-center gap-2 mb-3 text-white/70">
        <FaLightbulb className="text-neon-blue animate-pulse" />
        <span className="text-sm font-medium">💭 Suggestions rapides :</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {suggestions.map((suggestion, index) => (
          <motion.button
            key={index}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => onSelect(suggestion.text)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-black/60 backdrop-blur-sm border border-neon-purple/30 rounded-full text-white/80 text-sm hover:border-neon-pink hover:text-white hover:shadow-neon-pink transition-all duration-300"
          >
            <span>{suggestion.emoji}</span>
            <span>{suggestion.text}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default MoodSuggestions;
