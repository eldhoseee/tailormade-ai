import { useState } from 'react';
import './DemoGallery.css';

const DemoGallery = () => {
    const demos = [
        {
            clothType: "Silk Saree",
            description: "Traditional Kanjeevaram with golden border"
        },
        {
            clothType: "Cotton Kurti",
            description: "Modern floral print block design"
        },
        {
            clothType: "Party Gown",
            description: "Velvet fabric with sequence work"
        }
    ];

    const [activeDemo, setActiveDemo] = useState(0);

    return (
        <section id="demo" className="demo-gallery">
            <div className="container">
                <h2 className="section-title">See the Magic</h2>
                <p className="section-subtitle">Real results from real tailors</p>

                <div className="demo-display">
                    <div className="demo-controls">
                        {demos.map((demo, index) => (
                            <button
                                key={index}
                                className={`demo-pill ${activeDemo === index ? 'active' : ''}`}
                                onClick={() => setActiveDemo(index)}
                            >
                                {demo.clothType}
                            </button>
                        ))}
                    </div>

                    <div className="demo-stage">
                        <div className="demo-card">
                            <div className="demo-image-placeholder cloth-bg">
                                <span>Input Cloth Photo</span>
                            </div>
                            <div className="demo-label">Cloth</div>
                        </div>

                        <div className="demo-arrow">➜</div>

                        <div className="demo-card">
                            <div className="demo-image-placeholder result-bg">
                                <span>Generated Outfit on Customer</span>
                            </div>
                            <div className="demo-label">TailorMade AI Result</div>
                        </div>
                    </div>

                    <p className="demo-text">{demos[activeDemo].description}</p>
                </div>
            </div>
        </section>
    );
};

export default DemoGallery;
