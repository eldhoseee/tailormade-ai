import { useState, useEffect } from 'react';
import { generateWithPollinations, generatePromptsWithGemini } from '../services/gemini';
import { generateColorMappedPrompt } from '../utils/promptLogic';
import { ArrowLeft, Loader2, Download } from 'lucide-react';
import './ResultsView.css';

interface ResultsViewProps {
    clothImage: string;
    faceImage: string;
    clothColor: string;
    selectedStyle: string;
    mode: 'free' | 'premium';
    apiKey: string;
    onBack: () => void;
}

const DEFAULT_STYLES = [
    "straight kurti with palazzo",
    "long ethnic maxi dress",
    "sleeveless cotton dress",
    "A-line kurti",
    "flared skirt + simple top",
    "Indo-western fusion dress",
    "sleeveless printed maxi with contrast border",
    "block-print kurta + pants",
    "ethnic gown",
    "modern lehenga set"
];

const ResultsView = ({ clothImage, faceImage, clothColor, selectedStyle, mode, apiKey, onBack }: ResultsViewProps) => {
    const [images, setImages] = useState<string[]>(Array(10).fill(null));
    const [loadingIndex, setLoadingIndex] = useState(0);

    useEffect(() => {
        let isMounted = true;
        // Reset images if we re-enter
        setImages(Array(10).fill(null));

        const generateSequentially = async () => {
            let prompts: string[] = [];

            // 1. Determine Prompts (Gemini vs Basic)
            if (mode === 'premium' && apiKey) {
                try {
                    // Smart Mode: Get prompts from Gemini
                    prompts = await generatePromptsWithGemini(apiKey, {
                        clothColor,
                        style: selectedStyle,
                        facePreference: faceImage ? "uploaded_selfie" : "indian_model"
                    });
                } catch (e) {
                    console.error("Gemini failed, falling back", e);
                }
            }

            // Fallback / Free Mode Logic: Determine basic styles if Gemini prompts missing
            let stylesToGenerate = DEFAULT_STYLES;
            if (selectedStyle && selectedStyle !== "Kerala Random") {
                stylesToGenerate = Array(10).fill(selectedStyle).map((s, i) =>
                    `${s} variation ${i + 1}, ${['classic', 'modern', 'fusion'][i % 3]} style`
                );
            }

            // 2. Generate Images from Prompts
            for (let i = 0; i < 10; i++) {
                if (!isMounted) break;

                setLoadingIndex(i);

                // Use Gemini prompt if available, else fallback style
                const baseStyle = prompts[i] || stylesToGenerate[i];
                // Robust random seed
                const seed = Math.floor(Math.random() * 1000000) + i;

                let finalPrompt = "";

                // GENIUS LOGIC: distinct handling for Dual Color vs Single Color
                if (clothColor.includes(' and ')) {
                    const [c1, c2] = clothColor.split(' and ');
                    // Use the structural mapper to create a physical description of the outfit
                    const structuralDesc = generateColorMappedPrompt(baseStyle, c1, c2, i);

                    finalPrompt = `
                     (Strict Color Rules: ${c1} and ${c2})
                     Design a ${structuralDesc}.
                     Ensure clear separation between the ${c1} and ${c2} elements.
                     Style: ${baseStyle}.
                   `;
                } else {
                    finalPrompt = `
                        (Strict Color Rule: ${clothColor})
                        The outfit is strictly SINGLE COLOR: ${clothColor}.
                        Entire fabric is ${clothColor}.
                        Style: ${baseStyle}.
                    `;
                }

                const res = await generateWithPollinations(finalPrompt, baseStyle, seed);

                if (isMounted && res.image) {
                    setImages(prev => {
                        const newImages = [...prev];
                        newImages[i] = res.image!;
                        return newImages;
                    });
                    await new Promise(r => setTimeout(r, 1000));
                }
            }
            setLoadingIndex(10);
        };

        generateSequentially();
        return () => { isMounted = false; };
    }, [clothColor, selectedStyle, mode, apiKey]);

    // Parse cloth color for display
    const isDualColor = clothColor.includes(' and ');
    const swatchStyle = isDualColor
        ? { background: `linear-gradient(45deg, ${clothColor.split(' and ')[0]} 50%, ${clothColor.split(' and ')[1]} 50%)` }
        : { background: clothColor };

    return (
        <div className="results-container">
            <header className="results-header">
                <button onClick={onBack} className="back-btn"><ArrowLeft /> Back</button>
                <h2>Your TailorMade Collection</h2>
            </header>

            <div className="reference-bar">
                <div className="ref-item">
                    <strong>Fabric Color:</strong>
                    <div className="color-swatch" style={swatchStyle} title={clothColor}></div>
                </div>
                <div className="status-text">
                    {loadingIndex < 10 ? `Designing Output ${loadingIndex + 1} of 10...` : "Collection Complete"}
                </div>
            </div>

            {/* Removed full screen loader, we show progressive loading grid */}

            <div className="designs-grid">
                {images.map((img, i) => (
                    <div key={i} className={`design-card ${img ? 'fadeIn' : 'loading'}`}>
                        {img ? (
                            <>
                                <img src={img} alt={`Design ${i + 1}`} />
                                <div className="card-actions">
                                    <span className="style-label">Design {i + 1}</span>
                                    <button className="icon-btn" title="Download"><Download size={16} /></button>
                                </div>
                            </>
                        ) : (
                            <div className="placeholder-skeleton">
                                {i === loadingIndex && (
                                    <div className="skeleton-loader-content">
                                        <Loader2 className="spin" size={24} />
                                        <span>Designing...</span>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ResultsView;
