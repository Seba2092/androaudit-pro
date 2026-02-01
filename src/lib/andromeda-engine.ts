export type TrafficLightStatus = 'RED' | 'YELLOW' | 'GREEN';

// Formats defined in the "Variaciones de Anuncios" section
export type AdFormat = 'UGC' | 'DEMO' | 'LIFESTYLE' | 'INFOGRAPHIC' | 'MEME' | 'CINEMATIC' | 'TESTIMONIAL' | 'OTHER';

// P.D.A. Framework Components
export interface PDAProfile {
    persona: string; // e.g., "Athlete", "Busy Mom", "Professional"
    desire: string;  // e.g., "Save Time", "Status", "Health"
    awarenessLevel: 'UNAWARE' | 'PROBLEM_AWARE' | 'SOLUTION_AWARE' | 'PRODUCT_AWARE' | 'MOST_AWARE';
}

// Input metadata required for Andromeda analysis
// In a real scenario, this would be extracted by AI (Gemini/NotebookLM) from the raw creative
export interface AdMetadata {
    id: string;
    format: AdFormat;
    visualHash: string; // Represents dominant colors, layout, composition
    pda: PDAProfile;
    hookText: string;
}

export interface ValidationResult {
    status: TrafficLightStatus;
    score: number; // 0-100 (Higher is better/more diverse)
    details: {
        visualDifferentiationScore: number;
        formatDiversityScore: number;
        pdaUniquenessScore: number;
        formatDetected?: string;
        personaDetected?: string;
    };
    feedback: {
        visual: string;
        format: string;
        pda: string;
    };
    suggestions: {
        visual: string[];
        format: string[];
        pda: string[];
    };
    genAiPrompt: string; // The "Gemini Nano Banana" prompt
    reasons: string[];
}

/**
 * Andromeda Engine - 2026 Optimization Logic
 * 
 * Implements the "Protocolo del Asistente para la Auditoría de Diversidad Creativa".
 * Focuses on Signals Engineering and Creative Diversity to avoid the "Creative Similarity Score" penalty.
 */
export class AndromedaEngine {

    // Penalties derived from the "Ecosistema Andromeda" logic
    private static readonly SIMILARITY_PENALTY_THRESHOLD = 0.90; // Relaxed from 0.7 based on Facebook "Creative Differentiation" guide
    private static readonly ITERATION_THRESHOLD = 0.70; // Similarity between 70-90% is considered "Iteration" if hooks differ
    private static readonly REQUIRED_FORMATS: AdFormat[] = ['UGC', 'DEMO', 'LIFESTYLE']; // Minimum mix for healthy account

    /**
     * Validates a single ad against the current active portfolio (Ad Corpus).
     * The goal is to maximize "Creative Diversity" and ensure the ad adds new signals.
     */
    static analyzeAd(newAd: AdMetadata, portfolio: AdMetadata[]): ValidationResult {
        const reasons: string[] = [];

        // 1. Visual Differentiation Index (Índice de Diferenciación Visual)
        const visualResult = this.calculateVisualDifferentiation(newAd, portfolio);
        if (visualResult.score < 80) reasons.push(visualResult.feedback);

        // 2. Format Balance (Balance de Formatos)
        const formatResult = this.calculateFormatBalance(newAd, portfolio);
        if (formatResult.score < 70) reasons.push(formatResult.feedback);

        // 3. P.D.A. Angles (Segmentación por Ángulo Psicológico)
        const pdaResult = this.calculatePDAScore(newAd, portfolio);
        if (pdaResult.score < 80) reasons.push(pdaResult.feedback);

        // Weighted Total Score
        const totalScore = (visualResult.score * 0.5) + (formatResult.score * 0.2) + (pdaResult.score * 0.3);

        // Determine Traffic Light Status
        let status: TrafficLightStatus = 'GREEN';
        if (totalScore < 50) {
            status = 'RED';
        } else if (totalScore < 80) {
            status = 'YELLOW';
        }

        return {
            status,
            score: Math.round(totalScore),
            details: {
                visualDifferentiationScore: visualResult.score,
                formatDiversityScore: formatResult.score,
                pdaUniquenessScore: pdaResult.score,
                formatDetected: newAd.format,
                personaDetected: newAd.pda.persona
            },
            feedback: {
                visual: visualResult.feedback,
                format: formatResult.feedback,
                pda: pdaResult.feedback
            },
            suggestions: {
                visual: visualResult.suggestions,
                format: formatResult.suggestions,
                pda: pdaResult.suggestions
            },
            genAiPrompt: this.generateGenAiPrompt(newAd, visualResult.suggestions, formatResult.suggestions, pdaResult.suggestions),
            reasons
        };
    }

    private static generateGenAiPrompt(ad: AdMetadata, visual: string[], format: string[], pda: string[]): string {
        const allSuggestions = [...visual, ...format, ...pda];
        if (allSuggestions.length === 0) return "Optimize this image for higher clarity and resolution.";

        // Clean suggestions for prompt usage
        const cleanInstructions = allSuggestions.map(s => s.replace(/UseCase:|Excellent:|Warning:|Good:/g, "").trim()).join(". ");

        return `Modify this image to better target the '${ad.pda.persona}' persona with a '${ad.pda.desire}' angle. Specific instructions: ${cleanInstructions}. Maintain the original product focus but enhance the visual composition compliant with ${ad.format} styles.`;
    }

    /**
     * Calculates how visually distinct this ad is from the existing portfolio.
     */
    private static calculateVisualDifferentiation(newAd: AdMetadata, portfolio: AdMetadata[]): { score: number, feedback: string, suggestions: string[] } {
        if (portfolio.length === 0) return { score: 100, feedback: "First creative in batch. Maximum differentiation.", suggestions: ["Maintain this style as a baseline."] };

        let maxSimilarity = 0;
        let similarId = "none";
        let similarAd: AdMetadata | null = null;

        for (const ad of portfolio) {
            const similarity = this.compareHashes(newAd.visualHash, ad.visualHash);
            if (similarity > maxSimilarity) {
                maxSimilarity = similarity;
                similarId = ad.id;
                similarAd = ad;
            }
        }

        const conflictingAdName = similarId.length > 4 ? `Creative ${similarId.slice(-4)}` : "another ad";

        // Logic from text: "The system groups them under the same creative similarity ID and limits reach."
        if (maxSimilarity > this.SIMILARITY_PENALTY_THRESHOLD) {
            return {
                score: 100 * (1 - maxSimilarity),
                feedback: `Critical: High visual similarity detected against ${conflictingAdName}. High risk of grouping.`,
                suggestions: [
                    "UseCase: Add a 'Text Sticker' overlay to break the visual pattern (e.g. 'Free Shipping').",
                    "Change the background color or environment significantly.",
                    "Use a different camera angle (POV vs Wide Shot)."
                ]
            };
        }

        // Smart Iteration Check (70% - 90%)
        if (maxSimilarity > this.ITERATION_THRESHOLD) {
            // Check if Angle/PDA is different. If so, it's a valid iteration (e.g. text overlay change)
            if (similarAd && (similarAd.pda.persona !== newAd.pda.persona || similarAd.pda.desire !== newAd.pda.desire)) {
                return {
                    score: 85,
                    feedback: `Good Strategy: Visual iteration detected against ${conflictingAdName}, but targets a new Persona/Desire.`,
                    suggestions: ["Ensure the hook text is radically different.", "Consider animating static elements to differentiate further."]
                };
            }

            return {
                score: 60,
                feedback: `Warning: Visual similarity to ${conflictingAdName} is high. Ensure you are testing a new angle (Urgency, POV, etc.).`,
                suggestions: [
                    "Try 'Exaggerating the Benefit' visually (e.g. Split screen comparison).",
                    "Add a 'Human Element' (Hand holding product) if currently product-only."
                ]
            };
        }

        return {
            score: 100 * (1 - maxSimilarity),
            feedback: "Healthy visual differentiation. Creative stands out among the ads in this uploaded batch.",
            suggestions: ["Scale this visual style to other formats (e.g. Video)."]
        };
    }

    /**
     * Checks if this ad contributes to a healthy mix of formats.
     */
    private static calculateFormatBalance(newAd: AdMetadata, portfolio: AdMetadata[]): { score: number, feedback: string, suggestions: string[] } {
        const existingFormats = new Set(portfolio.map(a => a.format));

        if (!existingFormats.has(newAd.format)) {
            if (this.REQUIRED_FORMATS.includes(newAd.format)) {
                return {
                    score: 100,
                    feedback: `Excellent: Introduces '${newAd.format}' which was missing from this batch.`,
                    suggestions: ["Keep producing this format to maintain balance."]
                };
            }
            return {
                score: 90,
                feedback: `Good: Adds variety with new '${newAd.format}' format to the current mix.`,
                suggestions: ["Test this format with a different Persona."]
            };
        }

        const count = portfolio.filter(a => a.format === newAd.format).length;
        const share = count / (portfolio.length || 1);

        if (share > 0.4) {
            return {
                score: 40,
                feedback: `Warning: ${newAd.format} is over-represented (>40% of this batch). Risk of format fatigue.`,
                suggestions: [
                    "Repurpose this content into a 'Listicle' or 'Infographic'.",
                    "Turn this static image into a 'Before & After' video reveal.",
                    "Try a 'Q&A' style format using text overlays."
                ]
            };
        }

        return {
            score: 70,
            feedback: `Balanced. '${newAd.format}' is well-represented in the batch mix.`,
            suggestions: ["Consider exploring 'Lo-Fi' or 'Meme' styles for lower CPAs."]
        };
    }

    /**
     * Evaluates if the ad opens a new P.D.A. (Persona-Desire-Awareness) route.
     */
    private static calculatePDAScore(newAd: AdMetadata, portfolio: AdMetadata[]): { score: number, feedback: string, suggestions: string[] } {
        const pdaDuplicate = portfolio.find(a =>
            a.pda.persona === newAd.pda.persona &&
            a.pda.desire === newAd.pda.desire &&
            a.pda.awarenessLevel === newAd.pda.awarenessLevel
        );

        if (pdaDuplicate) {
            return {
                score: 30,
                feedback: "Redundant: This specific angle (Persona + Desire + Awareness) is already active in another ad.",
                suggestions: [
                    "Pivot to 'Urgency/Exclusivity' (e.g. 'Limited Time Offer').",
                    "Change the Desire: Target 'Status' or 'Comfort' instead.",
                    "Shift Awareness: Address 'Problem Aware' users (Focus on the pain point)."
                ]
            };
        }

        const personaExists = portfolio.some(a => a.pda.persona === newAd.pda.persona);
        if (!personaExists) {
            return {
                score: 100,
                feedback: "Strong Signal: Unlocks a completely new Persona segment for this batch.",
                suggestions: ["Create variations for this Persona with different desires."]
            };
        }

        return {
            score: 80,
            feedback: "Solid: Explores a new angle/desire within an existing Persona.",
            suggestions: ["Try 'Social Proof' (Testimonials) for this same Persona."]
        };
    }

    // --- Helper Methods ---

    /**
     * Simulates visual hash comparison. 
     * In a real scenario, this deals with perceptual hashes.
     */
    /**
     * Simulates visual hash comparison. 
     * In a real scenario, this deals with perceptual hashes.
     */
    private static compareHashes(hash1: string, hash2: string): number {
        if (hash1 === hash2) return 1.0;

        // Simulation: Check for "Variant" similarity
        // If hashes share the same prefix (e.g. "Scene1_v1" vs "Scene1_v2"), return 0.85
        const base1 = hash1.split('_')[0];
        const base2 = hash2.split('_')[0];

        if (base1 === base2 && base1.length > 0) {
            return 0.85; // Represents "Same visual composition, minor difference" -> Falls into Iteration Threshold (0.7-0.9)
        }

        return 0.02; // Minimal baseline noise
    }
}
