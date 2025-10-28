package com.musicmood.service;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

/**
 * Tests unitaires pour EmotionAnalysisService
 */
class EmotionAnalysisServiceTest {

    // Créer une instance du service à tester
    private final EmotionAnalysisService service = new EmotionAnalysisService();

    @Test
    void testAnalyze_HappyEmotion() {
        // TODO: Tester qu'un texte joyeux retourne "happy"
        // Arrange (préparation)
        String texteJoyeux = "Je suis super heureux aujourd'hui !";

        // Act (action)
        String resultat = service.analyze(texteJoyeux);

        // Assert (vérification)
        assertEquals("happy", resultat);
    }

    @Test
    void testAnalyze_SadEmotion() {
        // TODO: Tester qu'un texte triste retourne "sad"
        // À vous de le faire ! Inspirez-vous du test ci-dessus
        String texteSad = "je suis triste!";

        String resultat = service.analyze(texteSad);
        assertEquals("sad", resultat);
        
    }

    @Test
    void testAnalyze_TexteVide() {
        // TODO: Tester qu'un texte vide retourne "neutral"
        // À vous !
        String texteVide ="";

        String resultat = service.analyze(texteVide);

        assertEquals("neutral",resultat);
    }

    @Test
    void testAnalyze_calm(){

        String texteCalm ="je suis calme";

        String resultat= service.analyze(texteCalm);

        assertEquals("calm",resultat);
    }
}
