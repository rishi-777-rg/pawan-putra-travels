import React, { useState } from 'react';
import { Compass, Menu, X, Phone, Globe, Lock, ShieldAlert } from 'lucide-react';
import { Language } from '../types';

const pawanPutraLogo = "/src/assets/images/pawan_putra_logo_1782302918197.jpg";

interface HeaderProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  currentScreen: string;
  setCurrentScreen: (screen: string) => void;
  isAdminLoggedIn: boolean;
  onLogout: () => void;
}

export default function Header({
  language,
  setLanguage,
  currentScreen,
  setCurrentScreen,
  isAdminLoggedIn,
  onLogout
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', hi: 'मुख्य पृष्ठ', en: 'Home' },
    { id: 'packages', hi: 'यात्रा पैकेज', en: 'Tour Packages' },
    { id: 'contact', hi: 'संपर्क एवं बुकिंग', en: 'Contact & Booking' },
    { id: 'admin', hi: 'प्रशासक पैनल', en: 'Admin Portal' }
  ];

  const handleNavClick = (screenId: string) => {
    setCurrentScreen(screenId);
    setMobileMenuOpen(false);
  };

  return (
    <header id="app-header" className="sticky top-0 z-50 bg-[#FDFCF0]/95 backdrop-blur-md shadow-sm border-b-2 border-orange-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo Section */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="relative h-14 w-14 overflow-hidden rounded-full border border-slate-200 shadow-sm bg-white shrink-0 group-hover:scale-105 transition-transform duration-300 flex items-center justify-center">
              <img 
                src={pawanPutraLogo} 
                alt="Pawan Putra Travels Logo" 
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-orange-700 font-sans">
                {language === 'hi' ? 'पवन पुत्र ट्रैवल्स' : 'Pawan Putra Travels'}
              </h1>
              <p className="text-[10px] sm:text-xs text-gray-500 font-medium tracking-wider">
                {language === 'hi' ? '25 वर्षों का आध्यात्मिक अनुभव' : '25 Years of Spiritual Experience'}
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = currentScreen === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-orange-50 text-orange-700 border border-slate-200 shadow-sm'
                      : 'text-gray-600 hover:bg-orange-50/50 hover:text-orange-700'
                  }`}
                >
                  {language === 'hi' ? item.hi : item.en}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Language & Action buttons */}
          <div className="hidden md:flex items-center space-x-3">
            {/* Language Selector Toggle */}
            <button
              id="lang-toggle-desktop"
              onClick={() => setLanguage(language === 'hi' ? 'en' : 'hi')}
              className="flex items-center space-x-1 px-3 py-1.5 border border-slate-200 bg-white rounded-lg text-xs font-semibold text-gray-700 hover:bg-orange-50 hover:border-orange-300 transition-all duration-200 shadow-sm"
              title={language === 'hi' ? 'English में बदलें' : 'हिंदी में बदलें'}
            >
              <Globe className="h-4 w-4 text-orange-600" />
              <span>{language === 'hi' ? 'English' : 'हिंदी (Hindi)'}</span>
            </button>

            {/* Admin State Indicator */}
            {isAdminLoggedIn && (
              <button
                onClick={onLogout}
                className="px-3 py-1.5 bg-red-50 text-red-600 border border-red-200 rounded-lg text-xs font-medium hover:bg-red-100 transition-colors"
              >
                {language === 'hi' ? 'लॉगआउट' : 'Logout'}
              </button>
            )}

            {/* Call / WhatsApp CTA */}
            <a
              id="whatsapp-cta-header"
              href="https://wa.me/916263461135?text=जय%20श्री%20राम,%20मैं%20पवन%20पुत्र%20ट्रैवल्स%20से%20यात्रा%20बुकिंग%20के%20संबंध%20में%20जानकारी%20चाहता/चाहती%20हूँ।"
              target="_blank"
              referrerPolicy="no-referrer"
              className="inline-flex items-center space-x-2 px-4 py-2.5 bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold rounded-xl shadow-md hover:shadow-lg shadow-orange-500/20 transform hover:-translate-y-0.5 transition-all duration-200"
            >
              <Phone className="h-4 w-4 animate-bounce" />
              <span>{language === 'hi' ? 'बुकिंग हेतु संपर्क' : 'Book on WhatsApp'}</span>
            </a>
          </div>

          {/* Mobile controls (Language Toggle + Menu trigger) */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              id="lang-toggle-mobile"
              onClick={() => setLanguage(language === 'hi' ? 'en' : 'hi')}
              className="p-2 border border-slate-200 bg-white rounded-lg text-gray-700 hover:bg-orange-50 hover:border-orange-300 transition-all duration-200 shadow-sm"
            >
              <Globe className="h-4 w-4 text-orange-600" />
            </button>

            <button
              id="mobile-menu-trigger"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-600 hover:bg-orange-50 hover:text-orange-700 focus:outline-none"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation Menu */}
      {mobileMenuOpen && (
        <div id="mobile-nav-drawer" className="md:hidden bg-[#FDFCF0] border-b border-orange-200 animate-in slide-in-from-top duration-300">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {navItems.map((item) => {
              const isActive = currentScreen === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-base font-semibold transition-all ${
                    isActive
                      ? 'bg-orange-50 text-orange-700 border border-slate-200 shadow-sm'
                      : 'text-gray-600 hover:bg-orange-50/50 hover:text-orange-700'
                  }`}
                >
                  {language === 'hi' ? item.hi : item.en}
                </button>
              );
            })}

            {isAdminLoggedIn && (
              <button
                onClick={() => {
                  onLogout();
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl text-base font-medium"
              >
                {language === 'hi' ? 'लॉगआउट (Logout)' : 'Logout'}
              </button>
            )}

            <div className="pt-4 pb-2 px-4 border-t border-slate-200 flex flex-col space-y-3">
              <div className="text-xs text-gray-500 font-medium">
                {language === 'hi' ? 'संपर्क सूत्र:' : 'Contact Numbers:'}
                <div className="font-semibold text-gray-800 text-sm mt-0.5">
                  +91 6263461135, 9399915405
                </div>
              </div>
              
              <a
                href="https://wa.me/916263461135"
                target="_blank"
                referrerPolicy="no-referrer"
                className="flex items-center justify-center space-x-2 w-full py-3 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-xl shadow-md transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span>{language === 'hi' ? 'व्हाट्सएप बुकिंग' : 'WhatsApp Booking'}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
