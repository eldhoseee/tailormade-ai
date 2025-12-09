import { Upload, User, Scissors } from 'lucide-react';
import './HowItWorks.css';

const HowItWorks = () => {
    const steps = [
        {
            id: 1,
            icon: <Upload size={40} />,
            title: "Upload the Cloth Photo",
            description: "AI reads the color, texture, drape and pattern."
        },
        {
            id: 2,
            icon: <User size={40} />,
            title: "Upload Customer Photo",
            description: "AI recognizes face shape, skin tone and features."
        },
        {
            id: 3,
            icon: <Scissors size={40} />,
            title: "Get 10 Outfit Designs",
            description: "Generates sarees, kurtis, gowns, lehengas — modeled with the customer's face."
        }
    ];

    return (
        <section id="how-it-works" className="how-it-works">
            <div className="container">
                <h2 className="section-title">How It Works</h2>
                <div className="steps-container">
                    {steps.map((step, index) => (
                        <div key={step.id} className="step-card">
                            <div className="step-number">{step.id}</div>
                            <div className="step-icon">
                                {step.icon}
                            </div>
                            <h3 className="step-title">{step.title}</h3>
                            <p className="step-description">{step.description}</p>
                            {index < steps.length - 1 && <div className="step-connector"></div>}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
