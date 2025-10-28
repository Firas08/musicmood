import React, { useState, useEffect } from 'react';
import { FaSearch, FaSpinner, FaMicrophone, FaMicrophoneSlash } from 'react-icons/fa';
import { motion } from 'framer-motion';
import MoodSuggestions from './MoodSuggestions';
import { createSpeechRecognition, startRecording, stopRecording, isSpeechRecognitionSupported } from '../utils/speech';
import toast from 'react-hot-toast';

/**
 * Composant MoodInput - Formulaire de saisie de l'humeur avec voice input
 */
const MoodInput = ({ onSubmit, isLoading }) => {
  const [moodText, setMoodText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [recognition, setRecognition] = useState(null);
  const [loadingMessages, setLoadingMessages] = useState([
    '🎧 Analyse de ton humeur...',
    '🎵 Recherche de la playlist parfaite...',
    '✨ Presque prêt !',
  ]);
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);

  // Rotation des messages de chargement
  useEffect(() => {
    if (isLoading) {
      const interval = setInterval(() => {
        setCurrentMessageIndex((prev) => (prev + 1) % loadingMessages.length);
      }, 1500);
      return () => clearInterval(interval);
    }
  }, [isLoading, loadingMessages.length]);

  // Initialise la reconnaissance vocale
  useEffect(() => {
    if (isSpeechRecognitionSupported()) {
      const recog = createSpeechRecognition(
        (transcript) => {
          setMoodText(transcript);
          toast.success('Transcription réussie !', {
            icon: '🎤',
            style: {
              background: '#1a1a1a',
              color: '#fff',
              border: '1px solid #9D4EDD',
            },
          });
        },
        (error) => {
          console.error('Erreur de reconnaissance vocale:', error);
          toast.error('Erreur de reconnaissance vocale', {
            style: {
              background: '#1a1a1a',
              color: '#fff',
              border: '1px solid #E50914',
            },
          });
          setIsRecording(false);
        },
        () => {
          setIsRecording(false);
        }
      );
      setRecognition(recog);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (moodText.trim()) {
      onSubmit(moodText);
      setMoodText(''); // Réinitialise le champ après soumission
    }
  };

  const handleSuggestionSelect = (text) => {
    setMoodText(text);
  };

  const toggleRecording = () => {
    if (!recognition) {
      toast.error('Reconnaissance vocale non supportée par votre navigateur', {
        style: {
          background: '#1a1a1a',
          color: '#fff',
          border: '1px solid #E50914',
        },
      });
      return;
    }

    if (isRecording) {
      stopRecording(recognition);
      setIsRecording(false);
    } else {
      const started = startRecording(recognition);
      if (started) {
        setIsRecording(true);
        toast('Parle maintenant...', {
          icon: '🎤',
          style: {
            background: '#1a1a1a',
            color: '#fff',
            border: '1px solid #9D4EDD',
          },
        });
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="backdrop-blur-xl bg-black/40 border border-neon-purple/30 p-8 rounded-3xl shadow-neon-purple mb-8 smooth-transition hover:border-neon-purple/60 hover:shadow-neon-strong transition-all duration-300"
    >
      <form onSubmit={handleSubmit}>
        <div className="mb-6">
          <label
            htmlFor="mood-input"
            className="block text-white text-lg font-semibold mb-3 bg-gradient-to-r from-netflix-red to-neon-purple bg-clip-text text-transparent"
          >
            Comment te sens-tu aujourd'hui ? 🤔
          </label>

          {/* Textarea avec bouton micro */}
          <div className="relative">
            <textarea
              id="mood-input"
              value={moodText}
              onChange={(e) => setMoodText(e.target.value)}
              placeholder="Décris ton humeur en quelques mots... Par exemple : 'Je me sens joyeux et plein d'énergie' ou 'Je suis un peu triste aujourd'hui'"
              className="w-full p-4 pr-16 rounded-2xl bg-black/60 backdrop-blur-sm text-white placeholder-white/40 border-2 border-neon-purple/40 focus:border-neon-pink focus:shadow-neon-pink focus:outline-none transition-all duration-300 resize-none"
              rows="4"
              disabled={isLoading || isRecording}
            />

            {/* Bouton micro */}
            {isSpeechRecognitionSupported() && (
              <button
                type="button"
                onClick={toggleRecording}
                disabled={isLoading}
                className={`absolute right-4 top-4 p-3 rounded-full transition-all duration-300 ${
                  isRecording
                    ? 'bg-netflix-red recording-glow animate-recording text-white'
                    : 'bg-neon-purple/20 border border-neon-purple/40 text-neon-purple hover:bg-neon-purple/30 hover:scale-110'
                }`}
                title={isRecording ? 'Arrêter l\'enregistrement' : 'Commencer l\'enregistrement vocal'}
              >
                {isRecording ? (
                  <FaMicrophoneSlash className="text-xl" />
                ) : (
                  <FaMicrophone className="text-xl" />
                )}
              </button>
            )}
          </div>
        </div>

        {/* Suggestions d'humeurs */}
        <MoodSuggestions onSelect={handleSuggestionSelect} />

        <div className="text-center mb-4">
          <p className="text-white/80 text-sm italic">
            💭 Sois sincère ! Plus tu es précis, meilleure sera ta playlist 🎶
          </p>
        </div>

        <motion.button
          type="submit"
          disabled={isLoading || !moodText.trim()}
          whileHover={!isLoading && moodText.trim() ? { scale: 1.05 } : {}}
          whileTap={!isLoading && moodText.trim() ? { scale: 0.95 } : {}}
          className={`w-full py-4 px-8 rounded-2xl font-bold text-white text-lg flex items-center justify-center gap-3 transition-all duration-300 ${
            isLoading || !moodText.trim()
              ? 'bg-gray-600 cursor-not-allowed opacity-50'
              : 'bg-gradient-to-r from-netflix-red via-neon-purple to-neon-pink bg-200 animate-gradient-shift shadow-neon-strong hover:shadow-[0_0_50px_rgba(229,9,20,0.9),0_0_80px_rgba(157,78,221,0.7)] animate-pulse-slow'
          }`}
        >
          {isLoading ? (
            <>
              <FaSpinner className="animate-spin text-2xl" />
              <motion.span
                key={currentMessageIndex}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.3 }}
              >
                {loadingMessages[currentMessageIndex]}
              </motion.span>
            </>
          ) : (
            <>
              <FaSearch className="text-2xl" />
              Trouver ma playlist 🎧
            </>
          )}
        </motion.button>
      </form>
    </motion.div>
  );
};

export default MoodInput;
