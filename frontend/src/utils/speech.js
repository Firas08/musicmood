/**
 * Utilitaire pour la reconnaissance vocale avec Web Speech API
 */

/**
 * Vérifie si le navigateur supporte la reconnaissance vocale
 */
export const isSpeechRecognitionSupported = () => {
  return 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;
};

/**
 * Crée une instance de reconnaissance vocale
 */
export const createSpeechRecognition = (onResult, onError, onEnd) => {
  if (!isSpeechRecognitionSupported()) {
    console.error('La reconnaissance vocale n\'est pas supportée par ce navigateur');
    return null;
  }

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new SpeechRecognition();

  // Configuration
  recognition.lang = 'fr-FR';
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  // Événements
  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    if (onResult) onResult(transcript);
  };

  recognition.onerror = (event) => {
    console.error('Erreur de reconnaissance vocale:', event.error);
    if (onError) onError(event.error);
  };

  recognition.onend = () => {
    if (onEnd) onEnd();
  };

  return recognition;
};

/**
 * Démarre l'enregistrement vocal
 */
export const startRecording = (recognition) => {
  if (recognition) {
    try {
      recognition.start();
      return true;
    } catch (error) {
      console.error('Erreur lors du démarrage de l\'enregistrement:', error);
      return false;
    }
  }
  return false;
};

/**
 * Arrête l'enregistrement vocal
 */
export const stopRecording = (recognition) => {
  if (recognition) {
    try {
      recognition.stop();
      return true;
    } catch (error) {
      console.error('Erreur lors de l\'arrêt de l\'enregistrement:', error);
      return false;
    }
  }
  return false;
};
