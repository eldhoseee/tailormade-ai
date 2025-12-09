import { useState, useEffect } from 'react';
import './Header.css';

const Header = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const isScrolled = window.scrollY > 10;
            if (isScrolled !== scrolled) {
                setScrolled(isScrolled);
            }
        };

        document.addEventListener('scroll', handleScroll);
        return () => {
            document.removeEventListener('scroll', handleScroll);
        };
    }, [scrolled]);

    return (
        <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
            <div className="header__container">
                <div className="header__logo">
                    <span className="logo__icon">✨</span>
                    <span className="logo__text">TailorMade AI</span>
                </div>

                <nav className="header__nav">
                    <a href="#hero" className="nav__link">Home</a>
                    <a href="#how-it-works" className="nav__link">How It Works</a>
                    <a href="#pricing" className="nav__link">Pricing</a>
                    <a href="#contact" className="nav__link">Contact</a>
                </nav>

                <div className="header__actions">
                    <button className="btn btn--primary">Try Free</button>
                </div>
            </div>
        </header>
    );
};

export default Header;
