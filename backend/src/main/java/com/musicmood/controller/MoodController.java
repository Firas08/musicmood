package com.musicmood.controller;

import com.musicmood.dto.MoodRequest;
import com.musicmood.dto.MoodResponse;
import com.musicmood.model.Mood;
import com.musicmood.service.MoodService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Contrôleur REST pour la gestion des moods.
 * Expose les endpoints de l'API MusicMood.
 */
@RestController // Indique que c'est un contrôleur REST (retourne du JSON automatiquement)
@RequestMapping("/api/mood") // Préfixe de tous les endpoints : /api/mood
@RequiredArgsConstructor // Lombok : génère le constructeur pour l'injection de dépendances
public class MoodController {

    // Injection du service
    private final MoodService moodService;

    /**
     * POST /api/mood
     * Crée un nouveau mood basé sur le texte de l'utilisateur.
     *
     * Exemple de requête :
     * POST /api/mood
     * Body: { "text": "je me sens calme" }
     *
     * Exemple de réponse :
     * Status: 201 Created
     * Body: {
     *   "id": 1,
     *   "userInput": "je me sens calme",
     *   "emotion": "calm",
     *   "playlistUrl": "https://...",
     *   "playlistName": "Peaceful Piano",
     *   "createdAt": "2025-10-17T14:30:00"
     * }
     *
     * @param request Le DTO contenant le texte (validé automatiquement avec @Valid)
     * @return ResponseEntity avec le MoodResponse et status 201 Created
     */
    @PostMapping
    public ResponseEntity<MoodResponse> createMood(@Valid @RequestBody MoodRequest request) {
        // Appeler le service pour créer le mood
        Mood createdMood = moodService.createMood(request.getText());

        // Convertir l'entité Mood en DTO MoodResponse
        MoodResponse response = MoodResponse.fromEntity(createdMood);

        // Retourner une réponse HTTP 201 Created avec le mood créé
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    /**
     * GET /api/mood/history
     * Récupère tous les moods de l'historique.
     *
     * Exemple de réponse :
     * Status: 200 OK
     * Body: [
     *   { "id": 1, "emotion": "calm", ... },
     *   { "id": 2, "emotion": "happy", ... }
     * ]
     *
     * @return ResponseEntity avec la liste des MoodResponse et status 200 OK
     */
    @GetMapping("/history")
    public ResponseEntity<List<MoodResponse>> getAllMoods() {
        // Récupérer tous les moods depuis le service
        List<Mood> moods = moodService.getAllMoods();

        // Convertir chaque entité Mood en DTO MoodResponse
        List<MoodResponse> responses = moods.stream()
                .map(MoodResponse::fromEntity)
                .collect(Collectors.toList());

        // Retourner une réponse HTTP 200 OK avec la liste
        return ResponseEntity.ok(responses);
    }

    /**
     * GET /api/mood/{id}
     * Récupère un mood spécifique par son ID.
     *
     * Exemple de réponse (mood trouvé) :
     * Status: 200 OK
     * Body: { "id": 1, "emotion": "calm", ... }
     *
     * Exemple de réponse (mood non trouvé) :
     * Status: 404 Not Found
     *
     * @param id L'identifiant du mood
     * @return ResponseEntity avec le MoodResponse (200 OK) ou 404 Not Found
     */
    @GetMapping("/{id}")
    public ResponseEntity<MoodResponse> getMoodById(@PathVariable Long id) {
        // Récupérer le mood depuis le service (retourne un Optional)
        return moodService.getMoodById(id)
                .map(mood -> ResponseEntity.ok(MoodResponse.fromEntity(mood))) // Si trouvé : 200 OK
                .orElse(ResponseEntity.notFound().build()); // Si non trouvé : 404 Not Found
    }

    /**
     * DELETE /api/mood/{id}
     * Supprime un mood par son ID.
     *
     * Exemple de réponse (suppression réussie) :
     * Status: 204 No Content
     *
     * Exemple de réponse (mood non trouvé) :
     * Status: 404 Not Found
     * Body: { "error": "Mood avec l'ID 999 introuvable" }
     *
     * @param id L'identifiant du mood à supprimer
     * @return ResponseEntity avec status 204 No Content ou 404 Not Found
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteMood(@PathVariable Long id) {
        try {
            // Appeler le service pour supprimer le mood
            moodService.deleteMood(id);

            // Retourner une réponse HTTP 204 No Content (succès sans corps)
            return ResponseEntity.noContent().build();

        } catch (RuntimeException e) {
            // Si le mood n'existe pas, retourner 404 Not Found
            return ResponseEntity.notFound().build();
        }
    }
}
