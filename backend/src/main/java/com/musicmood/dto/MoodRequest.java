package com.musicmood.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * DTO (Data Transfer Object) pour recevoir une requête de création de mood.
 *
 * Exemple de JSON reçu du frontend :
 * {
 *   "text": "je me sens calme et détendu"
 * }
 */
@Data // Lombok : génère getters, setters, toString, equals, hashCode
@NoArgsConstructor // Constructeur sans paramètres (requis pour la désérialisation JSON)
@AllArgsConstructor // Constructeur avec tous les paramètres
public class MoodRequest {

    /**
     * Texte saisi par l'utilisateur décrivant son humeur.
     *
     * Validations :
     * - @NotBlank : le champ ne doit pas être null, vide ou contenir uniquement des espaces
     * - @Size : minimum 3 caractères, maximum 500 caractères
     */
    @NotBlank(message = "Le texte ne peut pas être vide")
    @Size(min = 3, max = 500, message = "Le texte doit contenir entre 3 et 500 caractères")
    private String text;
}
