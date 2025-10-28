import React, { useState } from 'react';
import { FaShareAlt, FaTwitter, FaFacebook, FaWhatsapp, FaTimes } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

/**
 * Composant ShareButton - Partage sur les réseaux sociaux
 */
const ShareButton = ({ emotion, playlistUrl, playlistName }) => {
  const [showMenu, setShowMenu] = useState(false);

  const emotionTranslations = {
    happy: 'joyeux',
    sad: 'triste',
    calm: 'calme',
    energetic: 'énergique',
    romantic: 'romantique',
    melancholic: 'mélancolique',
    excited: 'excité',
    relaxed: 'détendu',
    nostalgic: 'nostalgique',
    angry: 'en colère',
  };

  const emotionFr = emotionTranslations[emotion?.toLowerCase()] || emotion;
  const shareText = `🎵 Je ressens ${emotionFr} ! Écoute ma playlist "${playlistName}" : ${playlistUrl} #MusicMood`;
  const encodedText = encodeURIComponent(shareText);
  const encodedUrl = encodeURIComponent(playlistUrl);

  const shareLinks = [
    {
      name: 'Twitter',
      icon: FaTwitter,
      url: `https://twitter.com/intent/tweet?text=${encodedText}`,
      color: 'bg-blue-500 hover:bg-blue-600',
    },
    {
      name: 'Facebook',
      icon: FaFacebook,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedText}`,
      color: 'bg-blue-700 hover:bg-blue-800',
    },
    {
      name: 'WhatsApp',
      icon: FaWhatsapp,
      url: `https://wa.me/?text=${encodedText}`,
      color: 'bg-green-500 hover:bg-green-600',
    },
  ];

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareText);
    toast.success('Lien copié dans le presse-papier !', {
      icon: '📋',
      style: {
        background: '#1a1a1a',
        color: '#fff',
        border: '1px solid #9D4EDD',
      },
    });
    setShowMenu(false);
  };

  return (
    <div className="relative">
      {/* Bouton principal */}
      <button
        onClick={() => setShowMenu(!showMenu)}
        className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-neon-blue to-neon-purple hover:from-neon-purple hover:to-neon-pink text-white font-semibold rounded-full shadow-neon-purple hover:shadow-neon-strong transition-all duration-300 hover:scale-105"
      >
        {showMenu ? <FaTimes /> : <FaShareAlt />}
        <span>Partager</span>
      </button>

      {/* Menu de partage */}
      <AnimatePresence>
        {showMenu && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full mt-2 right-0 backdrop-blur-xl bg-black/80 border border-neon-purple/40 rounded-2xl shadow-neon-purple p-4 z-50 min-w-[250px]"
          >
            <div className="space-y-2">
              {shareLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-3 px-4 py-3 ${link.color} text-white rounded-xl transition-all duration-300 hover:scale-105 shadow-lg`}
                  onClick={() => setShowMenu(false)}
                >
                  <link.icon className="text-xl" />
                  <span className="font-medium">{link.name}</span>
                </a>
              ))}

              {/* Copier le lien */}
              <button
                onClick={handleCopyLink}
                className="w-full flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-neon-purple to-neon-pink text-white rounded-xl transition-all duration-300 hover:scale-105 shadow-lg"
              >
                <FaShareAlt className="text-xl" />
                <span className="font-medium">Copier le lien</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ShareButton;
