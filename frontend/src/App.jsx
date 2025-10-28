import { useState, useEffect } from 'react';
import './App.css';
import { Toaster, toast } from 'react-hot-toast';
import { motion } from 'framer-motion';
import Header from './components/Header';
import QuickMood from './components/QuickMood';
import MoodInput from './components/MoodInput';
import MoodResult from './components/MoodResult';
import MoodHistory from './components/MoodHistory';
import EmotionChart from './components/EmotionChart';
import EmotionTrendChart from './components/EmotionTrendChart';
import { submitMood, getMoodHistory, deleteMood } from './services/api';

/**
 * Composant principal de l'application MusicMood - Version améliorée
 */
function App() {
  // États de l'application
  const [currentResult, setCurrentResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isHistoryLoading, setIsHistoryLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * Charge l'historique au montage du composant
   */
  useEffect(() => {
    loadHistory();
  }, []);

  /**
   * Charge l'historique des humeurs depuis le backend
   */
  const loadHistory = async () => {
    setIsHistoryLoading(true);
    try {
      const data = await getMoodHistory();
      setHistory(data);
      setError(null);
    } catch (err) {
      console.error('Erreur lors du chargement de l\'historique:', err);
      setError(err.message);
      toast.error('Impossible de charger l\'historique', {
        icon: '⚠️',
        style: {
          background: '#1a1a1a',
          color: '#fff',
          border: '1px solid #E50914',
        },
      });
    } finally {
      setIsHistoryLoading(false);
    }
  };

  /**
   * Gère la soumission d'une nouvelle humeur
   * @param {string} moodText - Le texte de l'humeur saisi par l'utilisateur
   */
  const handleMoodSubmit = async (moodText) => {
    setIsLoading(true);
    setError(null);

    try {
      // Envoie l'humeur au backend
      const result = await submitMood(moodText);

      // Met à jour le résultat actuel
      setCurrentResult({
        emotion: result.emotion,
        playlistName: result.playlistName,
        playlistUrl: result.playlistUrl,
        userInput: moodText,
      });

      // Toast de succès
      toast.success('Playlist trouvée !', {
        icon: '🎵',
        style: {
          background: '#1a1a1a',
          color: '#fff',
          border: '1px solid #9D4EDD',
        },
      });

      // Recharge l'historique pour inclure la nouvelle entrée
      await loadHistory();

      // Scroll automatique vers le résultat
      setTimeout(() => {
        window.scrollTo({
          top: 300,
          behavior: 'smooth',
        });
      }, 100);
    } catch (err) {
      console.error('Erreur lors de la soumission:', err);
      setError(err.message);
      toast.error('Erreur de connexion', {
        icon: '❌',
        style: {
          background: '#1a1a1a',
          color: '#fff',
          border: '1px solid #E50914',
        },
      });
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Gère la suppression d'une humeur de l'historique
   * @param {number} id - L'ID de l'humeur à supprimer
   */
  const handleDelete = async (id) => {
    // Confirmation avant suppression
    if (!window.confirm('Es-tu sûr de vouloir supprimer cette humeur ?')) {
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      await deleteMood(id);

      // Met à jour l'historique localement sans recharger
      setHistory((prev) => prev.filter((mood) => mood.id !== id));

      // Toast de succès
      toast.success('Humeur supprimée', {
        icon: '🗑️',
        style: {
          background: '#1a1a1a',
          color: '#fff',
          border: '1px solid #9D4EDD',
        },
      });
    } catch (err) {
      console.error('Erreur lors de la suppression:', err);
      setError(err.message);
      toast.error('Impossible de supprimer', {
        icon: '❌',
        style: {
          background: '#1a1a1a',
          color: '#fff',
          border: '1px solid #E50914',
        },
      });
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Gère la sélection rapide d'humeur
   * @param {string} moodText - Texte de l'humeur sélectionnée
   */
  const handleQuickMoodSelect = (moodText) => {
    handleMoodSubmit(moodText);
  };

  return (
    <div className="app-container min-h-screen relative z-10">
      {/* Toaster pour les notifications */}
      <Toaster
        position="top-right"
        reverseOrder={false}
        toastOptions={{
          duration: 3000,
          style: {
            background: '#1a1a1a',
            color: '#fff',
            border: '1px solid #9D4EDD',
          },
        }}
      />

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <Header />

        {/* Notification d'erreur */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="backdrop-blur-xl bg-netflix-red/20 border-2 border-netflix-red shadow-neon-red p-4 rounded-2xl mb-6"
          >
            <div className="flex items-center gap-3">
              <span className="text-3xl">⚠️</span>
              <div>
                <p className="text-white font-bold">Erreur</p>
                <p className="text-white/90 text-sm">{error}</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Sélection rapide d'humeur */}
        <QuickMood onSelect={handleQuickMoodSelect} />

        {/* Formulaire de saisie d'humeur */}
        <MoodInput onSubmit={handleMoodSubmit} isLoading={isLoading} />

        {/* Résultat de l'analyse */}
        {currentResult && <MoodResult result={currentResult} />}

        {/* Graphique des émotions */}
        {history.length > 0 && !isHistoryLoading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-12"
          >
            <EmotionChart history={history} />
          </motion.div>
        )}

        {/* Graphique d'évolution des émotions */}
        {history.length > 0 && !isHistoryLoading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="mt-12"
          >
            <EmotionTrendChart history={history} />
          </motion.div>
        )}

        {/* Historique des humeurs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-12"
        >
          <MoodHistory
            history={isHistoryLoading ? null : history}
            onDelete={handleDelete}
            isLoading={isLoading}
          />
        </motion.div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12 pb-8"
        >
          <p className="text-white/60 text-sm bg-gradient-to-r from-netflix-red via-neon-purple to-neon-pink bg-clip-text text-transparent font-semibold">
            Made with ❤️ and 🎵 by MusicMood
          </p>
          <p className="text-white/40 text-xs mt-2">
            Propulsé par React, Tailwind CSS & Framer Motion
          </p>
        </motion.footer>
      </div>
    </div>
  );
}

export default App;
