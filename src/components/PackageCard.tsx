import React from 'react';
import { Calendar, Clock, Bus, MapPin, ArrowRight, Eye, Phone, Coffee } from 'lucide-react';
import { TourPackage, Language } from '../types';

interface PackageCardProps {
  key?: string;
  pack: TourPackage;
  language: Language;
  onSelect: (pack: TourPackage) => void;
  onBook: (pack: TourPackage) => void;
}

export default function PackageCard({ pack, language, onSelect, onBook }: PackageCardProps) {
  // Map beautiful, relevant Unsplash images based on package ID or keyword
  const getPackageImage = (id: string) => {
    if (pack.imageUrl) {
      return pack.imageUrl;
    }
    if (id.includes('amarnath')) {
      return 'https://images.unsplash.com/photo-1602643163983-ed0babc39797?q=80&w=800&auto=format&fit=crop'; // Sacred Lord Shiva statue
    }
    if (id.includes('ramayan')) {
      return 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=800&auto=format&fit=crop'; // Authentic Madurai Meenakshi temple Gopuram
    }
    if (id.includes('chardham')) {
      return 'https://images.unsplash.com/photo-1626621427194-6d577e9f1144?q=80&w=800&auto=format&fit=crop'; // Actual Kedarnath Temple with majestic Himalayas in the background
    }
    if (id.includes('narmada')) {
      return 'https://images.unsplash.com/photo-1561361531-99e227f9be6e?q=80&w=800&auto=format&fit=crop'; // Sacred river ghat at twilight with holy lamps and boats
    }
    return 'https://images.unsplash.com/photo-1602643163983-ed0babc39797?q=80&w=800&auto=format&fit=crop'; // Temple general
  };

  const formattedDate = new Date(pack.departureDate).toLocaleDateString(
    language === 'hi' ? 'hi-IN' : 'en-IN',
    { day: 'numeric', month: 'long', year: 'numeric' }
  );

  return (
    <div 
      id={`package-card-${pack.id}`}
      className="flex flex-col bg-white rounded-3xl overflow-hidden border border-slate-200 hover:border-slate-300 shadow-sm hover:shadow-md transition-all duration-300 group hover:-translate-y-1"
    >
      {/* Cover Image & Badges */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={getPackageImage(pack.id)}
          alt={language === 'hi' ? pack.nameHi : pack.nameEn}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
          onError={(e) => {
            e.currentTarget.onerror = null; // Prevent infinite loops
            e.currentTarget.src = "https://images.unsplash.com/photo-1602643163983-ed0babc39797?q=80&w=800&auto=format&fit=crop";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
        
        {/* Floating Category Badge */}
        <div className="absolute top-4 left-4 bg-orange-600/90 text-white text-[11px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full backdrop-blur-sm">
          {pack.id.includes('narmada') ? (
            language === 'hi' ? 'परिक्रमा विशेष' : 'Parikrama Special'
          ) : (
            language === 'hi' ? 'दिव्य तीर्थ यात्रा' : 'Sacred Pilgrimage'
          )}
        </div>

        {/* Departure Date Overlay */}
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs">
          <div className="flex items-center space-x-1.5 bg-black/40 backdrop-blur-md px-2.5 py-1.5 rounded-lg border border-white/10 font-sans">
            <Calendar className="h-3.5 w-3.5 text-orange-400" />
            <span className="font-semibold">{formattedDate}</span>
          </div>

          <div className="flex items-center space-x-1.5 bg-black/40 backdrop-blur-md px-2.5 py-1.5 rounded-lg border border-white/10 font-sans">
            <Clock className="h-3.5 w-3.5 text-amber-400" />
            <span className="font-semibold">{language === 'hi' ? pack.durationHi : pack.durationEn}</span>
          </div>
        </div>
      </div>

      {/* Package Information Body */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
        <div>
          {/* Package Title */}
          <h3 id={`title-${pack.id}`} className="text-xl font-bold text-gray-900 group-hover:text-orange-600 transition-colors line-clamp-1 mb-2">
            {language === 'hi' ? pack.nameHi : pack.nameEn}
          </h3>

          {/* Quick Route Highlights */}
          <div className="flex items-start space-x-2 mt-4 text-xs text-gray-600 bg-stone-50 p-3 rounded-2xl border border-stone-100">
            <MapPin className="h-4 w-4 text-orange-500 shrink-0 mt-0.5 animate-bounce" />
            <div>
              <span className="font-semibold text-gray-700">
                {language === 'hi' ? 'मुख्य मार्ग: ' : 'Key Route: '}
              </span>
              <span className="line-clamp-2 leading-relaxed">
                {(language === 'hi' ? pack.routeHi : pack.routeEn).join(' → ')}
              </span>
            </div>
          </div>

          {/* Bus specs & Food feature indicators */}
          <div className="grid grid-cols-2 gap-3 mt-4 text-xs font-medium text-gray-700">
            <div className="flex items-center space-x-2 bg-amber-500/5 px-2.5 py-2 rounded-xl border border-amber-500/10">
              <Bus className="h-3.5 w-3.5 text-amber-600" />
              <span className="truncate">{language === 'hi' ? 'लक्जरी स्लीपर बस' : 'Sleeper Bus'}</span>
            </div>
            
            <div className="flex items-center space-x-2 bg-orange-500/5 px-2.5 py-2 rounded-xl border border-orange-500/10">
              <Coffee className="h-3.5 w-3.5 text-orange-600" />
              <span className="truncate">{language === 'hi' ? 'शुद्ध सात्विक भोजन' : 'Satvik Meals'}</span>
            </div>
          </div>
        </div>

        {/* Pricing & Booking Container */}
        <div>
          {/* Pricing Details row */}
          <div className="flex items-center justify-between border-t border-b border-stone-100 py-3.5 mb-5">
            <div>
              <span className="block text-[10px] text-gray-500 uppercase tracking-widest font-semibold">
                {language === 'hi' ? 'लोअर स्लीपर' : 'Lower Sleeper'}
              </span>
              <span className="text-lg font-extrabold text-orange-600 font-sans">
                ₹{pack.priceLower.toLocaleString('en-IN')}
              </span>
            </div>
            <div className="border-r border-stone-200 h-8" />
            <div className="text-right">
              <span className="block text-[10px] text-gray-500 uppercase tracking-widest font-semibold">
                {language === 'hi' ? 'अपर स्लीपर' : 'Upper Sleeper'}
              </span>
              <span className="text-lg font-extrabold text-amber-600 font-sans">
                ₹{pack.priceUpper.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          {/* Call to Actions */}
          <div className="grid grid-cols-2 gap-3">
            <button
              id={`view-details-${pack.id}`}
              onClick={() => onSelect(pack)}
              className="flex items-center justify-center space-x-1 px-4 py-3 border border-orange-200 hover:bg-orange-50 text-orange-600 text-xs font-bold rounded-xl transition-all duration-200"
            >
              <Eye className="h-4 w-4" />
              <span>{language === 'hi' ? 'विवरण देखें' : 'View Details'}</span>
            </button>

            <button
              id={`book-whatsapp-${pack.id}`}
              onClick={() => onBook(pack)}
              className="flex items-center justify-center space-x-1 px-4 py-3 bg-green-600 hover:bg-green-700 text-white text-xs font-bold rounded-xl shadow-sm hover:shadow shadow-green-500/10 transition-all duration-200"
            >
              <Phone className="h-4 w-4" />
              <span>{language === 'hi' ? 'बुक करें' : 'Book Now'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
