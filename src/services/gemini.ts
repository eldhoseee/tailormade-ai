import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize the API client
const getGenAI = (apiKey: string) => {
    return new GoogleGenerativeAI(apiKey);
};

export interface GenerationResult {
    image?: string; // Base64 or URL
    error?: string;
}

const KERALA_MASTER_PROMPT = `
Generate a Kerala-inspired women’s outfit design using the cloth color, pattern, and fabric texture from the uploaded cloth image. Create a high-quality stitched outfit concept that is realistic, wearable, and culturally aligned with Kerala aesthetics.

The design must follow these rules:

🎨 1. Cloth Integration
Use the exact color palette from the provided cloth
Apply the correct fabric texture (cotton, silk, chiffon, georgette, khadi, etc.)
If the cloth has patterns, integrate them naturally into borders, pleats, sleeves, or panels
Never distort the cloth colors — maintain realism

👗 2. Kerala-Focused Styles
Randomly choose one wearable outfit style per generation (unless specified):
- Kerala saree (Kasavu-inspired but matching user cloth)
- Kerala fusion saree
- Straight-cut kurti
- A-line kurti
- Anarkali
- Salwar kameez
- Indo–western kurti
- Long ethnic gown
- Elegant lehenga set
- Modern top + skirt set
- Bridal-saree-inspired gown
- Desiger blouse concepts
- Modern “Kerala fusion” contemporary wear

✨ 3. Design Aesthetic Standards
Make the design look:
elegant, minimal, premium
Kerala aesthetic (earthy tones, gold accents, classy simplicity)
smooth natural lighting
soft shadows
high-end fashion editorial feel
realistic stitching lines
visible seams, buttons, embroidered areas
fabric drape simulation

💫 4. Include Styling Suggestions Automatically
Add subtle elements:
matching borders
minimal gold accents (Kerala fashion influence)
jewelry suggestions optional
neckline variation
sleeve variation
skirt fall variation

📸 5. Output Style
Full-body or half-body outfit display
Plain background
No model face unless a face reference is provided
Hyper-realistic fashion design illustration
Ultra-clean composition

📌 FINAL INSTRUCTION BLOCK
“Use the uploaded cloth as the only fabric reference. Do not introduce new random colors.
Make the outfit look like it can be stitched in real life by a tailor in Kerala.
Show the outfit fully, with realistic garment flow and correct cloth draping.”
`;

// Pollinations.ai Integration for Free Mode
export const generateWithPollinations = async (
    description: string,
    stylePreference: string,
    seed: number // Added seed for uniqueness
): Promise<GenerationResult> => {
    try {
        // SIMPLIFIED PROMPT for better instruction following
        // Complex prompts sometimes confuse Flux/SD models regarding exact colors.

        // Check if the prompt contains strict color rules to adjust the aesthetic description
        const isStrictColor = description.includes("Strict Color Rule");
        const aestheticDescription = isStrictColor
            ? "Modern clean aesthetic, high-fashion editorial style."
            : "Kerala aesthetic (earthy tones, gold accents, classy simplicity).";

        const masterPrompt = `
        (CRITICAL: STRICT COLOR ADHERENCE REQUIRED)
        ${description}
        
        Subject: A photo of a woman wearing a ${stylePreference}.
        Location: Brightly lit outdoor garden, natural sunlight.
        
        Outfit Details:
        - Style: ${stylePreference} (Kerala aesthetics).
        - Fabric: Cotton or Silk texture.
        - Construction: Realistic stitching, draping, and fit.
        - Aesthetic: ${aestheticDescription}
        
        IMPORTANT: IGNORE traditional color palettes. USE ONLY the color specified below.
        DO NOT default to Cream or Gold.
        
        Model:
        - Indian female, natural elegant pose.
        
        NO EXTRA COLORS. USE ONLY THE COLORS SPECIFIED ABOVE.
        `;

        const encodedPrompt = encodeURIComponent(masterPrompt);

        // Use seed to ensure 10 different images
        // Aggressive negative prompting to suppress default "Kerala" colors (Cream/Gold) if not requested
        const negative = "cream, beige, white, traditional gold, standard kasavu colors, desaturated, faded, blurry";

        const url = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=800&height=1000&model=flux&nologo=true&seed=${seed}&negative=${encodeURIComponent(negative)}`;

        console.log("Generating Free Image URL with seed:", seed);

        return {
            image: url
        };
    } catch (err: any) {
        console.error("Pollinations Generation Error:", err);
        return { error: "Free generation failed." };
    }
};

// Generate 10 optimized prompts using Gemini based on JSON input
export const generatePromptsWithGemini = async (
    apiKey: string,
    data: { clothColor: string, style: string, facePreference: string }
): Promise<string[]> => {
    try {
        if (!apiKey) throw new Error("API Key required");

        const genAI = getGenAI(apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        const prompt = `
        You are a high-end fashion art director. 
        I will provide a design specification in JSON. 
        Your task is to write 10 DISTINCT, highly detailed, photorealistic image generation prompts for FLUX.1.
        
        INPUT JSON:
        ${JSON.stringify(data)}

        RULES:
        1. Each prompt must be unique variations of the requested style.
        2. STRICTLY ADHERE to the 'clothColor' (e.g., if "Gold and Violet", mention "Gold and Violet fabric" repeatedly).
        3. Make the lighting, background, and pose description cinematic and hyper-realistic.
        4. Focus on fabric texture details (weaving, embroidery, silk sheen).
        5. Output strictly a JSON array of strings: ["prompt1", "prompt2", ...]. Do not include markdown formatting.
        `;

        const result = await model.generateContent(prompt);
        const response = result.response;
        const text = response.text();

        // Clean markdown code blocks if present
        const cleanJson = text.replace(/```json/g, '').replace(/```/g, '').trim();

        return JSON.parse(cleanJson);
    } catch (error) {
        console.error("Gemini Prompt Gen Error:", error);
        // Fallback to basic prompts if Gemini fails
        return Array(10).fill(`Fashion portrait of ${data.style} in ${data.clothColor}, photorealistic, 8k`);
    }
};

export const generateTryOn = async (
    // ... kept for compatibility but main logic moves to prompts
) => { return { error: "Deprecated" } };
