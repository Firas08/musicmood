package com.musicmood.repository;

import com.musicmood.model.Mood;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository pour l'entité Mood.
 *
 * Interface qui étend JpaRepository pour bénéficier automatiquement des opérations CRUD :
 * - save(Mood mood) : sauvegarde un mood (INSERT ou UPDATE)
 * - findById(Long id) : récupère un mood par son ID
 * - findAll() : récupère tous les moods
 * - deleteById(Long id) : supprime un mood par son ID
 * - count() : compte le nombre de moods
 * - existsById(Long id) : vérifie si un mood existe
 *
 * Aucune implémentation nécessaire, Spring Data JPA génère tout automatiquement !
 */
@Repository // Indique à Spring que c'est un composant Repository (accès aux données)
public interface MoodRepository extends JpaRepository<Mood, Long> {
    // Pas besoin d'écrire de code ici !
    // JpaRepository fournit déjà toutes les méthodes CRUD de base.

    // Si besoin, on peut ajouter des méthodes personnalisées, par exemple :
    // List<Mood> findByDetectedEmotion(String emotion); // Spring générera automatiquement la requête SQL !
    // List<Mood> findByCreatedAtAfter(LocalDateTime date); // Trouve les moods créés après une date
}
