package com.musicmood.service;

import com.musicmood.model.Mood;
import com.musicmood.repository.MoodRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

/**
 * Service principal pour la gestion des moods.
 * Orchestre l'analyse d'émotion, la recommandation de playlist et la persistance en base de données.
 */
@Service // Indique à Spring que c'est un composant Service
@RequiredArgsConstructor // Lombok : génère automatiquement un constructeur avec les champs final (injection de dépendances)
public class MoodService {

    // Dépendances injectées automatiquement par Spring via le constructeur
    private final MoodRepository moodRepository;
    private final EmotionAnalysisService emotionAnalysisService;
    private final SpotifyService spotifyService;

    /**
     * Crée un nouveau mood basé sur le texte de l'utilisateur.
     *
     * Processus :
     * 1. Analyse l'émotion du texte
     * 2. Récupère la playlist correspondante
     * 3. Crée un objet Mood avec toutes les infos
     * 4. Sauvegarde en base de données
     * 5. Retourne le Mood créé
     *
     * @param text Le texte saisi par l'utilisateur
     * @return Le Mood créé et sauvegardé en DB
     */
    @Transactional // Gère automatiquement la transaction de base de données
    public Mood createMood(String text) {
        // Étape 1 : Analyser l'émotion
        String detectedEmotion = emotionAnalysisService.analyze(text);

        // Étape 2 : Récupérer la playlist correspondante
        SpotifyService.PlaylistInfo playlistInfo = spotifyService.getPlaylist(detectedEmotion);

        // Étape 3 : Créer l'objet Mood avec le pattern Builder
        Mood mood = Mood.builder()
                .userInput(text)
                .detectedEmotion(detectedEmotion)
                .playlistUrl(playlistInfo.getUrl())
                .playlistName(playlistInfo.getName())
                .build();
        // Note : l'ID et createdAt seront générés automatiquement par Hibernate

        // Étape 4 : Sauvegarder en base de données
        Mood savedMood = moodRepository.save(mood);

        // Étape 5 : Retourner le Mood sauvegardé (avec l'ID et createdAt générés)
        return savedMood;
    }

    /**
     * Récupère tous les moods de l'historique.
     *
     * @return La liste de tous les moods, triés par date de création (du plus récent au plus ancien)
     */
    @Transactional(readOnly = true) // Transaction en lecture seule (optimisation)
    public List<Mood> getAllMoods() {
        return moodRepository.findAll();
    }

    /**
     * Récupère un mood spécifique par son ID.
     *
     * @param id L'identifiant du mood
     * @return Un Optional contenant le Mood si trouvé, vide sinon
     */
    @Transactional(readOnly = true)
    public Optional<Mood> getMoodById(Long id) {
        return moodRepository.findById(id);
    }

    /**
     * Supprime un mood par son ID.
     *
     * @param id L'identifiant du mood à supprimer
     * @throws RuntimeException si le mood n'existe pas
     */
    @Transactional
    public void deleteMood(Long id) {
        // Vérifier si le mood existe avant de le supprimer
        if (!moodRepository.existsById(id)) {
            throw new RuntimeException("Mood avec l'ID " + id + " introuvable");
        }

        moodRepository.deleteById(id);
    }
}
