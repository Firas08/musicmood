import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';
import { motion } from 'framer-motion';
import { FaChartPie } from 'react-icons/fa';

ChartJS.register(ArcElement, Tooltip, Legend);

/**
 * Composant EmotionChart - Graphique des émotions
 */
const EmotionChart = ({ history }) => {
  if (!history || history.length === 0) {
    return null;
  }

  // Compte les émotions
  const emotionCounts = {};
  history.forEach((mood) => {
    const emotion = mood.detectedEmotion || 'unknown';
    emotionCounts[emotion] = (emotionCounts[emotion] || 0) + 1;
  });

  // Prépare les données pour le graphique
  const data = {
    labels: Object.keys(emotionCounts).map((emotion) => {
      const translations = {
        happy: 'Joyeux',
        sad: 'Triste',
        calm: 'Calme',
        energetic: 'Énergique',
        romantic: 'Romantique',
        melancholic: 'Mélancolique',
        excited: 'Excité',
        relaxed: 'Détendu',
        nostalgic: 'Nostalgique',
        angry: 'En colère',
      };
      return translations[emotion.toLowerCase()] || emotion;
    }),
    datasets: [
      {
        label: 'Nombre d\'humeurs',
        data: Object.values(emotionCounts),
        backgroundColor: [
          'rgba(229, 9, 20, 0.8)',    // Netflix red
          'rgba(157, 78, 221, 0.8)',  // Neon purple
          'rgba(255, 0, 110, 0.8)',   // Neon pink
          'rgba(0, 245, 255, 0.8)',   // Neon blue
          'rgba(255, 215, 0, 0.8)',   // Gold
          'rgba(50, 205, 50, 0.8)',   // Green
          'rgba(255, 140, 0, 0.8)',   // Orange
          'rgba(138, 43, 226, 0.8)',  // Purple
        ],
        borderColor: [
          '#E50914',
          '#9D4EDD',
          '#FF006E',
          '#00F5FF',
          '#FFD700',
          '#32CD32',
          '#FF8C00',
          '#8A2BE2',
        ],
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#ffffff',
          font: {
            size: 12,
          },
          padding: 15,
        },
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#ffffff',
        bodyColor: '#ffffff',
        borderColor: '#9D4EDD',
        borderWidth: 1,
      },
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="backdrop-blur-xl bg-black/40 border border-neon-purple/30 p-6 rounded-3xl shadow-neon-purple mb-8"
    >
      <div className="flex items-center justify-center gap-3 mb-6">
        <FaChartPie className="text-3xl text-neon-purple drop-shadow-[0_0_15px_rgba(157,78,221,0.8)]" />
        <h2 className="text-2xl font-bold bg-gradient-to-r from-netflix-red via-neon-purple to-neon-pink bg-clip-text text-transparent">
          📊 Tes émotions
        </h2>
      </div>

      <div className="h-64 md:h-80">
        <Pie data={data} options={options} />
      </div>

      <div className="mt-4 text-center text-white/60 text-sm">
        Basé sur {history.length} humeur{history.length > 1 ? 's' : ''} enregistrée{history.length > 1 ? 's' : ''}
      </div>
    </motion.div>
  );
};

export default EmotionChart;
