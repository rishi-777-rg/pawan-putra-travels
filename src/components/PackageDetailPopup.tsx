import React, { useRef, useEffect } from 'react';
import { X, Calendar, Clock, Bus, Coffee, Landmark, HelpCircle, Phone, MapPin, AlertCircle } from 'lucide-react';
import { TourPackage, Language } from '../types';

interface PackageDetailPopupProps {
  pack: TourPackage | null;
  language: Language;
  onClose: () => void;
  onBook: (pack: TourPackage) => void;
}

export default function PackageDetailPopup({ pack, language, onClose, onBook }: PackageDetailPopupProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  // Close on Escape or click outside
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!pack) return null;

  const formattedDate = new Date(pack.departureDate).toLocaleDateString(
    language === 'hi' ? 'hi-IN' : 'en-IN',
    { day: 'numeric', month: 'long', year: 'numeric' }
  );

  return (
    <div 
      id="package-detail-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in"
      onClick={(e) => {
        if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
          onClose();
        }
      }}
    >
      <div 
        ref={modalRef}
        id="package-detail-modal-body"
        className="relative bg-[#FDFCF0] w-full max-w-4xl rounded-3xl overflow-hidden shadow-xl flex flex-col max-h-[90vh] animate-slide-up border border-slate-200"
      >
        {/* Modal Header banner */}
        <div className="relative bg-gradient-to-r from-orange-600 to-amber-500 px-6 py-6 text-white flex items-center justify-between shrink-0">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-orange-100">
              {language === 'hi' ? 'तीर्थ पैकेज विस्तृत जानकारी' : 'Pilgrimage Package Specifications'}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight mt-0.5">
              {language === 'hi' ? pack.nameHi : pack.nameEn}
            </h3>
          </div>
          <button 
            id="close-modal-btn"
            onClick={onClose}
            className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors text-white shrink-0 ml-4"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Main Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-8 max-h-full">
          {/* Quick Stats bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-orange-50/40 p-4 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center space-x-3 p-1">
              <Calendar className="h-5 w-5 text-orange-600 shrink-0" />
              <div>
                <span className="block text-[10px] text-gray-500 font-semibold uppercase">{language === 'hi' ? 'प्रस्थान तिथि' : 'Departure Date'}</span>
                <span className="text-sm font-bold text-gray-800">{formattedDate}</span>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-1">
              <Clock className="h-5 w-5 text-amber-600 shrink-0" />
              <div>
                <span className="block text-[10px] text-gray-500 font-semibold uppercase">{language === 'hi' ? 'कुल अवधि' : 'Duration'}</span>
                <span className="text-sm font-bold text-gray-800">{language === 'hi' ? pack.durationHi : pack.durationEn}</span>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-1">
              <Bus className="h-5 w-5 text-orange-600 shrink-0" />
              <div>
                <span className="block text-[10px] text-gray-500 font-semibold uppercase">{language === 'hi' ? 'बस श्रेणी' : 'Vehicle Class'}</span>
                <span className="text-xs font-bold text-gray-800 line-clamp-1" title={language === 'hi' ? pack.vehicleHi : pack.vehicleEn}>
                  {language === 'hi' ? pack.vehicleHi : pack.vehicleEn}
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-1">
              <Coffee className="h-5 w-5 text-amber-600 shrink-0" />
              <div>
                <span className="block text-[10px] text-gray-500 font-semibold uppercase">{language === 'hi' ? 'भोजन व्यवस्था' : 'Catering'}</span>
                <span className="text-xs font-bold text-gray-800 line-clamp-1" title={language === 'hi' ? pack.foodHi : pack.foodEn}>
                  {language === 'hi' ? pack.foodHi : pack.foodEn}
                </span>
              </div>
            </div>
          </div>

          {/* Pricing Box details */}
          <div className="bg-stone-50 border border-stone-200 rounded-2xl p-5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3 flex items-center space-x-2">
              <Landmark className="h-4 w-4 text-orange-600" />
              <span>{language === 'hi' ? 'किराया एवं सीट चयन' : 'Fare & Seat Details'}</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white border border-slate-200 p-4 rounded-xl flex items-center justify-between shadow-sm">
                <div>
                  <span className="text-xs text-gray-500 font-medium">{language === 'hi' ? 'लोअर स्लीपर बर्थ' : 'Lower Sleeper Berth'}</span>
                  <span className="block text-2xl font-extrabold text-orange-600 font-sans mt-0.5">₹{pack.priceLower.toLocaleString('en-IN')}</span>
                </div>
                <div className="text-right text-xs text-stone-400">
                  {language === 'hi' ? 'आरामदायक निचला केबिन' : 'Lower cabin comfort'}
                </div>
              </div>

              <div className="bg-white border border-slate-200 p-4 rounded-xl flex items-center justify-between shadow-sm">
                <div>
                  <span className="text-xs text-gray-500 font-medium">{language === 'hi' ? 'अपर स्लीपर बर्थ' : 'Upper Sleeper Berth'}</span>
                  <span className="block text-2xl font-extrabold text-amber-600 font-sans mt-0.5">₹{pack.priceUpper.toLocaleString('en-IN')}</span>
                </div>
                <div className="text-right text-xs text-stone-400">
                  {language === 'hi' ? 'शानदार ऊपरी केबिन' : 'Upper cabin economy'}
                </div>
              </div>
            </div>
            <p className="text-[11px] text-orange-600 mt-2 font-medium">
              * {language === 'hi' ? 'सीट सुरक्षित करने हेतु ₹5,000 अग्रिम (एडवांस) भुगतान आवश्यक है।' : '₹5,000 advance payment is required to confirm booking.'}
            </p>
          </div>

          {/* Complete Route Map / Timeline */}
          <div>
            <h4 className="text-sm font-bold text-gray-900 border-l-4 border-orange-600 pl-3 mb-4 flex items-center space-x-2">
              <MapPin className="h-5 w-5 text-orange-600" />
              <span>{language === 'hi' ? 'संपूर्ण यात्रा मार्ग (दर्शन स्थल)' : 'Complete Route Map & Stops'}</span>
            </h4>
            
            <div className="relative pl-6 border-l-2 border-dashed border-orange-200 ml-3 space-y-4 py-2">
              {(language === 'hi' ? pack.routeHi : pack.routeEn).map((stop, index, arr) => (
                <div key={index} className="relative flex items-center">
                  <span className="absolute -left-[31px] flex h-5 w-5 items-center justify-center rounded-full bg-orange-600 text-white text-[9px] font-bold font-sans">
                    {index + 1}
                  </span>
                  <div className="bg-white border border-slate-200 px-4 py-2 rounded-xl text-sm font-semibold text-gray-800 shadow-sm">
                    {stop}
                  </div>
                  {index < arr.length - 1 && (
                    <span className="ml-3 text-gray-400 text-xs font-bold font-sans animate-pulse">➔</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Ramayan Sthal List specifically for Package 2 */}
          {pack.id.includes('ramayan') && pack.darshanSthalHi && (
            <div className="bg-orange-50/30 border border-orange-100 p-5 rounded-2xl">
              <h4 className="text-sm font-bold text-orange-800 mb-4 flex items-center space-x-2">
                <Landmark className="h-5 w-5 text-orange-600" />
                <span>{language === 'hi' ? 'सभी 24 ऐतिहासिक दर्शन स्थल (दक्षिण भारत दर्शन)' : 'All 24 Holy Historic Darshan Sites'}</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {(language === 'hi' ? pack.darshanSthalHi : pack.darshanSthalEn || []).map((sthal, index) => (
                  <div key={index} className="flex items-center space-x-2 bg-white px-3 py-2 rounded-lg border border-slate-200 shadow-sm">
                    <span className="text-amber-500 font-bold">★</span>
                    <span className="text-gray-700 font-medium">{sthal}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Important Rules and Conditions notes */}
          <div>
            <h4 className="text-sm font-bold text-gray-900 border-l-4 border-amber-500 pl-3 mb-4 flex items-center space-x-2">
              <AlertCircle className="h-5 w-5 text-amber-500" />
              <span>{language === 'hi' ? 'महत्वपूर्ण नियम एवं शर्तें' : 'Rules & Guidelines'}</span>
            </h4>
            <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm">
              <ul className="space-y-2.5 text-xs text-gray-600">
                {(language === 'hi' ? pack.notesHi : pack.notesEn).map((note, idx) => (
                  <li key={idx} className="flex items-start space-x-2.5 leading-relaxed">
                    <span className="text-orange-600 font-bold shrink-0 mt-0.5">•</span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Upcoming Tour note specifically for Package 3 */}
          {pack.upcomingTour && (
            <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-2xl flex items-center justify-between text-xs text-amber-900">
              <div>
                <span className="font-bold uppercase tracking-wider block mb-0.5 text-[10px] text-yellow-800">
                  {language === 'hi' ? 'आगामी यात्रा सूचना' : 'Next Upcoming Tour Notice'}
                </span>
                <span className="font-semibold text-amber-800">
                  {language === 'hi' ? pack.upcomingTour.nameHi : pack.upcomingTour.nameEn}
                </span>
              </div>
              <div className="font-sans font-bold bg-yellow-100 px-3 py-1.5 rounded-lg border border-yellow-200 text-yellow-800 shrink-0 ml-4">
                {new Date(pack.upcomingTour.date).toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'short' })}
              </div>
            </div>
          )}
        </div>

        {/* Modal Sticky Footer Booking button */}
        <div className="bg-stone-50 border-t border-stone-100 p-4 flex flex-col sm:flex-row gap-3 items-center justify-between shrink-0">
          <div className="text-center sm:text-left mb-2 sm:mb-0">
            <span className="text-[10px] text-gray-500 font-bold uppercase">{language === 'hi' ? 'पवन पुत्र ट्रैवल्स जबलपुर' : 'Pawan Putra Travels Jabalpur'}</span>
            <div className="font-semibold text-gray-800 text-sm mt-0.5">
              +91 6263461135, 9399915405 (श्री जितेन्द्र भैया)
            </div>
          </div>

          <button
            id={`popup-book-whatsapp-${pack.id}`}
            onClick={() => onBook(pack)}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2.5 px-8 py-3.5 bg-green-600 hover:bg-green-700 text-white font-bold text-sm rounded-xl shadow-md hover:shadow-lg shadow-green-500/20 transform hover:-translate-y-0.5 transition-all duration-200"
          >
            <Phone className="h-4.5 w-4.5 animate-bounce" />
            <span>{language === 'hi' ? 'व्हाट्सएप पर बुकिंग सुनिश्चित करें' : 'Confirm Booking on WhatsApp'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
