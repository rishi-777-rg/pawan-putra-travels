import React from 'react';
import { Compass, Phone, Mail, MapPin, ExternalLink, Calendar, ShieldCheck } from 'lucide-react';
import { Language } from '../types';

const pawanPutraLogo = "/src/assets/images/pawan_putra_logo_1782302918197.jpg";

interface FooterProps {
  language: Language;
  setCurrentScreen: (screen: string) => void;
}

export default function Footer({ language, setCurrentScreen }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="app-footer" className="bg-stone-950 text-stone-300 border-t border-orange-500/20 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-stone-800 pb-12 mb-8">
          {/* Column 1: Brand Intro & 25 years credential */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center space-x-3">
              <div className="relative h-10 w-10 overflow-hidden rounded-full border border-stone-800 bg-stone-900 shrink-0">
                <img 
                  src={pawanPutraLogo} 
                  alt="Pawan Putra Travels Logo" 
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                {language === 'hi' ? 'पवन पुत्र ट्रैवल्स' : 'Pawan Putra Travels'}
              </span>
            </div>

            <p className="text-stone-400 text-sm leading-relaxed max-w-sm">
              {language === 'hi' 
                ? 'जबलपुर (मध्य प्रदेश) का सर्वाधिक विश्वसनीय तीर्थ यात्रा मार्गदर्शक। श्री जितेन्द्र भैया के 25 वर्षों के समृद्ध आध्यात्मिक अनुभव के साथ आपकी यात्रा को सुरक्षित एवं आनंदमय बनाते हैं।'
                : 'Jabalpur\'s most trusted spiritual travel guide. With over 25 years of experience led by Shri Jitendra Bhaiya, we secure your devotional journeys with absolute care and comfort.'}
            </p>

            <div className="flex items-center space-x-2 text-xs font-semibold text-amber-500 bg-orange-950/40 px-3.5 py-1.5 rounded-lg border border-orange-950 w-fit">
              <ShieldCheck className="h-4 w-4" />
              <span>{language === 'hi' ? '25 वर्षों की अटूट विश्वसनीयता' : '25 Years of Unbroken Trust'}</span>
            </div>
          </div>

          {/* Column 2: Quick Links Navigation */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest border-l-2 border-orange-500 pl-3">
              {language === 'hi' ? 'त्वरित लिंक' : 'Quick Navigation'}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button 
                  onClick={() => setCurrentScreen('home')}
                  className="hover:text-orange-400 transition-colors cursor-pointer text-left"
                >
                  {language === 'hi' ? 'मुख्य पृष्ठ (Home)' : 'Home Page'}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentScreen('packages')}
                  className="hover:text-orange-400 transition-colors cursor-pointer text-left"
                >
                  {language === 'hi' ? 'यात्रा पैकेज (Packages)' : 'Tour Packages'}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentScreen('contact')}
                  className="hover:text-orange-400 transition-colors cursor-pointer text-left"
                >
                  {language === 'hi' ? 'संपर्क एवं बुकिंग (Booking)' : 'Contact & Booking'}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentScreen('admin')}
                  className="hover:text-orange-400 transition-colors cursor-pointer text-left"
                >
                  {language === 'hi' ? 'प्रशासक पोर्टल (Admin)' : 'Admin Dashboard'}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact details & Head office */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest border-l-2 border-orange-500 pl-3">
              {language === 'hi' ? 'कार्यालय एवं संपर्क' : 'Office & Inquiries'}
            </h4>
            
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-orange-500 shrink-0 mt-0.5" />
                <span className="text-stone-300">
                  {language === 'hi' 
                    ? 'जबलपुर, मध्य प्रदेश, भारत' 
                    : 'Jabalpur, Madhya Pradesh, India'}
                </span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-orange-500 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-stone-500 text-[10px] uppercase font-bold">{language === 'hi' ? 'श्री जितेन्द्र भैया (संचालक)' : 'Shri Jitendra Bhaiya'}</span>
                  <div className="font-semibold text-white mt-0.5 space-y-1">
                    <a href="tel:6263461135" className="block hover:text-orange-400 font-sans">+91 6263461135</a>
                    <a href="tel:9399915405" className="block hover:text-orange-400 font-sans">+91 9399915405</a>
                  </div>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Calendar className="h-5 w-5 text-orange-500 shrink-0 mt-0.5" />
                <span className="text-stone-300">
                  {language === 'hi' ? 'प्रातः 8 AM से रात्रि 9 PM उपलब्ध' : 'Available 8 AM to 9 PM Daily'}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom copyright notes */}
        <div className="flex flex-col md:flex-row items-center justify-between text-xs text-stone-500 space-y-4 md:space-y-0 pt-6 border-t border-stone-900/60 mt-4">
          <div className="text-center md:text-left">
            &copy; {currentYear} पवन पुत्र ट्रैवल्स जबलपुर. सर्वाधिकार सुरक्षित।
          </div>
          <div className="flex items-center space-x-4 font-semibold text-stone-400">
            <span>{language === 'hi' ? 'जय श्री राम' : 'Jai Shri Ram'}</span>
            <span>•</span>
            <span>{language === 'hi' ? 'मध्य प्रदेश पर्यटन' : 'MP Tourism'}</span>
          </div>
        </div>

        {/* Professional Developer Credits Panel */}
        <div id="developer-credits-panel" className="mt-8 pt-6 border-t border-stone-900/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left bg-stone-950/60 p-5 rounded-2xl border border-stone-900/40 shadow-inner">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest block">
              {language === 'hi' ? 'वेबसाइट निर्माण एवं तकनीकी सहयोग' : 'Website Development & Design'}
            </span>
            <div className="text-sm font-extrabold text-stone-100 flex flex-col sm:flex-row sm:items-center gap-1.5 justify-center sm:justify-start">
              <span>{language === 'hi' ? 'ऋषि गुप्ता' : 'Rishi Gupta'}</span>
              <span className="hidden sm:inline text-stone-600">•</span>
              <span className="text-stone-400 font-medium text-xs">
                {language === 'hi' ? 'संस्थापक — देवक्राफ्ट वेब सॉल्यूशंस' : 'Founder — DevCraft Web Solutions'}
              </span>
            </div>
            <p className="text-xs text-stone-500 font-medium">
              {language === 'hi' 
                ? 'व्यावसायिक स्तर की उच्च गुणवत्ता वाली वेबसाइट, मोबाइल ऐप्स एवं डिजिटल समाधान।' 
                : 'Enterprise-grade custom business portals, interactive layouts & bespoke digital experiences.'}
            </p>
          </div>

          <div className="shrink-0 flex items-center justify-center sm:justify-end">
            <a
              href="https://wa.me/919343595630?text=Hello%20Rishi,%20I%20saw%20your%20exceptional%20work%20on%20Pawan%20Putra%20Travels%20website%20and%20would%20like%20to%20discuss%20a%20project!"
              target="_blank"
              rel="noopener noreferrer"
              id="developer-whatsapp-btn"
              className="inline-flex items-center space-x-2.5 px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-emerald-950/20 hover:shadow-emerald-500/20 transform hover:-translate-y-0.5 transition-all duration-200 cursor-pointer font-sans"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-200 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
              </span>
              <span>{language === 'hi' ? 'ऋषि गुप्ता से संपर्क करें (व्हाट्सएप)' : 'Hire Rishi (WhatsApp)'}</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
