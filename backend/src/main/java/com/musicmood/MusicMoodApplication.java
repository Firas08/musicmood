package com.musicmood;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Classe principale de l'application MusicMood Backend.
 *
 * @SpringBootApplication combine 3 annotations :
 * - @Configuration : déclare cette classe comme source de configuration Spring
 * - @EnableAutoConfiguration : active la configuration automatique de Spring Boot
 * - @ComponentScan : scanne le package com.musicmood et ses sous-packages pour trouver les composants
 */
@SpringBootApplication
public class MusicMoodApplication {

    /**
     * Point d'entrée de l'application.
     * Lance le serveur Spring Boot sur le port 8080 (défini dans application.properties).
     *
     * @param args Arguments de ligne de commande (non utilisés ici)
     */
    public static void main(String[] args) {
        SpringApplication.run(MusicMoodApplication.class, args);
        System.out.println("🎵 MusicMood Backend démarré avec succès sur http://localhost:8080");
    }
}
