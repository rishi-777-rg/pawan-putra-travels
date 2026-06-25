import React, { useState, useEffect } from 'react';
import { 
  Compass, MapPin, Award, ShieldCheck, Users, 
  Calendar, CheckCircle2, ChevronRight, Bus, Landmark 
} from 'lucide-react';

import { TourPackage, Vehicle, Enquiry, Language } from './types';
import { INITIAL_PACKAGES, INITIAL_VEHICLES, INITIAL_ENQUIRIES } from './data';

import Header from './components/Header';
import Hero from './components/Hero';
import PackageCard from './components/PackageCard';
import PackageDetailPopup from './components/PackageDetailPopup';
import ContactForm from './components/ContactForm';
import AdminDashboard from './components/AdminDashboard';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Footer from './components/Footer';

export default function App() {
  // --- 1. Bilingual Language State ---
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('ppt_lang');
    return (saved as Language) || 'hi';
  });

  useEffect(() => {
    localStorage.setItem('ppt_lang', language);
  }, [language]);

  // --- 2. Screen Navigation Routing ---
  const [currentScreen, setCurrentScreen] = useState<string>('home');

  // --- 3. Data Persistence (Packages, Vehicles, Enquiries, Owner Details) ---
  const [packages, setPackages] = useState<TourPackage[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [ownerPhoto, setOwnerPhoto] = useState<string>('/src/assets/images/jitendra_bhaiya.jpg');
  const [ownerNameHi, setOwnerNameHi] = useState<string>('श्री जितेन्द्र भैया');
  const [ownerNameEn, setOwnerNameEn] = useState<string>('Shri Jitendra Bhaiya');

  useEffect(() => {
    // Load Owner Details from LocalStorage
    const savedOwnerPhoto = localStorage.getItem('ppt_owner_photo');
    if (savedOwnerPhoto) setOwnerPhoto(savedOwnerPhoto);

    const savedOwnerNameHi = localStorage.getItem('ppt_owner_name_hi');
    if (savedOwnerNameHi) setOwnerNameHi(savedOwnerNameHi);

    const savedOwnerNameEn = localStorage.getItem('ppt_owner_name_en');
    if (savedOwnerNameEn) setOwnerNameEn(savedOwnerNameEn);

    // Initialize & sync Tour Packages
    const savedPkgs = localStorage.getItem('ppt_packages');
    if (savedPkgs) {
      setPackages(JSON.parse(savedPkgs));
    } else {
      localStorage.setItem('ppt_packages', JSON.stringify(INITIAL_PACKAGES));
      setPackages(INITIAL_PACKAGES);
    }

    // Initialize & sync Vehicles
    const savedVehicles = localStorage.getItem('ppt_vehicles');
    if (savedVehicles) {
      setVehicles(JSON.parse(savedVehicles));
    } else {
      localStorage.setItem('ppt_vehicles', JSON.stringify(INITIAL_VEHICLES));
      setVehicles(INITIAL_VEHICLES);
    }

    // Initialize & sync Enquiries
    const savedEnqs = localStorage.getItem('ppt_enquiries');
    if (savedEnqs) {
      setEnquiries(JSON.parse(savedEnqs));
    } else {
      localStorage.setItem('ppt_enquiries', JSON.stringify(INITIAL_ENQUIRIES));
      setEnquiries(INITIAL_ENQUIRIES);
    }
  }, []);

  // Sync state helpers to update state + localStorage in real time
  const savePackages = (newPkgs: TourPackage[]) => {
    setPackages(newPkgs);
    localStorage.setItem('ppt_packages', JSON.stringify(newPkgs));
  };

  const saveVehicles = (newVehs: Vehicle[]) => {
    setVehicles(newVehs);
    localStorage.setItem('ppt_vehicles', JSON.stringify(newVehs));
  };

  const saveEnquiries = (newEnqs: Enquiry[]) => {
    setEnquiries(newEnqs);
    localStorage.setItem('ppt_enquiries', JSON.stringify(newEnqs));
  };

  const saveOwnerDetails = (photo: string, nameHi: string, nameEn: string) => {
    setOwnerPhoto(photo);
    setOwnerNameHi(nameHi);
    setOwnerNameEn(nameEn);
    localStorage.setItem('ppt_owner_photo', photo);
    localStorage.setItem('ppt_owner_name_hi', nameHi);
    localStorage.setItem('ppt_owner_name_en', nameEn);
  };

  // --- 4. Package Handlers ---
  const [selectedPackage, setSelectedPackage] = useState<TourPackage | null>(null);
  const [selectedPackageForBooking, setSelectedPackageForBooking] = useState<TourPackage | null>(null);

  const handleAddPackage = (newPkg: TourPackage) => {
    savePackages([newPkg, ...packages]);
  };

  const handleEditPackage = (updatedPkg: TourPackage) => {
    const updated = packages.map(p => p.id === updatedPkg.id ? updatedPkg : p);
    savePackages(updated);
  };

  const handleDeletePackage = (id: string) => {
    if (window.confirm(language === 'hi' ? 'क्या आप सचमुच इस पैकेज को हटाना चाहते हैं?' : 'Are you sure you want to delete this tour?')) {
      const filtered = packages.filter(p => p.id !== id);
      savePackages(filtered);
    }
  };

  // --- 5. Vehicle Handlers ---
  const handleAddVehicle = (newVeh: Vehicle) => {
    saveVehicles([newVeh, ...vehicles]);
  };

  const handleDeleteVehicle = (id: string) => {
    if (window.confirm(language === 'hi' ? 'क्या आप इस वाहन को बेड़े से हटाना चाहते हैं?' : 'Remove this vehicle from fleet?')) {
      const filtered = vehicles.filter(v => v.id !== id);
      saveVehicles(filtered);
    }
  };

  // --- 6. Enquiry Handlers ---
  const handleAddEnquiry = (newEnq: Enquiry) => {
    saveEnquiries([newEnq, ...enquiries]);
  };

  const handleUpdateEnquiryStatus = (id: string, status: 'Pending' | 'Contacted' | 'Cancelled') => {
    const updated = enquiries.map(e => e.id === id ? { ...e, status } : e);
    saveEnquiries(updated);
  };

  const handleDeleteEnquiry = (id: string) => {
    if (window.confirm(language === 'hi' ? 'क्या आप इस रिकॉर्ड को हटाना चाहते हैं?' : 'Delete this enquiry?')) {
      const filtered = enquiries.filter(e => e.id !== id);
      saveEnquiries(filtered);
    }
  };

  // --- 7. Admin Session Authentication ---
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() => {
    return localStorage.getItem('ppt_admin_session') === 'true';
  });

  const handleAdminLogin = () => {
    setIsAdminLoggedIn(true);
    localStorage.setItem('ppt_admin_session', 'true');
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    localStorage.removeItem('ppt_admin_session');
  };

  // --- 8. Quick Actions ---
  const handleBookNowTrigger = (pkg: TourPackage) => {
    setSelectedPackageForBooking(pkg);
    setCurrentScreen('contact');
    // Scroll to form area smoothly
    setTimeout(() => {
      document.getElementById('contact-booking-form-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleWhatsAppBookingDirect = (pkg: TourPackage) => {
    const waText = language === 'hi' 
      ? `जय श्री राम भैया, मैं पवन पुत्र ट्रैवल्स से *"${pkg.nameHi}"* यात्रा बुकिंग के संबंध में बातचीत करना चाहता/चाहती हूँ। प्रस्थान तिथि: ${pkg.departureDate}।`
      : `Jai Shri Ram, I would like to book a seat for the *"${pkg.nameEn}"* starting on ${pkg.departureDate} with Pawan Putra Travels.`;
    
    window.open(`https://wa.me/916263461135?text=${encodeURIComponent(waText)}`, '_blank', 'noreferrer');
  };

  return (
    <div id="app-root-layout" className="min-h-screen bg-[#FDFCF0] text-gray-800 flex flex-col justify-between selection:bg-orange-100 selection:text-orange-900">
      
      {/* 1. Header/Navigation */}
      <Header 
        language={language}
        setLanguage={setLanguage}
        currentScreen={currentScreen}
        setCurrentScreen={setCurrentScreen}
        isAdminLoggedIn={isAdminLoggedIn}
        onLogout={handleAdminLogout}
      />

      {/* 2. Page Render Router */}
      <main className="flex-grow">
        
        {/* --- SCREEN 1: HOME PAGE --- */}
        {currentScreen === 'home' && (
          <div id="home-screen" className="space-y-20 pb-20 animate-fade-in">
            {/* Majestic Hero Banner & Stats Bar */}
            <Hero 
              language={language} 
              onExplorePackages={() => setCurrentScreen('packages')}
              onBookNow={() => {
                setSelectedPackageForBooking(null);
                setCurrentScreen('contact');
              }}
            />

            {/* Shri Jitendra Bhaiya Profile Feature Section */}
            <section id="jitendra-bhaiya-about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-8 sm:p-12">
                <div className="lg:col-span-4 flex flex-col items-center">
                  <div className="relative h-64 w-64 rounded-full overflow-hidden border-4 border-amber-500 shadow-lg bg-orange-50 flex items-center justify-center group">
                    <img 
                      src={ownerPhoto} 
                      alt={language === 'hi' ? ownerNameHi : ownerNameEn} 
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-orange-950/20 to-transparent" />
                  </div>
                  <div className="text-center mt-5">
                    <h3 className="text-xl font-bold text-gray-900">{language === 'hi' ? ownerNameHi : ownerNameEn}</h3>
                    <p className="text-xs text-orange-600 font-bold uppercase tracking-wider mt-1">
                      {language === 'hi' ? 'अनुभवी यात्रा मार्गदर्शक — जबलपुर' : 'Senior Pilgrimage Director — Jabalpur'}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-8 space-y-6">
                  <span className="text-xs font-extrabold tracking-widest text-orange-600 uppercase">
                    {language === 'hi' ? '25 साल का अटूट आध्यात्मिक विश्वास' : '25 Years of Divine Pilgrimages'}
                  </span>
                  
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-stone-900 leading-tight">
                    {language === 'hi' 
                      ? 'पवित्र तीर्थाटन का विश्वसनीय नाम - पवन पुत्र ट्रैवल्स' 
                      : 'Unifying Devotion & Safety - Pawan Putra Travels'}
                  </h3>

                  <p className="text-gray-600 leading-relaxed">
                    {language === 'hi' ? (
                      <>
                        अध्यात्म और धर्म की पावन भूमि भारत में तीर्थ यात्रा केवल घूमना नहीं, वरन आत्मा का परमात्मा से मिलन का साधन है। <strong>श्री जितेन्द्र भैया</strong> के सानिध्य में <strong>पवन पुत्र ट्रैवल्स जबलपुर</strong> पिछले 25 वर्षों से श्रद्धालुओं को अमरनाथ, चारधाम, दक्षिण भारत एवं पावन नर्मदा परिक्रमा की सुखद, पारिवारिक व सुरक्षित यात्राएं करा रहा है। हमारा संकल्प है कि हर यात्री को शुद्ध सात्विक भोजन, उत्तम आवास और पारिवारिक सुरक्षा का दिव्य अनुभव मिले।
                      </>
                    ) : (
                      <>
                        In the sacred land of India, a pilgrimage is not merely travel, but a spiritual unification of soul with the divine. Under the dedicated custody of <strong>Shri Jitendra Bhaiya</strong>, <strong>Pawan Putra Travels</strong> has facilitated secure, comfort-oriented, and homely devotional travels for more than 25 years. We take pride in ensuring Satvik food, top-tier accommodations, and strict compliance with medical/safety standards for senior citizens.
                      </>
                    )}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="h-5 w-5 text-orange-600 shrink-0 mt-0.5" />
                      <span className="text-sm font-semibold text-gray-700">
                        {language === 'hi' ? 'शुद्ध सात्विक शाकाहारी भोजन व्यवस्था' : 'Pure Satvik Vegetarian Meals'}
                      </span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="h-5 w-5 text-orange-600 shrink-0 mt-0.5" />
                      <span className="text-sm font-semibold text-gray-700">
                        {language === 'hi' ? 'आरामदायक एयर-सस्पेंशन स्लीपर बसें' : 'Comfortable Air-Suspension Sleeper Buses'}
                      </span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="h-5 w-5 text-orange-600 shrink-0 mt-0.5" />
                      <span className="text-sm font-semibold text-gray-700">
                        {language === 'hi' ? 'रात्रि विश्राम हेतु सुरक्षित धर्मशाला/हॉल' : 'Homely Shared Dharamshalas / Halls'}
                      </span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="h-5 w-5 text-orange-600 shrink-0 mt-0.5" />
                      <span className="text-sm font-semibold text-gray-700">
                        {language === 'hi' ? '24/7 समर्पित यात्रा गाइड मैनेजर' : ' समर्पित 24/7 Dedicated Journey Manager'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Featured Packages Promo area */}
            <section id="featured-packages-preview" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              <div className="flex flex-col sm:flex-row items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-bold tracking-widest text-orange-600 uppercase">
                    {language === 'hi' ? 'शीघ्र प्रस्थान' : 'Upcoming Departures'}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight mt-1">
                    {language === 'hi' ? 'प्रमुख पावन तीर्थ यात्राएं' : 'Featured Holy Pilgrimages'}
                  </h3>
                </div>
                <button
                  onClick={() => setCurrentScreen('packages')}
                  className="inline-flex items-center space-x-1 text-sm font-bold text-orange-600 hover:text-orange-700 hover:underline"
                >
                  <span>{language === 'hi' ? 'सभी पैकेज देखें' : 'View All Packages'}</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              {/* Grid showing first 4 packages */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {packages.slice(0, 4).map((pkg) => (
                  <PackageCard 
                    key={pkg.id} 
                    pack={pkg} 
                    language={language}
                    onSelect={(p) => setSelectedPackage(p)}
                    onBook={handleBookNowTrigger}
                  />
                ))}
              </div>
            </section>

            {/* Philosophy of Sadhna, Seva, Samarpan */}
            <section id="spiritual-philosophy" className="bg-stone-950 text-stone-300 py-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
                <div className="max-w-3xl mx-auto space-y-3">
                  <span className="text-amber-500 text-xs font-bold uppercase tracking-wider">
                    {language === 'hi' ? '● सेवा ही हमारा परम धर्म है ●' : '● Service is our ultimate religion ●'}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                    {language === 'hi' ? 'पवन पुत्र ट्रैवल्स का आध्यात्मिक संकल्प' : 'Our Divine Spiritual Intentions'}
                  </h3>
                  <p className="text-sm text-stone-400">
                    {language === 'hi' 
                      ? 'हम तीर्थयात्रियों को केवल गंतव्य तक नहीं ले जाते, वरन उनके संपूर्ण सफर को भक्ति रस में सराबोर करने का प्रयास करते हैं।' 
                      : 'We don\'t just commute pilgrims to their locations, we actively aim to soak their entire journey with holy divine melodies and ultimate convenience.'}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-5xl mx-auto">
                  <div className="bg-stone-900/60 p-8 rounded-2xl border border-stone-800">
                    <div className="h-12 w-12 bg-orange-600/10 text-orange-500 rounded-full flex items-center justify-center mx-auto mb-4 border border-orange-500/15">
                      <Landmark className="h-6 w-6" />
                    </div>
                    <h4 className="text-lg font-bold text-white mb-2">{language === 'hi' ? 'साधना (Sadhna)' : 'Devotional Harmony'}</h4>
                    <p className="text-xs text-stone-400 leading-relaxed">
                      {language === 'hi' 
                        ? 'पूरी यात्रा के दौरान सुबह-शाम भजनों और अध्यात्म से जुड़ा माहौल। यात्रियों को हर पल मानसिक शांति का आभास।' 
                        : 'Spiritual music, morning-evening prayers, and peace-inducing temple narratives during the tour.'}
                    </p>
                  </div>

                  <div className="bg-stone-900/60 p-8 rounded-2xl border border-stone-800">
                    <div className="h-12 w-12 bg-amber-600/10 text-amber-500 rounded-full flex items-center justify-center mx-auto mb-4 border border-amber-500/15">
                      <ShieldCheck className="h-6 w-6" />
                    </div>
                    <h4 className="text-lg font-bold text-white mb-2">{language === 'hi' ? 'सुरक्षा (Security)' : 'Absolute Safety'}</h4>
                    <p className="text-xs text-stone-400 leading-relaxed">
                      {language === 'hi' 
                        ? 'विशेष रूप से वृद्ध यात्रियों के स्वास्थ्य, सुरक्षा और सुलभता का अतिरिक्त ध्यान रखना ही हमारी विशेषता है।' 
                        : 'Dedicated support mechanisms for elder citizens, emergency first-aid setups, and verified lodging coordinates.'}
                    </p>
                  </div>

                  <div className="bg-stone-900/60 p-8 rounded-2xl border border-stone-800">
                    <div className="h-12 w-12 bg-orange-600/10 text-orange-500 rounded-full flex items-center justify-center mx-auto mb-4 border border-orange-500/15">
                      <Bus className="h-6 w-6" />
                    </div>
                    <h4 className="text-lg font-bold text-white mb-2">{language === 'hi' ? 'संतुष्टि (Satisfaction)' : 'Homely Comfort'}</h4>
                    <p className="text-xs text-stone-400 leading-relaxed">
                      {language === 'hi' 
                        ? '10,000+ से अधिक तीर्थयात्रियों का अटूट स्नेह और संतुष्टि ही हमारी 25 वर्षों की अमूल्य पूंजी है।' 
                        : 'Over 10,000+ satisfied devotees who recommend us as their absolute preferred family pilgrim partner.'}
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* --- SCREEN 2: TOUR PACKAGES PAGE --- */}
        {currentScreen === 'packages' && (
          <div id="packages-screen" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12 animate-fade-in">
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-xs sm:text-sm font-extrabold tracking-widest text-orange-600 uppercase">
                {language === 'hi' ? 'दिव्य दर्शन सूचियां' : 'Devotional Pilgrimage Offerings'}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight mt-2 font-sans">
                {language === 'hi' ? 'पवन पुत्र तीर्थ यात्रा पैकेज' : 'Pawan Putra Divine Itineraries'}
              </h2>
              <p className="text-sm sm:text-base text-gray-500 mt-2">
                {language === 'hi' 
                  ? 'अमरनाथ यात्रा, भव्य रामायण यात्रा, पावन चारधाम एवं प्राचीन नर्मदा परिक्रमा की संपूर्ण जानकारियां।' 
                  : 'Detailed specification sheets of active itineraries across India, built with premium sleeper bus comfort.'}
              </p>
              <div className="h-1 w-20 bg-gradient-to-r from-orange-600 to-amber-500 mx-auto mt-4 rounded-full" />
            </div>

            {/* Tour grid lists */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {packages.map((pkg) => (
                <PackageCard 
                  key={pkg.id} 
                  pack={pkg} 
                  language={language}
                  onSelect={(p) => setSelectedPackage(p)}
                  onBook={handleBookNowTrigger}
                />
              ))}
            </div>
          </div>
        )}

        {/* --- SCREEN 5: CONTACT & BOOKING FORM PAGE --- */}
        {currentScreen === 'contact' && (
          <div className="animate-fade-in">
            <ContactForm 
              packages={packages}
              language={language}
              onAddEnquiry={handleAddEnquiry}
              selectedPackageForBooking={selectedPackageForBooking}
              ownerPhoto={ownerPhoto}
              ownerNameHi={ownerNameHi}
              ownerNameEn={ownerNameEn}
            />
          </div>
        )}

        {/* --- SCREEN 4: ADMIN LOGIN & PORTAL DASHBOARD --- */}
        {currentScreen === 'admin' && (
          <div className="animate-fade-in bg-[#FDFCF0]">
            <AdminDashboard 
              packages={packages}
              onAddPackage={handleAddPackage}
              onEditPackage={handleEditPackage}
              onDeletePackage={handleDeletePackage}
              vehicles={vehicles}
              onAddVehicle={handleAddVehicle}
              onDeleteVehicle={handleDeleteVehicle}
              enquiries={enquiries}
              onUpdateEnquiryStatus={handleUpdateEnquiryStatus}
              onDeleteEnquiry={handleDeleteEnquiry}
              language={language}
              isLoggedIn={isAdminLoggedIn}
              onLoginSuccess={handleAdminLogin}
              onLogout={handleAdminLogout}
              ownerPhoto={ownerPhoto}
              ownerNameHi={ownerNameHi}
              ownerNameEn={ownerNameEn}
              onUpdateOwnerDetails={saveOwnerDetails}
            />
          </div>
        )}

      </main>

      {/* 3. Package details popup/modal */}
      <PackageDetailPopup 
        pack={selectedPackage}
        language={language}
        onClose={() => setSelectedPackage(null)}
        onBook={handleWhatsAppBookingDirect}
      />

      {/* 4. Global persistent floating WhatsApp trigger */}
      <FloatingWhatsApp language={language} />

      {/* 5. Professional Footer */}
      <Footer language={language} setCurrentScreen={setCurrentScreen} />

    </div>
  );
}
