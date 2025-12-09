import { ScanFace, Palette, Zap, Waves, Shirt, Gem, UserCheck, Scissors, Languages } from 'lucide-react';
import './Features.css';

const Features = () => {
    const features = [
        { icon: <ScanFace />, title: "FaceFit AI", desc: "Puts your customer’s real face on every design" },
        { icon: <Palette />, title: "Cloth Texture Mapping", desc: "Uses your actual fabric colors and patterns" },
        { icon: <Zap />, title: "10 Designs in Seconds", desc: "From modern to traditional instantly" },
        { icon: <Waves />, title: "Drape & Flow Simulation", desc: "Predicts how the outfit falls in real life" },
        { icon: <Shirt />, title: "Style Suggestions", desc: "Smart Neck & Sleeve recommendations" },
        { icon: <Gem />, title: "Jewelry & Makeup", desc: "Auto Matching accessories" },
        { icon: <UserCheck />, title: "Try-On Avatar", desc: "Realistic virtual try-on experience" },
        { icon: <Scissors />, title: "Cutting Layout", desc: "Fabric optimization for cutting" },
        { icon: <Languages />, title: "Multi-Language", desc: "English, Hindi, Tamil, Malayalam, Kannada" }
    ];

    return (
        <section id="features" className="features">
            <div className="container">
                <h2 className="section-title">Why Every Tailor Needs TailorMade AI</h2>
                <div className="features-grid">
                    {features.map((feature, index) => (
                        <div key={index} className="feature-card">
                            <div className="feature-icon">{feature.icon}</div>
                            <h3 className="feature-title">{feature.title}</h3>
                            <p className="feature-desc">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
