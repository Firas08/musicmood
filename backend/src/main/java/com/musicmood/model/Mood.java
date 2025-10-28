package com.musicmood.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

/**
 * Entité JPA représentant la table "moods" dans PostgreSQL.
 * Stocke les humeurs analysées et les playlists recommandées.
 */
@Entity // Indique que cette classe est une entité JPA (= table en DB)
@Table(name = "moods") // Nom de la table dans PostgreSQL
@Data // Lombok : génère automatiquement getters, setters, toString, equals, hashCode
@NoArgsConstructor // Lombok : génère un constructeur sans paramètres (requis par JPA)
@AllArgsConstructor // Lombok : génère un constructeur avec tous les paramètres
@Builder // Lombok : permet de créer des objets avec le pattern Builder (ex: Mood.builder().userInput("text").build())
public class Mood {

    /**
     * Identifiant unique (clé primaire).
     * Généré automatiquement par PostgreSQL (auto-increment).
     */
    @Id // Indique que c'est la clé primaire
    @GeneratedValue(strategy = GenerationType.IDENTITY) // Auto-increment géré par PostgreSQL
    private Long id;

    /**
     * Texte saisi par l'utilisateur (ex: "je me sens calme").
     * Maximum 500 caractères, obligatoire.
     */
    @Column(name = "user_input", nullable = false, length = 500)
    private String userInput;

    /**
     * Émotion détectée par l'analyse (ex: "calm", "sad", "happy").
     * Maximum 50 caractères.
     */
    @Column(name = "detected_emotion", length = 50)
    private String detectedEmotion;

    /**
     * URL de la playlist Spotify recommandée.
     * Maximum 255 caractères.
     */
    @Column(name = "playlist_url", length = 255)
    private String playlistUrl;

    /**
     * Nom de la playlist Spotify (ex: "Peaceful Piano").
     * Maximum 255 caractères.
     */
    @Column(name = "playlist_name", length = 255)
    private String playlistName;

    /**
     * Date et heure de création de l'entrée.
     * Générée automatiquement par Hibernate lors de l'insertion.
     */
    @CreationTimestamp // Hibernate remplit automatiquement ce champ avec la date actuelle lors de l'insertion
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;
}
