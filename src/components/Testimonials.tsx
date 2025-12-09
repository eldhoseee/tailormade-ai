import { Star } from 'lucide-react';
import './Testimonials.css';

const Testimonials = () => {
    const reviews = [
        {
            text: "My customers decide in 2 minutes now. No confusion. It saves me hours of explaining.",
            author: "Asha Tailors",
            location: "Mumbai"
        },
        {
            text: "I doubled my orders using TailorMade. The visualization quality is fantastic.",
            author: "Sree Boutique",
            location: "Chennai"
        },
        {
            text: "The face try-on feature is unbelievable. Customers fall in love with the look instantly.",
            author: "Royal Stitches",
            location: "Delhi"
        }
    ];

    return (
        <section id="testimonials" className="testimonials">
            <div className="container">
                <h2 className="section-title">Loved by Tailors Across India</h2>
                <div className="testimonials-grid">
                    {reviews.map((review, index) => (
                        <div key={index} className="review-card">
                            <div className="stars">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={16} fill="#D4AF37" color="#D4AF37" />
                                ))}
                            </div>
                            <p className="review-text">"{review.text}"</p>
                            <div className="review-author">
                                <span className="author-name">{review.author}</span>
                                <span className="author-location">{review.location}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
