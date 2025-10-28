import React, { useMemo } from 'react';
import { Line } from 'react-chartjs-2';
import { motion } from 'framer-motion';
import { FaChartLine } from 'react-icons/fa';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';

// Enregistrement des composants Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

/**
 * Mapping des émotions vers des scores de positivité
 */
const emotionScores = {
  happy: 10,
  calm: 7,
  energetic: 8,
  neutral: 5,
  sad: 2,
  angry: 1,
};

/**
 * Mapping des émotions vers des couleurs
 */
const emotionColors = {
  happy: { border: 'rgb(251, 191, 36)', bg: 'rgba(251, 191, 36, 0.1)' },
  calm: { border: 'rgb(52, 211, 153)', bg: 'rgba(52, 211, 153, 0.1)' },
  energetic: { border: 'rgb(239, 68, 68)', bg: 'rgba(239, 68, 68, 0.1)' },
  neutral: { border: 'rgb(156, 163, 175)', bg: 'rgba(156, 163, 175, 0.1)' },
  sad: { border: 'rgb(59, 130, 246)', bg: 'rgba(59, 130, 246, 0.1)' },
};

/**
 * Composant de graphique d'évolution des émotions
 */
const EmotionTrendChart = ({ history }) => {
  const chartData = useMemo(() => {
    if (!history || history.length === 0) return null;

    // Trier par date
    const sorted = [...history].sort((a, b) =>
      new Date(a.createdAt) - new Date(b.createdAt)
    );

    // Prendre les 30 dernières entrées maximum
    const last30 = sorted.slice(-30);

    // Préparer les données
    const labels = last30.map((mood) => {
      const date = new Date(mood.createdAt);
      const now = new Date();
      const diffDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));

      if (diffDays === 0) return "Aujourd'hui";
      if (diffDays === 1) return "Hier";
      if (diffDays < 7) return `Il y a ${diffDays}j`;

      return date.toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'short'
      });
    });

    const scores = last30.map((mood) =>
      emotionScores[mood.detectedEmotion] || emotionScores.neutral
    );

    const pointColors = last30.map((mood) =>
      emotionColors[mood.detectedEmotion]?.border || emotionColors.neutral.border
    );

    const pointBackgroundColors = last30.map((mood) =>
      emotionColors[mood.detectedEmotion]?.bg || emotionColors.neutral.bg
    );

    return {
      labels,
      datasets: [
        {
          label: 'Ton humeur dans le temps',
          data: scores,
          borderColor: 'rgb(157, 78, 221)',
          backgroundColor: 'rgba(157, 78, 221, 0.1)',
          borderWidth: 3,
          tension: 0.4, // Courbe lisse
          fill: true,
          pointRadius: 6,
          pointHoverRadius: 10,
          pointBackgroundColor: pointColors,
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointHoverBackgroundColor: '#fff',
          pointHoverBorderColor: pointColors,
          pointHoverBorderWidth: 3,
        }
      ]
    };
  }, [history]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: true,
        backgroundColor: 'rgba(0, 0, 0, 0.9)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: 'rgb(157, 78, 221)',
        borderWidth: 1,
        padding: 12,
        displayColors: false,
        callbacks: {
          title: (context) => {
            return context[0].label;
          },
          label: (context) => {
            const score = context.parsed.y;
            const mood = history[context.dataIndex];

            let emotion = 'Neutre';
            if (score >= 9) emotion = '😊 Très positif';
            else if (score >= 7) emotion = '😌 Positif';
            else if (score >= 5) emotion = '😐 Neutre';
            else if (score >= 3) emotion = '😢 Négatif';
            else emotion = '😭 Très négatif';

            return [
              `${emotion}`,
              `"${mood?.userInput?.substring(0, 40)}${mood?.userInput?.length > 40 ? '...' : ''}"`
            ];
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 10,
        ticks: {
          stepSize: 2,
          color: 'rgba(255, 255, 255, 0.5)',
          font: {
            size: 12
          },
          callback: function(value) {
            if (value === 10) return '😊 Positif';
            if (value === 5) return '😐 Neutre';
            if (value === 0) return '😢 Négatif';
            return '';
          }
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.05)',
          drawBorder: false,
        }
      },
      x: {
        ticks: {
          color: 'rgba(255, 255, 255, 0.5)',
          font: {
            size: 11
          },
          maxRotation: 45,
          minRotation: 0
        },
        grid: {
          display: false
        }
      }
    }
  };

  if (!history || history.length === 0) {
    return null;
  }

  if (history.length < 2) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="backdrop-blur-xl bg-gradient-to-br from-black/60 to-black/40 border border-neon-purple/30 p-8 rounded-3xl text-center"
      >
        <FaChartLine className="text-5xl text-neon-purple mx-auto mb-4 opacity-50" />
        <p className="text-white/60">
          Continue à partager tes humeurs pour voir ton évolution dans le temps
        </p>
        <p className="text-white/40 text-sm mt-2">
          (Minimum 2 entrées nécessaires)
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="backdrop-blur-xl bg-gradient-to-br from-black/60 to-black/40 border border-neon-purple/30 p-8 rounded-3xl hover:border-neon-purple/60 transition-all duration-500"
    >
      {/* Header */}
      <div className="flex items-center justify-center gap-3 mb-6">
        <FaChartLine className="text-4xl text-neon-purple drop-shadow-[0_0_20px_rgba(157,78,221,0.8)] animate-pulse" />
        <h2 className="text-3xl font-bold bg-gradient-to-r from-neon-purple via-neon-pink to-neon-blue bg-clip-text text-transparent">
          Ton Évolution Émotionnelle
        </h2>
      </div>

      {/* Description */}
      <p className="text-white/60 text-center mb-6 text-sm">
        Visualise comment tes émotions évoluent dans le temps
      </p>

      {/* Graphique */}
      <div className="relative h-[400px] w-full">
        {chartData && (
          <Line data={chartData} options={options} />
        )}
      </div>

      {/* Légende personnalisée */}
      <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <span className="text-white/70">Joyeux</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="text-white/70">Calme</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <span className="text-white/70">Énergique</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-500"></div>
          <span className="text-white/70">Triste</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-gray-500"></div>
          <span className="text-white/70">Neutre</span>
        </div>
      </div>

      {/* Stats rapides */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="text-center p-4 bg-white/5 rounded-xl border border-white/10">
          <div className="text-2xl font-bold text-neon-purple">{history.length}</div>
          <div className="text-white/60 text-xs mt-1">Entrées totales</div>
        </div>
        <div className="text-center p-4 bg-white/5 rounded-xl border border-white/10">
          <div className="text-2xl font-bold text-yellow-500">
            {Math.round((history.filter(m => m.detectedEmotion === 'happy').length / history.length) * 100)}%
          </div>
          <div className="text-white/60 text-xs mt-1">Joyeux</div>
        </div>
        <div className="text-center p-4 bg-white/5 rounded-xl border border-white/10">
          <div className="text-2xl font-bold text-green-500">
            {Math.round((history.filter(m => m.detectedEmotion === 'calm').length / history.length) * 100)}%
          </div>
          <div className="text-white/60 text-xs mt-1">Calme</div>
        </div>
        <div className="text-center p-4 bg-white/5 rounded-xl border border-white/10">
          <div className="text-2xl font-bold text-red-500">
            {Math.round((history.filter(m => m.detectedEmotion === 'energetic').length / history.length) * 100)}%
          </div>
          <div className="text-white/60 text-xs mt-1">Énergique</div>
        </div>
      </div>
    </motion.div>
  );
};

export default EmotionTrendChart;
