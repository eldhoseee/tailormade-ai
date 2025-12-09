import { useState } from 'react';
import TryOnModal from './TryOnModal';
import './Hero.css';

interface HeroProps {
    onTryOn?: (data: any) => void;
}

const Hero = ({ onTryOn }: HeroProps) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <section id="hero" className="hero">
            <div className="hero__overlay"></div>
            <div className="hero__content">
                <span className="hero__badge">Available in India 🇮🇳</span>
                <h1 className="hero__headline">
                    Upload a Cloth. Upload a Selfie.<br />
                    <span className="text-gradient">Get 10 Outfit Designs Instantly.</span>
                </h1>
                <p className="hero__subheadline">
                    TailorMade AI helps every tailor show customers how the final outfit will look — using their own face and their own cloth.
                </p>

                <div className="hero__cta-group">
                    <button className="btn btn--primary btn--large" onClick={() => setIsModalOpen(true)}>Try 3 Designs Free</button>
                    <button className="btn btn--outline btn--large">For Tailors — ₹99/month</button>
                </div>
            </div>

            <TryOnModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onGenerate={(data) => {
                    setIsModalOpen(false);
                    if (onTryOn) onTryOn(data);
                }}
            />

            {/* Abstract visual elements to simulate Indian motifs */}
            <div className="hero__pattern hero__pattern--1"></div>
            <div className="hero__pattern hero__pattern--2"></div>
        </section>
    );
};

export default Hero;
