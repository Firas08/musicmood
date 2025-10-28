package com.musicmood.config;

import org.apache.hc.core5.http.ParseException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import se.michaelthelin.spotify.SpotifyApi;
import se.michaelthelin.spotify.exceptions.SpotifyWebApiException;
import se.michaelthelin.spotify.model_objects.credentials.ClientCredentials;
import se.michaelthelin.spotify.requests.authorization.client_credentials.ClientCredentialsRequest;

import java.io.IOException;

/**
 * Configuration Spring pour l'API Spotify.
 *
 * Cette classe gère l'authentification avec Spotify via le flux "Client Credentials".
 * Ce flux est idéal pour les applications serveur qui n'ont pas besoin d'accéder
 * aux données personnelles d'un utilisateur Spotify.
 */
@Configuration
public class SpotifyConfig {

    @Value("${spotify.client.id}")
    private String clientId;

    @Value("${spotify.client.secret}")
    private String clientSecret;

    /**
     * Crée et configure une instance de SpotifyApi avec authentification.
     *
     * @return SpotifyApi configurée et authentifiée
     * @throws IOException si erreur réseau
     * @throws ParseException si erreur de parsing de la réponse
     * @throws SpotifyWebApiException si erreur API Spotify
     */
    @Bean
    public SpotifyApi spotifyApi() throws IOException, ParseException, SpotifyWebApiException {
        // Construction de l'objet SpotifyApi avec les credentials
        SpotifyApi spotifyApi = new SpotifyApi.Builder()
                .setClientId(clientId)
                .setClientSecret(clientSecret)
                .build();

        // Requête pour obtenir un token d'accès (Client Credentials Flow)
        ClientCredentialsRequest clientCredentialsRequest = spotifyApi.clientCredentials().build();

        // Exécution de la requête
        ClientCredentials clientCredentials = clientCredentialsRequest.execute();

        // Configuration du token d'accès (valide pendant 1 heure)
        spotifyApi.setAccessToken(clientCredentials.getAccessToken());

        System.out.println("✅ Spotify API authentifiée avec succès !");
        System.out.println("Token expire dans : " + clientCredentials.getExpiresIn() + " secondes");

        return spotifyApi;
    }
}
