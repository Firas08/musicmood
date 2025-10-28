import axios from 'axios';

// Configuration de base pour Axios
const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // Timeout de 10 secondes
});

// Intercepteur pour gérer les erreurs globalement
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('Erreur API:', error);
    return Promise.reject(error);
  }
);

/**
 * Envoie une humeur au backend et récupère la playlist recommandée
 * @param {string} moodText - Le texte décrivant l'humeur de l'utilisateur
 * @returns {Promise} - Retourne les données de la playlist recommandée
 */
export const submitMood = async (moodText) => {
  try {
    const response = await api.post('/mood', { text: moodText });
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
      'Impossible de soumettre votre humeur. Vérifiez que le backend est démarré.'
    );
  }
};

/**
 * Récupère l'historique des humeurs de l'utilisateur
 * @returns {Promise} - Retourne la liste des humeurs précédentes
 */
export const getMoodHistory = async () => {
  try {
    const response = await api.get('/mood/history');
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
      'Impossible de récupérer l\'historique. Vérifiez que le backend est démarré.'
    );
  }
};

/**
 * Supprime une entrée d'humeur de l'historique
 * @param {number} id - L'ID de l'humeur à supprimer
 * @returns {Promise} - Retourne une confirmation de suppression
 */
export const deleteMood = async (id) => {
  try {
    await api.delete(`/mood/${id}`);
    return { success: true };
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
      'Impossible de supprimer cette entrée.'
    );
  }
};

export default api;
