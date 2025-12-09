import { useEffect, useState } from 'react';
import './FloatingAtelier.css';

const FloatingAtelier = () => {
    const [offsetY, setOffsetY] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setOffsetY(window.scrollY);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="floating-atelier-container">
            {/* Layer 1: Slow moving deep background */}
            <div
                className="atelier-layer layer-1"
                style={{ transform: `translateY(${offsetY * 0.1}px)` }}
            >
                <div className="float-item fabric-swatch-1"></div>
                <div className="float-item needle-1"></div>
            </div>

            {/* Layer 2: Medium speed */}
            <div
                className="atelier-layer layer-2"
                style={{ transform: `translateY(${offsetY * 0.2}px)` }}
            >
                <div className="float-item thread-line-1"></div>
                <div className="float-item fabric-token-1"></div>
            </div>

            {/* Layer 3: Faster foreground elements (blurrier or clearer depending on depth choice) */}
            <div
                className="atelier-layer layer-3"
                style={{ transform: `translateY(${offsetY * 0.05}px)` }}
            >
                <div className="float-item tape-measure-segment"></div>
            </div>
        </div>
    );
};

export default FloatingAtelier;
