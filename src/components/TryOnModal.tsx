import { useState } from 'react';
import { X, Upload, Wand2, Loader2 } from 'lucide-react';
import { extractDominantColor } from '../utils/colors';
import './TryOnModal.css';

interface TryOnModalProps {
    isOpen: boolean;
    onClose: () => void;
    onGenerate: (data: { clothImg: string, faceImg: string, clothColor: string, style: string, mode: 'free' | 'premium', apiKey: string }) => void;
}

const TryOnModal = ({ isOpen, onClose, onGenerate }: TryOnModalProps) => {
    const [style, setStyle] = useState('Kerala Random');
    const [mode, setMode] = useState<'free' | 'premium'>('free');
    const styles = [
        "Kerala Random", "Kurti", "Lehenga", "Salwar", "Skirt & Top"
    ];
    const [clothSource, setClothSource] = useState<'upload' | 'color'>('upload');
    const [faceSource, setFaceSource] = useState<'upload' | 'ai'>('upload');

    // Inputs
    const [clothImg, setClothImg] = useState<string | null>(null);
    const [manualColor, setManualColor] = useState('#D4AF37'); // Primary color (Gold)
    const [manualColor2, setManualColor2] = useState('#2E0249'); // Secondary color (Violet)
    const [faceImg, setFaceImg] = useState<string | null>(null);

    const [apiKey, setApiKey] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [error, setError] = useState<string | null>(null);

    if (!isOpen) return null;

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'cloth' | 'face') => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                if (type === 'cloth') setClothImg(reader.result as string);
                else setFaceImg(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleGenerate = async () => {
        // Validation Logic
        if (clothSource === 'upload' && !clothImg) {
            setError("Please upload a cloth image.");
            return;
        }
        if (faceSource === 'upload' && !faceImg) {
            setError("Please upload a face image.");
            return;
        }

        if (mode === 'premium' && !apiKey) {
            setError("API Key is required for Premium Mode.");
            return;
        }

        setIsGenerating(true);
        setError(null);

        try {
            let finalColor = manualColor;

            // If using upload, extract color
            if (clothSource === 'upload' && clothImg) {
                finalColor = await extractDominantColor(clothImg);
            } else {
                // Combine two colors for manual mode
                finalColor = `${manualColor} and ${manualColor2}`;
            }

            // Determine final face image (if AI, pass null/placeholder)
            const finalFace = faceSource === 'upload' ? faceImg : "AI_GENERATED";

            onGenerate({
                clothImg: clothSource === 'upload' ? clothImg! : '', // Empty string if manual color
                faceImg: finalFace!,
                clothColor: finalColor,
                style: style,
                mode: mode,
                apiKey: apiKey
            });

        } catch (err) {
            console.error(err);
            setError("Preparation failed. Please try again.");
            setIsGenerating(false);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <button className="modal-close" onClick={onClose}><X size={24} /></button>

                <h2 className="modal-title">✨ AI Virtual Try-On</h2>

                <div className="modal-body">
                    {/* Mode Selection */}
                    <div className="mode-toggle-group">
                        <button
                            className={`mode-btn ${mode === 'free' ? 'active' : ''}`}
                            onClick={() => setMode('free')}
                        >
                            Free Mode (No Key)
                        </button>
                        <button
                            className={`mode-btn ${mode === 'premium' ? 'active' : ''}`}
                            onClick={() => setMode('premium')}
                        >
                            Premium (Gemini Key)
                        </button>
                    </div>

                    {/* API Key Input */}
                    {mode === 'premium' && (
                        <div className="input-group">
                            <label>Google AI Studio API Key</label>
                            <input
                                type="password"
                                placeholder="Paste your key here..."
                                value={apiKey}
                                onChange={(e) => setApiKey(e.target.value)}
                            />
                            <p className="hint">Required for "Nano Banana" generation.</p>
                        </div>
                    )}

                    <div className="upload-grid">
                        {/* 1. Cloth Input Section */}
                        <div className="input-section">
                            <div className="section-header">
                                <label>1. Cloth Source</label>
                                <div className="toggle-pill">
                                    <button
                                        className={clothSource === 'upload' ? 'active' : ''}
                                        onClick={() => setClothSource('upload')}>
                                        Upload
                                    </button>
                                    <button
                                        className={clothSource === 'color' ? 'active' : ''}
                                        onClick={() => setClothSource('color')}>
                                        Color Picker
                                    </button>
                                </div>
                            </div>

                            {clothSource === 'upload' ? (
                                <div className="upload-box">
                                    <div className="upload-area" onClick={() => document.getElementById('cloth-upload')?.click()}>
                                        {clothImg ? <img src={clothImg} alt="Cloth" /> : (
                                            <div className="upload-placeholder">
                                                <Upload size={30} />
                                                <span>Select Fabric</span>
                                            </div>
                                        )}
                                    </div>
                                    <input id="cloth-upload" type="file" hidden onChange={(e) => handleFileChange(e, 'cloth')} />
                                </div>
                            ) : (
                                <div className="color-picker-box">
                                    <div className="dual-color-row">
                                        <div className="color-input-wrapper">
                                            <input
                                                type="color"
                                                className="color-input"
                                                value={manualColor}
                                                onChange={(e) => setManualColor(e.target.value)}
                                            />
                                            <span className="color-label">Primary</span>
                                        </div>
                                        <div className="color-divider">+</div>
                                        <div className="color-input-wrapper">
                                            <input
                                                type="color"
                                                className="color-input"
                                                value={manualColor2}
                                                onChange={(e) => setManualColor2(e.target.value)}
                                            />
                                            <span className="color-label">Secondary</span>
                                        </div>
                                    </div>
                                    <p className="hint">Select Primary & Secondary fabric colors.</p>
                                </div>
                            )}
                        </div>

                        {/* 2. Face Input Section */}
                        <div className="input-section">
                            <div className="section-header">
                                <label>2. Model Face</label>
                                <div className="toggle-pill">
                                    <button
                                        className={faceSource === 'upload' ? 'active' : ''}
                                        onClick={() => setFaceSource('upload')}>
                                        Upload
                                    </button>
                                    <button
                                        className={faceSource === 'ai' ? 'active' : ''}
                                        onClick={() => setFaceSource('ai')}>
                                        Random AI
                                    </button>
                                </div>
                            </div>

                            {faceSource === 'upload' ? (
                                <div className="upload-box">
                                    <div className="upload-area" onClick={() => document.getElementById('face-upload')?.click()}>
                                        {faceImg ? <img src={faceImg} alt="Face" /> : (
                                            <div className="upload-placeholder">
                                                <Upload size={30} />
                                                <span>Select Selfie</span>
                                            </div>
                                        )}
                                    </div>
                                    <input id="face-upload" type="file" hidden onChange={(e) => handleFileChange(e, 'face')} />
                                </div>
                            ) : (
                                <div className="ai-face-box">
                                    <Wand2 size={40} className="ai-icon" />
                                    <span>AI Model Face</span>
                                    <p className="hint">A beautiful random Indian model will be generated.</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Style Selection */}
                    <div className="input-group">
                        <label>Choose Kerala Style</label>
                        <div className="style-pills">
                            {styles.map(s => (
                                <button
                                    key={s}
                                    className={`style-pill ${style === s ? 'active' : ''}`}
                                    onClick={() => setStyle(s)}
                                >
                                    {s}
                                </button>
                            ))}
                        </div>
                    </div>

                    {error && <div className="error-msg">{error}</div>}

                    <button
                        className="btn btn--primary btn--full generate-btn"
                        disabled={isGenerating}
                        onClick={handleGenerate}
                    >
                        {isGenerating ? (
                            <><Loader2 className="spin" size={20} /> Preparing Studio...</>
                        ) : (
                            <><Wand2 size={20} /> Generate 10 Designs</>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TryOnModal;
