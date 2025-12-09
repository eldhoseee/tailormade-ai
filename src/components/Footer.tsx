import { Instagram, Facebook, Twitter, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-brand">
                    <span className="footer-logo">✨ TailorMade AI</span>
                    <p className="footer-desc">The tailor's magic machine.</p>
                </div>

                <div className="footer-links">
                    <a href="#hero">Home</a>
                    <a href="#pricing">Pricing</a>
                    <a href="#how-it-works">How It Works</a>
                    <a href="#contact">Contact</a>
                </div>

                <div className="footer-social">
                    <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
                    <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
                    <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
                    <a href="#" aria-label="Email"><Mail size={20} /></a>
                </div>
            </div>
            <div className="footer-bottom">
                &copy; 2025 TailorMade AI. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
