package com.musicmood.service;

import org.springframework.stereotype.Service;

import java.util.*;
import java.util.regex.Pattern;

/**
 * Service d'analyse d'émotion avancé basé sur le NLP (Natural Language Processing).
 *
 * Fonctionnalités :
 * - Analyse par score (compte tous les mots-clés)
 * - Détection des négations ("pas heureux" = triste)
 * - Détection d'intensité ("très", "super", "trop")
 * - Analyse contextuelle
 * - Large vocabulaire de mots-clés
 */
@Service
public class EmotionAnalysisService {

    // Mots-clés avec poids pour chaque émotion
    private static final Map<String, Integer> HAPPY_KEYWORDS = new HashMap<>();
    private static final Map<String, Integer> SAD_KEYWORDS = new HashMap<>();
    private static final Map<String, Integer> CALM_KEYWORDS = new HashMap<>();
    private static final Map<String, Integer> ENERGETIC_KEYWORDS = new HashMap<>();

    // Mots de négation
    private static final List<String> NEGATION_WORDS = Arrays.asList(
            "pas", "ne", "non", "jamais", "aucun", "rien", "personne", "sans"
    );

    // Mots d'intensification
    private static final List<String> INTENSIFIERS = Arrays.asList(
            "très", "super", "trop", "extrêmement", "vraiment", "complètement",
            "totalement", "absolument", "incroyablement", "terriblement"
    );

    static {
        // HAPPY - poids plus élevé pour mots plus forts
        HAPPY_KEYWORDS.put("heureux", 10);
        HAPPY_KEYWORDS.put("joyeux", 10);
        HAPPY_KEYWORDS.put("content", 8);
        HAPPY_KEYWORDS.put("ravi", 9);
        HAPPY_KEYWORDS.put("enjoué", 8);
        HAPPY_KEYWORDS.put("gai", 8);
        HAPPY_KEYWORDS.put("radieux", 9);
        HAPPY_KEYWORDS.put("épanoui", 9);
        HAPPY_KEYWORDS.put("optimiste", 8);
        HAPPY_KEYWORDS.put("souriant", 7);
        HAPPY_KEYWORDS.put("bien", 5);
        HAPPY_KEYWORDS.put("super", 7);
        HAPPY_KEYWORDS.put("génial", 9);
        HAPPY_KEYWORDS.put("formidable", 8);
        HAPPY_KEYWORDS.put("excellent", 9);
        HAPPY_KEYWORDS.put("merveilleux", 9);
        HAPPY_KEYWORDS.put("fantastique", 9);
        HAPPY_KEYWORDS.put("cool", 6);
        HAPPY_KEYWORDS.put("top", 7);
        HAPPY_KEYWORDS.put("parfait", 9);
        HAPPY_KEYWORDS.put("satisfait", 7);
        HAPPY_KEYWORDS.put("chanceux", 7);
        HAPPY_KEYWORDS.put("béni", 8);
        HAPPY_KEYWORDS.put("reconnaissant", 8);

        // SAD - tristesse
        SAD_KEYWORDS.put("triste", 10);
        SAD_KEYWORDS.put("déprimé", 10);
        SAD_KEYWORDS.put("mélancolique", 9);
        SAD_KEYWORDS.put("malheureux", 10);
        SAD_KEYWORDS.put("sombre", 8);
        SAD_KEYWORDS.put("désespéré", 10);
        SAD_KEYWORDS.put("abattu", 9);
        SAD_KEYWORDS.put("désolé", 7);
        SAD_KEYWORDS.put("découragé", 8);
        SAD_KEYWORDS.put("nostalgique", 7);
        SAD_KEYWORDS.put("seul", 8);
        SAD_KEYWORDS.put("vide", 8);
        SAD_KEYWORDS.put("perdu", 8);
        SAD_KEYWORDS.put("blessé", 8);
        SAD_KEYWORDS.put("déçu", 7);
        SAD_KEYWORDS.put("mal", 7);
        SAD_KEYWORDS.put("nul", 7);
        SAD_KEYWORDS.put("horrible", 8);
        SAD_KEYWORDS.put("terrible", 8);
        SAD_KEYWORDS.put("mauvais", 6);
        SAD_KEYWORDS.put("triste", 10);
        SAD_KEYWORDS.put("pleure", 9);
        SAD_KEYWORDS.put("larmes", 8);
        SAD_KEYWORDS.put("chagrin", 9);

        // CALM - calme, paix
        CALM_KEYWORDS.put("calme", 10);
        CALM_KEYWORDS.put("tranquille", 9);
        CALM_KEYWORDS.put("paisible", 9);
        CALM_KEYWORDS.put("détendu", 9);
        CALM_KEYWORDS.put("serein", 10);
        CALM_KEYWORDS.put("apaisé", 9);
        CALM_KEYWORDS.put("relaxé", 9);
        CALM_KEYWORDS.put("zen", 9);
        CALM_KEYWORDS.put("posé", 7);
        CALM_KEYWORDS.put("reposé", 8);
        CALM_KEYWORDS.put("relaxation", 8);
        CALM_KEYWORDS.put("méditation", 8);
        CALM_KEYWORDS.put("doux", 6);
        CALM_KEYWORDS.put("léger", 6);
        CALM_KEYWORDS.put("soft", 6);
        CALM_KEYWORDS.put("chill", 8);
        CALM_KEYWORDS.put("cool", 6);
        CALM_KEYWORDS.put("peinard", 7);
        CALM_KEYWORDS.put("tranquillement", 8);

        // ENERGETIC - énergie, motivation
        ENERGETIC_KEYWORDS.put("énergique", 10);
        ENERGETIC_KEYWORDS.put("motivé", 10);
        ENERGETIC_KEYWORDS.put("dynamique", 9);
        ENERGETIC_KEYWORDS.put("actif", 8);
        ENERGETIC_KEYWORDS.put("excité", 9);
        ENERGETIC_KEYWORDS.put("enthousiaste", 10);
        ENERGETIC_KEYWORDS.put("vigoureux", 8);
        ENERGETIC_KEYWORDS.put("sportif", 8);
        ENERGETIC_KEYWORDS.put("sport", 7);
        ENERGETIC_KEYWORDS.put("workout", 8);
        ENERGETIC_KEYWORDS.put("cardio", 7);
        ENERGETIC_KEYWORDS.put("courir", 7);
        ENERGETIC_KEYWORDS.put("bouger", 7);
        ENERGETIC_KEYWORDS.put("action", 7);
        ENERGETIC_KEYWORDS.put("force", 7);
        ENERGETIC_KEYWORDS.put("puissant", 8);
        ENERGETIC_KEYWORDS.put("power", 8);
        ENERGETIC_KEYWORDS.put("go", 7);
        ENERGETIC_KEYWORDS.put("feu", 8);
        ENERGETIC_KEYWORDS.put("boost", 8);
        ENERGETIC_KEYWORDS.put("pump", 8);
        ENERGETIC_KEYWORDS.put("hyper", 8);
        ENERGETIC_KEYWORDS.put("speed", 7);
        ENERGETIC_KEYWORDS.put("rapide", 6);
    }

    /**
     * Analyse le texte et détermine l'émotion dominante avec un système de scoring.
     *
     * @param text Le texte à analyser
     * @return L'émotion détectée (happy, sad, calm, energetic, neutral)
     */
    public String analyze(String text) {
        if (text == null || text.trim().isEmpty()) {
            return "neutral";
        }

        // Normalisation du texte
        String normalizedText = normalizeText(text);

        // Calcul des scores pour chaque émotion
        Map<String, Integer> emotionScores = new HashMap<>();
        emotionScores.put("happy", calculateScore(normalizedText, HAPPY_KEYWORDS));
        emotionScores.put("sad", calculateScore(normalizedText, SAD_KEYWORDS));
        emotionScores.put("calm", calculateScore(normalizedText, CALM_KEYWORDS));
        emotionScores.put("energetic", calculateScore(normalizedText, ENERGETIC_KEYWORDS));

        // Analyse des négations (inverse les émotions positives/négatives)
        if (hasNegation(normalizedText)) {
            // Si négation détectée, inverse happy <-> sad
            int happyScore = emotionScores.get("happy");
            int sadScore = emotionScores.get("sad");
            emotionScores.put("happy", sadScore / 2); // Réduit le score inversé
            emotionScores.put("sad", happyScore / 2);
        }

        // Trouve l'émotion avec le score le plus élevé
        String dominantEmotion = "neutral";
        int maxScore = 0;

        for (Map.Entry<String, Integer> entry : emotionScores.entrySet()) {
            if (entry.getValue() > maxScore) {
                maxScore = entry.getValue();
                dominantEmotion = entry.getKey();
            }
        }

        // Si le score est trop faible, retourne neutral
        if (maxScore < 5) {
            return "neutral";
        }

        System.out.println("🔍 Analyse d'émotion : " + dominantEmotion + " (score: " + maxScore + ")");
        return dominantEmotion;
    }

    /**
     * Normalise le texte pour l'analyse.
     */
    private String normalizeText(String text) {
        return text.toLowerCase()
                .replaceAll("[éèê]", "e")
                .replaceAll("[àâ]", "a")
                .replaceAll("[ùû]", "u")
                .replaceAll("[îï]", "i")
                .replaceAll("[ôö]", "o")
                .replaceAll("ç", "c")
                .replaceAll("[^a-z\\s]", " "); // Garde seulement lettres et espaces
    }

    /**
     * Calcule le score pour une émotion donnée.
     */
    private int calculateScore(String text, Map<String, Integer> keywords) {
        int score = 0;
        boolean hasIntensifier = hasIntensifier(text);

        for (Map.Entry<String, Integer> entry : keywords.entrySet()) {
            String keyword = entry.getKey();
            int weight = entry.getValue();

            // Compte le nombre d'occurrences du mot-clé
            int count = countOccurrences(text, keyword);

            if (count > 0) {
                int points = weight * count;

                // Double les points si un intensifieur est présent
                if (hasIntensifier) {
                    points *= 1.5;
                }

                score += points;
            }
        }

        return score;
    }

    /**
     * Compte le nombre d'occurrences d'un mot dans le texte.
     */
    private int countOccurrences(String text, String word) {
        // Utilise des word boundaries pour éviter les faux positifs
        String regex = "\\b" + Pattern.quote(word) + "\\b";
        Pattern pattern = Pattern.compile(regex);
        int count = 0;
        java.util.regex.Matcher matcher = pattern.matcher(text);
        while (matcher.find()) {
            count++;
        }
        return count;
    }

    /**
     * Vérifie si le texte contient une négation.
     */
    private boolean hasNegation(String text) {
        return NEGATION_WORDS.stream().anyMatch(negation ->
                text.contains(" " + negation + " ") || text.startsWith(negation + " ")
        );
    }

    /**
     * Vérifie si le texte contient un intensifieur.
     */
    private boolean hasIntensifier(String text) {
        return INTENSIFIERS.stream().anyMatch(text::contains);
    }
}
