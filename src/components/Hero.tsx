import React from 'react';
import { Award, Users, MapPin, Compass, ArrowRight } from 'lucide-react';
import { Language } from '../types';

const pawanPutraLogo = "/src/assets/images/pawan_putra_logo_1782302918197.jpg";

interface HeroProps {
  language: Language;
  onExplorePackages: () => void;
  onBookNow: () => void;
}

export default function Hero({ language, onExplorePackages, onBookNow }: HeroProps) {
  return (
    <div id="hero-section" className="relative bg-stone-900 overflow-hidden">
      {/* Dramatic Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=2070&auto=format&fit=crop"
          alt="Sacred Mountains Pilgrimage"
          className="w-full h-full object-cover object-center opacity-40 scale-105 animate-[pulse_8s_infinite_alternate]"
          referrerPolicy="no-referrer"
        />
        {/* Divine Gradient Mask: Saffron to Dark Crimson to Charcoal Slate */}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/80 to-orange-950/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/90 via-stone-900/60 to-transparent" />
      </div>

      {/* Hero Content Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 sm:pt-32 sm:pb-28 lg:pt-40 lg:pb-36">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8 space-y-8">
            {/* Spiritual Accent Label */}
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-orange-600/30 to-amber-500/30 border border-orange-500/40 px-4 py-1.5 rounded-full backdrop-blur-md">
              <span className="flex h-2 w-2 rounded-full bg-orange-500 animate-ping" />
              <span className="text-xs sm:text-sm font-semibold tracking-wide text-orange-300 font-sans uppercase">
                {language === 'hi' ? 'श्री पवन पुत्र ट्रैवल्स जबलपुर' : 'Shri Pawan Putra Travels Jabalpur'}
              </span>
            </div>

            {/* Majestic Bold Headline */}
            <div className="space-y-4">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                {language === 'hi' ? (
                  <>
                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-amber-200">
                      पवित्र यात्राएं,
                    </span>
                    <span className="block mt-1">अविस्मरणीय अनुभव</span>
                  </>
                ) : (
                  <>
                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-amber-200">
                      Sacred Pilgrimages,
                    </span>
                    <span className="block mt-1">Unforgettable Experiences</span>
                  </>
                )}
              </h2>
              
              {/* Trusted guide mention - 25 Years spiritual journey experience of Shri Jitendra Bhaiya */}
              <p className="text-base sm:text-lg lg:text-xl text-stone-300 max-w-2xl leading-relaxed font-light">
                {language === 'hi' ? (
                  <>
                    <strong className="text-amber-400 font-semibold">श्री जितेन्द्र भैया</strong> के कुशल मार्गदर्शन में पिछले <strong className="text-orange-400 font-semibold">25 वर्षों</strong> से श्रद्धालुओं को देश के कोने-कोने के पवित्र ज्योतिर्लिंगों एवं देवस्थलों की सुरक्षित, आरामदायक व भक्तिमय यात्राएं कराने का सबसे विश्वसनीय माध्यम।
                  </>
                ) : (
                  <>
                    For over <strong className="text-amber-400 font-semibold">25 years</strong> under the trusted guidance of <strong className="text-orange-400 font-semibold">Shri Jitendra Bhaiya</strong>, guiding countless devotees on peaceful, secure, and deeply spiritual journeys to holy shrines and sacred Jyotirlingas.
                  </>
                )}
              </p>
            </div>

            {/* Call to Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                id="explore-packages-btn"
                onClick={onExplorePackages}
                className="inline-flex items-center justify-center space-x-3 px-8 py-4 bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white font-bold text-base rounded-2xl shadow-xl shadow-orange-950/40 hover:shadow-orange-900/30 transform hover:-translate-y-0.5 transition-all duration-200"
              >
                <Compass className="h-5 w-5" />
                <span>{language === 'hi' ? 'यात्रा पैकेज देखें' : 'Explore Packages'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              
              <button
                id="book-now-btn"
                onClick={onBookNow}
                className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-stone-900/80 border border-stone-700 hover:bg-stone-800 text-white font-semibold text-base rounded-2xl backdrop-blur-md transition-all duration-200"
              >
                <span>{language === 'hi' ? 'बुकिंग हेतु आवेदन' : 'Apply for Booking'}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Custom Animated Emblem Logo */}
          <div className="hidden lg:col-span-4 lg:flex justify-center items-center">
            <div className="relative h-80 w-80 rounded-full border-4 border-orange-500/30 p-2 shadow-2xl bg-white/5 backdrop-blur-sm transform hover:scale-105 transition-all duration-500 group">
              <div className="absolute inset-0 rounded-full bg-orange-500/10 animate-ping -z-10" />
              <img 
                src={pawanPutraLogo} 
                alt="Pawan Putra Travels Logo" 
                className="h-full w-full object-cover rounded-full shadow-inner border-2 border-orange-500"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>

        {/* Experience banner note */}
        <div className="mt-16 sm:mt-20 border-t border-stone-800/80 pt-10">
          <p className="text-amber-400 text-xs sm:text-sm font-semibold tracking-widest uppercase text-center lg:text-left mb-6">
            {language === 'hi' ? '● हमारा आध्यात्मिक यात्रा अनुभव ●' : '● Our Sacred Journey Experience ●'}
          </p>
          
          {/* Stats Bar Container */}
          <div 
            id="stats-bar" 
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto lg:mx-0 bg-stone-950/85 backdrop-blur-md border border-orange-500/20 p-6 rounded-3xl shadow-2xl"
          >
            <div className="flex items-center space-x-4 px-4 py-2 border-b sm:border-b-0 sm:border-r border-stone-800 last:border-0">
              <div className="bg-orange-500/10 p-3 rounded-2xl border border-orange-500/20">
                <Award className="h-6 w-6 text-orange-400" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white font-sans">25+</div>
                <div className="text-xs sm:text-sm text-stone-400 font-medium mt-0.5">
                  {language === 'hi' ? 'वर्षों का अनुभव' : 'Years Experience'}
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4 px-4 py-2 border-b sm:border-b-0 sm:border-r border-stone-800 last:border-0">
              <div className="bg-amber-500/10 p-3 rounded-2xl border border-amber-500/20">
                <Users className="h-6 w-6 text-amber-400" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white font-sans">10,000+</div>
                <div className="text-xs sm:text-sm text-stone-400 font-medium mt-0.5">
                  {language === 'hi' ? 'संतुष्ट तीर्थयात्री' : 'Happy Travellers'}
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4 px-4 py-2 last:border-0">
              <div className="bg-orange-500/10 p-3 rounded-2xl border border-orange-500/20">
                <MapPin className="h-6 w-6 text-orange-400" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white font-sans">50+</div>
                <div className="text-xs sm:text-sm text-stone-400 font-medium mt-0.5">
                  {language === 'hi' ? 'पवित्र तीर्थ स्थल' : 'Pilgrimage Sites'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
