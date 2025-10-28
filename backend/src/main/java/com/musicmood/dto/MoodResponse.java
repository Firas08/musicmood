package com.musicmood.dto;

import com.musicmood.model.Mood;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * DTO (Data Transfer Object) pour retourner une réponse après création/récupération d'un mood.
 *
 * Exemple de JSON retourné au frontend :
 * {
 *   "id": 1,
 *   "userInput": "je me sens calme",
 *   "emotion": "calm",
 *   "playlistUrl": "https://open.spotify.com/playlist/calm",
 *   "playlistName": "Peaceful Piano",
 *   "createdAt": "2025-10-17T14:30:00"
 * }
 */
@Data // Lombok : génère getters, setters, toString, equals, hashCode
@NoArgsConstructor // Constructeur sans paramètres
@AllArgsConstructor // Constructeur avec tous les paramètres
@Builder // Pattern Builder pour créer facilement des instances
public class MoodResponse {

    /**
     * Identifiant unique du mood.
     */
    private Long id;

    /**
     * Texte saisi par l'utilisateur.
     */
    private String userInput;

    /**
     * Émotion détectée (calm, sad, happy, energetic, neutral).
     */
    private String emotion;

    /**
     * URL de la playlist Spotify recommandée.
     */
    private String playlistUrl;

    /**
     * Nom de la playlist Spotify.
     */
    private String playlistName;

    /**
     * Date et heure de création du mood.
     */
    private LocalDateTime createdAt;

    /**
     * Méthode utilitaire pour convertir une entité Mood en MoodResponse.
     *
     * @param mood L'entité Mood à convertir
     * @return Un objet MoodResponse correspondant
     */
    public static MoodResponse fromEntity(Mood mood) {
        return MoodResponse.builder()
                .id(mood.getId())
                .userInput(mood.getUserInput())
                .emotion(mood.getDetectedEmotion())
                .playlistUrl(mood.getPlaylistUrl())
                .playlistName(mood.getPlaylistName())
                .createdAt(mood.getCreatedAt())
                .build();
    }
}
