import Header from './components/Header';
import Hero from './components/Hero';
import FloatingAtelier from './components/FloatingAtelier';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import Pricing from './components/Pricing';
import DemoGallery from './components/DemoGallery';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';
import ResultsView from './components/ResultsView';
import { useState } from 'react';
import './App.css';

function App() {
  // Simple state-based routing for this demo
  const [currentView, setCurrentView] = useState<'home' | 'results'>('home');
  const [resultsData, setResultsData] = useState<{ clothImg: string, faceImg: string, clothColor: string, style: string, mode: 'free' | 'premium', apiKey: string } | null>(null);

  const handleShowResults = (data: { clothImg: string, faceImg: string, clothColor: string, style: string, mode: 'free' | 'premium', apiKey: string }) => {
    setResultsData(data);
    setCurrentView('results');
    window.scrollTo(0, 0);
  };

  if (currentView === 'results' && resultsData) {
    return (
      <>
        <FloatingAtelier />
        <ResultsView
          clothImage={resultsData.clothImg}
          faceImage={resultsData.faceImg}
          clothColor={resultsData.clothColor}
          selectedStyle={resultsData.style}
          mode={resultsData.mode}
          apiKey={resultsData.apiKey}
          onBack={() => setCurrentView('home')}
        />
      </>
    );
  }

  return (
    <div className="app-container">
      <FloatingAtelier />
      <Header />
      <main>
        <Hero onTryOn={handleShowResults} />
        <HowItWorks />
        <Features />
        <Pricing />
        <DemoGallery />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
