package com.musicmood.service;

import org.apache.hc.core5.http.ParseException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import se.michaelthelin.spotify.SpotifyApi;
import se.michaelthelin.spotify.exceptions.SpotifyWebApiException;
import se.michaelthelin.spotify.model_objects.specification.Paging;
import se.michaelthelin.spotify.model_objects.specification.PlaylistSimplified;
import se.michaelthelin.spotify.requests.data.search.simplified.SearchPlaylistsRequest;

import java.io.IOException;
import java.util.HashMap;
import java.util.Map;
import java.util.Random;

/**
 * Service de recommandation de playlists Spotify.
 *
 * Intégration complète avec l'API Spotify pour rechercher et recommander
 * des playlists en fonction de l'émotion détectée.
 */
@Service
public class SpotifyService {

    @Autowired
    private SpotifyApi spotifyApi;

    // Générateur de nombres aléatoires pour sélectionner des playlists variées
    private final Random random = new Random();

    /**
     * Classe interne pour représenter une playlist.
     * Contient l'URL et le nom de la playlist.
     */
    public static class PlaylistInfo {
        private final String url;
        private final String name;

        public PlaylistInfo(String url, String name) {
            this.url = url;
            this.name = name;
        }

        public String getUrl() {
            return url;
        }

        public String getName() {
            return name;
        }
    }

    // Mapping des émotions vers des requêtes de recherche Spotify
    private static final Map<String, String> EMOTION_SEARCH_QUERIES = new HashMap<>();

    static {
        EMOTION_SEARCH_QUERIES.put("calm", "calm peaceful relaxing chill");
        EMOTION_SEARCH_QUERIES.put("sad", "sad melancholic emotional");
        EMOTION_SEARCH_QUERIES.put("energetic", "workout energetic motivation pump");
        EMOTION_SEARCH_QUERIES.put("happy", "happy joyful feel good upbeat");
        EMOTION_SEARCH_QUERIES.put("neutral", "chill vibes mood");
    }

    // Playlists de fallback si l'API échoue (les playlists officielles Spotify)
    private static final Map<String, PlaylistInfo> FALLBACK_PLAYLISTS = new HashMap<>();

    static {
        FALLBACK_PLAYLISTS.put("calm", new PlaylistInfo(
                "https://open.spotify.com/playlist/37i9dQZF1DX4sWSpwq3LiO",
                "Peaceful Piano"
        ));

        FALLBACK_PLAYLISTS.put("sad", new PlaylistInfo(
                "https://open.spotify.com/playlist/37i9dQZF1DX7qK8ma5wgG1",
                "Sad Songs"
        ));

        FALLBACK_PLAYLISTS.put("energetic", new PlaylistInfo(
                "https://open.spotify.com/playlist/37i9dQZF1DX76Wlfdnj7AP",
                "Workout Mix"
        ));

        FALLBACK_PLAYLISTS.put("happy", new PlaylistInfo(
                "https://open.spotify.com/playlist/37i9dQZF1DXdPec7aLTmlC",
                "Happy Hits"
        ));

        FALLBACK_PLAYLISTS.put("neutral", new PlaylistInfo(
                "https://open.spotify.com/playlist/37i9dQZF1DX4WYpdgoIcn6",
                "Chill Vibes"
        ));
    }

    /**
     * Récupère une playlist Spotify basée sur l'émotion.
     *
     * Utilise l'API Spotify pour rechercher dynamiquement des playlists
     * correspondant à l'émotion. Si la recherche échoue, utilise une playlist de fallback.
     *
     * @param emotion L'émotion détectée (calm, sad, happy, energetic, neutral)
     * @return Les informations de la playlist (URL + nom)
     */
    public PlaylistInfo getPlaylist(String emotion) {
        try {
            // Récupère la requête de recherche pour cette émotion
            String searchQuery = EMOTION_SEARCH_QUERIES.getOrDefault(emotion, "chill vibes");

            // Recherche des playlists sur Spotify
            SearchPlaylistsRequest searchRequest = spotifyApi
                    .searchPlaylists(searchQuery)
                    .limit(10) // Récupère les 10 premiers résultats
                    .build();

            Paging<PlaylistSimplified> playlistPaging = searchRequest.execute();
            PlaylistSimplified[] playlists = playlistPaging.getItems();

            // Si des playlists sont trouvées, sélectionne une au hasard parmi les résultats
            if (playlists != null && playlists.length > 0) {
                // Sélection aléatoire d'une playlist parmi les résultats (en évitant les null)
                PlaylistSimplified playlist = null;
                int randomIndex = 0;
                int attempts = 0;

                // Essaie de trouver une playlist non-null (max 10 tentatives)
                while (playlist == null && attempts < 10) {
                    randomIndex = random.nextInt(playlists.length);
                    playlist = playlists[randomIndex];
                    attempts++;
                }

                // Si on a trouvé une playlist valide
                if (playlist != null) {
                    String playlistUrl = playlist.getExternalUrls().get("spotify");
                    String playlistName = playlist.getName();

                    System.out.println("✅ Playlist trouvée via API Spotify (sélection " + (randomIndex + 1) + "/" + playlists.length + ") : " + playlistName);
                    return new PlaylistInfo(playlistUrl, playlistName);
                }
            }

            // Si aucune playlist trouvée, utilise le fallback
            System.out.println("⚠️ Aucune playlist trouvée via API, utilisation du fallback");
            return getFallbackPlaylist(emotion);

        } catch (IOException | SpotifyWebApiException | ParseException e) {
            // En cas d'erreur API, log et utilise le fallback
            System.err.println("❌ Erreur lors de la recherche Spotify : " + e.getMessage());
            return getFallbackPlaylist(emotion);
        }
    }

    /**
     * Retourne une playlist de fallback si l'API échoue.
     *
     * @param emotion L'émotion détectée
     * @return Playlist de fallback correspondante
     */
    private PlaylistInfo getFallbackPlaylist(String emotion) {
        PlaylistInfo fallback = FALLBACK_PLAYLISTS.get(emotion);
        if (fallback == null) {
            fallback = FALLBACK_PLAYLISTS.get("neutral");
        }
        System.out.println("🔄 Utilisation de la playlist de fallback : " + fallback.getName());
        return fallback;
    }
}
