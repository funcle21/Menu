import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero = ({ scrollToSection }) => {
  return (
    <section 
      id="hero" 
      className="relative min-h-[70vh] flex items-center justify-center overflow-hidden" 
      style={{ 
        background: 'linear-gradient(180deg, #FAFAF9 0%, rgba(52, 199, 89, 0.03) 100%)', 
        paddingTop: 'max(120px, 15vh)', 
        paddingBottom: '96px' 
      }}
    >
      {/* Subtle background elements */}
      <div className="absolute top-20 right-10 text-6xl opacity-10 animate-fade-in">🥗</div>
      <div className="absolute bottom-20 left-10 text-5xl opacity-10 animate-fade-in stagger-1">🍊</div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-8 sm:px-12 text-center">
        {/* Heading */}
        <h1 
          className="animate-slide-up mb-8" 
          style={{
            fontSize: 'clamp(48px, 10vw, 72px)',
            fontWeight: '600',
            letterSpacing: '-0.02em',
            lineHeight: '0.95',
            color: '#1D1D1F'
          }}
        >
          Your Perfect<br/>
          <span style={{ color: '#34C759' }}>Kenyan</span> Diet Plan
        </h1>

        {/* Subheading */}
        <p 
          className="text-lg md:text-xl mb-12 max-w-2xl mx-auto animate-slide-up stagger-1" 
          style={{
            color: '#86868B',
            lineHeight: '1.5',
            fontSize: '19px'
          }}
        >
          A month of delicious, balanced meals featuring locally available ingredients
          and traditional flavors
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16 animate-scale-in stagger-2">
          <button
            onClick={() => scrollToSection('menu')}
            className="px-8 py-4 rounded-xl font-medium text-lg transition-all duration-300 hover:scale-105 active:scale-95"
            style={{
              backgroundColor: '#007AFF',
              color: 'white',
              boxShadow: '0 4px 12px rgba(0, 122, 255, 0.3)',
              minHeight: '44px',
              minWidth: '44px'
            }}
          >
            View Menu
          </button>
          <button
            onClick={() => scrollToSection('nutrition')}
            className="px-8 py-4 rounded-xl font-medium text-lg transition-all duration-300 hover:bg-opacity-80 active:scale-95"
            style={{
              backgroundColor: '#F5F5F7',
              color: '#1D1D1F',
              minHeight: '44px',
              minWidth: '44px'
            }}
          >
            Nutrition Info
          </button>
        </div>

        {/* Scroll Indicator */}
        <div className="animate-fade-in stagger-3">
          <button
            onClick={() => scrollToSection('menu')}
            className="inline-flex flex-col items-center transition-colors duration-300"
            style={{ color: '#86868B' }}
            aria-label="Scroll to menu"
          >
            <span className="text-sm mb-2">Explore</span>
            <ChevronDown className="animate-bounce" size={24} style={{ color: '#34C759' }} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
