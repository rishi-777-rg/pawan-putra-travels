import React from 'react';
import { Phone } from 'lucide-react';
import { Language } from '../types';

interface FloatingWhatsAppProps {
  language: Language;
}

export default function FloatingWhatsApp({ language }: FloatingWhatsAppProps) {
  return (
    <a
      id="floating-whatsapp-trigger"
      href="https://wa.me/916263461135?text=जय%20श्री%20राम,%20मुझे%20पवन%20पुत्र%20ट्रैवल्स%20की%20तीर्थ%20यात्राओं%20के%20बारे%20में%20जानकारी%20चाहिए।"
      target="_blank"
      referrerPolicy="no-referrer"
      className="fixed bottom-6 right-6 z-40 flex items-center justify-center h-14 w-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 group"
      title={language === 'hi' ? 'व्हाट्सएप चैट करें' : 'Chat on WhatsApp'}
    >
      {/* Decorative pulse ring around the button */}
      <span className="absolute inset-0 rounded-full bg-green-500/30 animate-ping -z-10" />
      
      {/* Phone/WhatsApp Icon */}
      <Phone className="h-6 w-6 text-white animate-[pulse_2s_infinite]" />

      {/* Floating tooltip popover */}
      <span className="absolute right-16 bg-stone-900 text-white text-[10px] font-bold tracking-wider uppercase px-2.5 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-lg border border-stone-800">
        {language === 'hi' ? 'जितेन्द्र भैया से बात करें' : 'Chat with Jitendra Bhaiya'}
      </span>
    </a>
  );
}
