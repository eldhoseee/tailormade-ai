import { Check, X } from 'lucide-react';
import './Pricing.css';

const Pricing = () => {
    const plans = [
        {
            title: "Free Plan",
            price: "₹0",
            period: "forever",
            features: [
                { text: "3 outfit generations", included: true },
                { text: "Basic cloth analysis", included: true },
                { text: "Watermark removal", included: false },
                { text: "Face personalization", included: true },
                { text: "High quality HD renders", included: false }
            ],
            buttonText: "Start Free",
            highlight: false
        },
        {
            title: "Tailor Basic",
            price: "₹99",
            period: "per month",
            features: [
                { text: "10 free designs / month", included: true },
                { text: "₹5 per extra design", included: true },
                { text: "Unlimited cloth uploads", included: true },
                { text: "Face personalization", included: true },
                { text: "Basic support", included: true }
            ],
            buttonText: "Subscribe Now",
            highlight: true,
            badge: "Most Popular"
        },
        {
            title: "Tailor Pro",
            price: "₹199",
            period: "per month",
            features: [
                { text: "Unlimited designs", included: true },
                { text: "High quality HD renders", included: true },
                { text: "Bridal/Designer templates", included: true },
                { text: "Jewelry/Makeup styling", included: true },
                { text: "Priority speed", included: true }
            ],
            buttonText: "Go Pro",
            highlight: false
        }
    ];

    return (
        <section id="pricing" className="pricing">
            <div className="container">
                <h2 className="section-title">Simple, Tailor-Friendly Pricing</h2>
                <div className="pricing-grid">
                    {plans.map((plan, index) => (
                        <div key={index} className={`pricing-card ${plan.highlight ? 'highlight' : ''}`}>
                            {plan.badge && <div className="pricing-badge">{plan.badge}</div>}
                            <h3 className="plan-title">{plan.title}</h3>
                            <div className="plan-price">
                                <span className="currency">{plan.price}</span>
                                <span className="period">/{plan.period}</span>
                            </div>
                            <ul className="plan-features">
                                {plan.features.map((feature, idx) => (
                                    <li key={idx} className={`feature-item ${!feature.included ? 'disabled' : ''}`}>
                                        {feature.included ? <Check size={18} className="check-icon" /> : <X size={18} className="x-icon" />}
                                        {feature.text}
                                    </li>
                                ))}
                            </ul>
                            <button className={`btn btn--full ${plan.highlight ? 'btn--primary' : 'btn--outline'}`}>
                                {plan.buttonText}
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pricing;
