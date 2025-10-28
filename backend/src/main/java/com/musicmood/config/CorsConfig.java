package com.musicmood.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.filter.CorsFilter;

import java.util.Arrays;

/**
 * Configuration CORS (Cross-Origin Resource Sharing).
 *
 * Permet au frontend React (http://localhost:5173) de communiquer avec le backend Spring Boot (http://localhost:8080).
 *
 * ATTENTION : Cette configuration est permissive et adaptée au DÉVELOPPEMENT.
 * En PRODUCTION, il faut restreindre les origines autorisées à votre domaine réel.
 */
@Configuration // Indique à Spring que c'est une classe de configuration
public class CorsConfig {

    /**
     * Crée un filtre CORS qui sera appliqué à toutes les requêtes HTTP.
     *
     * @return Le filtre CORS configuré
     */
    @Bean // Indique que cette méthode produit un bean Spring (géré par le conteneur Spring)
    public CorsFilter corsFilter() {
        // Configuration CORS
        CorsConfiguration config = new CorsConfiguration();

        // Permet d'envoyer les credentials (cookies, authorization headers...)
        config.setAllowCredentials(true);

        // Origines autorisées (frontend React)
        // En production, remplacer par votre domaine réel (ex: https://musicmood.com)
        config.setAllowedOrigins(Arrays.asList("http://localhost:5173", "http://localhost:5174"));

        // Méthodes HTTP autorisées
        config.setAllowedMethods(Arrays.asList(
                "GET",    // Lecture
                "POST",   // Création
                "PUT",    // Modification complète
                "PATCH",  // Modification partielle
                "DELETE", // Suppression
                "OPTIONS" // Requête préliminaire (preflight) du navigateur
        ));

        // Headers autorisés dans les requêtes
        config.setAllowedHeaders(Arrays.asList(
                "Origin",           // Origine de la requête
                "Content-Type",     // Type de contenu (application/json)
                "Accept",           // Types de réponse acceptés
                "Authorization",    // Token d'authentification (pour plus tard)
                "X-Requested-With"  // Header standard AJAX
        ));

        // Headers exposés dans les réponses (accessibles par le frontend)
        config.setExposedHeaders(Arrays.asList(
                "Content-Length",
                "Authorization"
        ));

        // Durée de cache de la configuration CORS (en secondes)
        // Le navigateur ne redemandera pas la config pendant 3600 secondes (1 heure)
        config.setMaxAge(3600L);

        // Appliquer cette configuration à tous les endpoints
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config); // /** = tous les chemins

        // Retourner le filtre CORS
        return new CorsFilter(source);
    }
}
