import React, { useState } from 'react';
import { Phone, MapPin, Clock, ShieldCheck, Mail, Send, Landmark, HelpCircle } from 'lucide-react';
import { TourPackage, Language, Enquiry } from '../types';

interface ContactFormProps {
  packages: TourPackage[];
  language: Language;
  onAddEnquiry: (enquiry: Enquiry) => void;
  selectedPackageForBooking?: TourPackage | null;
  ownerPhoto?: string;
  ownerNameHi?: string;
  ownerNameEn?: string;
}

export default function ContactForm({
  packages,
  language,
  onAddEnquiry,
  selectedPackageForBooking,
  ownerPhoto = '/src/assets/images/jitendra_bhaiya.jpg',
  ownerNameHi = 'श्री जितेन्द्र भैया',
  ownerNameEn = 'Shri Jitendra Bhaiya'
}: ContactFormProps) {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [packageId, setPackageId] = useState(selectedPackageForBooking?.id || '');
  const [travellerCount, setTravellerCount] = useState(1);
  const [seatType, setSeatType] = useState<'Upper' | 'Lower'>('Lower');
  const [message, setMessage] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Sync state if selected package changes from external triggers
  React.useEffect(() => {
    if (selectedPackageForBooking) {
      setPackageId(selectedPackageForBooking.id);
    }
  }, [selectedPackageForBooking]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !mobile || !packageId) return;

    const selectedPkg = packages.find(p => p.id === packageId);
    const packageName = selectedPkg 
      ? `${selectedPkg.nameHi} (${selectedPkg.nameEn})` 
      : 'सामान्य पूछताछ (General Enquiry)';

    const newEnquiry: Enquiry = {
      id: `enq-${Date.now()}`,
      name,
      mobile,
      packageId,
      packageName,
      travellerCount,
      seatType,
      message,
      timestamp: new Date().toISOString(),
      status: 'Pending'
    };

    // Save enquiry to local state
    onAddEnquiry(newEnquiry);

    // Formulate WhatsApp message text
    const waText = language === 'hi' 
      ? `*पवन पुत्र ट्रैवल्स जबलपुर - नई बुकिंग पूछताछ*\n\n` +
        `👤 *नाम:* ${name}\n` +
        `📞 *मोबाइल:* ${mobile}\n` +
        `🗺️ *यात्रा पैकेज:* ${packageName}\n` +
        `👥 *यात्रियों की संख्या:* ${travellerCount}\n` +
        `🛏️ *सीट का प्रकार:* ${seatType === 'Lower' ? 'लोअर स्लीपर (Lower)' : 'अपर स्लीपर (Upper)'}\n` +
        `💬 *विशेष संदेश:* ${message || 'कोई नहीं'}\n\n` +
        `_कृपया मेरी बुकिंग सीट सुनिश्चित करें। मैं ₹5,000 अग्रिम (एडवांस) भुगतान के लिए तैयार हूँ।_`
      : `*Pawan Putra Travels Jabalpur - New Booking Enquiry*\n\n` +
        `👤 *Name:* ${name}\n` +
        `📞 *Mobile:* ${mobile}\n` +
        `🗺️ *Package:* ${packageName}\n` +
        `👥 *No of Travellers:* ${travellerCount}\n` +
        `🛏️ *Seat Preference:* ${seatType} Sleeper\n` +
        `💬 *Message:* ${message || 'None'}\n\n` +
        `_Please confirm my seat booking. I am ready to pay the ₹5,000 advance booking fee._`;

    // Encode text and open WhatsApp
    const encodedText = encodeURIComponent(waText);
    const whatsappUrl = `https://wa.me/916263461135?text=${encodedText}`;
    
    window.open(whatsappUrl, '_blank', 'noreferrer');

    // Reset Form
    setName('');
    setMobile('');
    setPackageId('');
    setTravellerCount(1);
    setSeatType('Lower');
    setMessage('');
    setFormSubmitted(true);

    setTimeout(() => {
      setFormSubmitted(false);
    }, 5000);
  };

  return (
    <div id="contact-booking-form-section" className="bg-[#FDFCF0] py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs sm:text-sm font-extrabold tracking-widest text-orange-600 uppercase">
            {language === 'hi' ? 'बुकिंग प्रारंभ है' : 'Bookings Are Open'}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight mt-2 font-sans">
            {language === 'hi' ? 'संपर्क करें एवं सीट आरक्षित करें' : 'Contact Us & Secure Your Seat'}
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-orange-600 to-amber-500 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left Column: Direct Contact & Shri Jitendra Bhaiya Details */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-3xl p-8 shadow-sm flex flex-col justify-between">
            <div className="space-y-8">
              {/* Shri Jitendra Bhaiya Intro */}
              <div className="border-b border-stone-100 pb-6 flex flex-col sm:flex-row items-center sm:items-start gap-4">
                <div className="relative h-20 w-20 rounded-full overflow-hidden border-2 border-amber-500 shadow-sm shrink-0 bg-orange-50">
                  <img 
                    src={ownerPhoto} 
                    alt={language === 'hi' ? ownerNameHi : ownerNameEn} 
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="text-center sm:text-left">
                  <span className="text-orange-600 text-[10px] font-bold tracking-widest uppercase block mb-1">
                    {language === 'hi' ? 'संस्थापक एवं संचालक' : 'FOUNDER & TRAVEL DIRECTOR'}
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 flex flex-col sm:flex-row sm:items-center gap-2">
                    <span>{language === 'hi' ? ownerNameHi : ownerNameEn}</span>
                    <span className="inline-block bg-amber-500/10 text-amber-700 text-[10px] px-2 py-0.5 rounded-full border border-amber-500/20 font-medium whitespace-nowrap self-center sm:self-auto">
                      {language === 'hi' ? '25 वर्ष का अनुभव' : '25 Years Experience'}
                    </span>
                  </h3>
                  <p className="text-xs text-gray-500 font-medium mt-1">
                    {language === 'hi' ? 'पवन पुत्र ट्रैवल्स जबलपुर, मध्य प्रदेश' : 'Pawan Putra Travels Jabalpur, Madhya Pradesh'}
                  </p>
                </div>
              </div>

              {/* Direct Contact Info */}
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-orange-50 p-3 rounded-2xl border border-orange-100 shrink-0">
                    <Phone className="h-5 w-5 text-orange-600" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                      {language === 'hi' ? 'संपर्क सूत्र (कॉल करें)' : 'Contact Numbers (Call Now)'}
                    </h4>
                    <div className="text-lg font-bold text-stone-900 mt-1 space-y-1">
                      <a href="tel:6263461135" className="block hover:text-orange-600 font-sans">+91 6263461135</a>
                      <a href="tel:9399915405" className="block hover:text-orange-600 font-sans">+91 9399915405</a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-amber-50 p-3 rounded-2xl border border-amber-100 shrink-0">
                    <Clock className="h-5 w-5 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                      {language === 'hi' ? 'उपलब्धता का समय' : 'Availability Timings'}
                    </h4>
                    <p className="text-sm font-semibold text-stone-800 mt-1">
                      {language === 'hi' ? 'प्रातः 8:00 बजे से रात्रि 9:00 बजे तक' : '8:00 AM to 9:00 PM (Daily)'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-orange-50 p-3 rounded-2xl border border-orange-100 shrink-0">
                    <MapPin className="h-5 w-5 text-orange-600" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                      {language === 'hi' ? 'कार्यालय का पता' : 'Office Address'}
                    </h4>
                    <p className="text-sm font-semibold text-stone-800 mt-1 leading-relaxed">
                      {language === 'hi' 
                        ? 'जबलपुर, मध्य प्रदेश, भारत' 
                        : 'Jabalpur, Madhya Pradesh, India'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Advance Booking Note */}
              <div className="bg-orange-50/40 border border-slate-200 p-5 rounded-2xl shadow-sm">
                <h4 className="text-xs font-bold text-orange-800 uppercase tracking-wider flex items-center space-x-2">
                  <Landmark className="h-4 w-4 text-orange-600" />
                  <span>{language === 'hi' ? 'बुकिंग एडवांस नियम' : 'Advance Payment Policy'}</span>
                </h4>
                <p className="text-xs text-gray-600 leading-relaxed mt-2">
                  {language === 'hi'
                    ? 'यात्रा बुकिंग सुनिश्चित करने के लिए प्रति यात्री ₹5,000 अग्रिम भुगतान जमा करना अनिवार्य है। यात्रा के समय शेष राशि का भुगतान लिया जाएगा।'
                    : 'A non-refundable booking advance of ₹5,000 per traveller is mandatory to lock in seats. Remaining payments can be completed prior to departure.'}
                </p>
              </div>
            </div>

            {/* Direct WhatsApp Call Buttons */}
            <div className="pt-6 border-t border-stone-100 mt-8">
              <a
                id="direct-wa-btn-1"
                href="https://wa.me/916263461135"
                target="_blank"
                referrerPolicy="no-referrer"
                className="flex items-center justify-center space-x-2 w-full py-3.5 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl shadow-md transition-colors text-sm"
              >
                <Phone className="h-4.5 w-4.5" />
                <span>{language === 'hi' ? 'जितेन्द्र भैया से व्हाट्सएप चैट' : 'Chat with Jitendra Bhaiya'}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Reservation Request Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-8 shadow-sm flex flex-col justify-between">
            <form id="booking-form-form" onSubmit={handleSubmit} className="space-y-6">
              <div className="border-b border-stone-100 pb-4">
                <h3 className="text-lg font-bold text-gray-900">
                  {language === 'hi' ? 'सीट आरक्षण अनुरोध फॉर्म' : 'Seat Reservation Request'}
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  {language === 'hi' 
                    ? 'विवरण भरें, यह अनुरोध सीधे व्हाट्सएप द्वारा भेजा जाएगा।' 
                    : 'Fill details below to construct and submit an instant WhatsApp request.'}
                </p>
              </div>

              {formSubmitted && (
                <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-xl text-xs font-semibold flex items-center space-x-2 animate-bounce">
                  <ShieldCheck className="h-4 w-4 text-green-600" />
                  <span>
                    {language === 'hi' 
                      ? 'आपका अनुरोध सफलता पूर्वक भेजा गया! व्हाट्सएप पर चैट जारी रखें।' 
                      : 'Enquiry compiled successfully! Redirecting you to WhatsApp to finish.'}
                  </span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label htmlFor="form-name" className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                    {language === 'hi' ? 'यात्री का नाम *' : 'Traveller Full Name *'}
                  </label>
                  <input
                    id="form-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-sm font-medium"
                    placeholder={language === 'hi' ? 'उदा: रामसेवक शर्मा' : 'e.g. Ramsevak Sharma'}
                  />
                </div>

                {/* Mobile Number */}
                <div className="space-y-1.5">
                  <label htmlFor="form-mobile" className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                    {language === 'hi' ? 'मोबाइल नंबर *' : 'Mobile Number *'}
                  </label>
                  <input
                    id="form-mobile"
                    type="tel"
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-sm font-medium font-sans"
                    placeholder={language === 'hi' ? 'उदा: 9876543210' : 'e.g. 9876543210'}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Package Select Dropdown */}
                <div className="sm:col-span-2 space-y-1.5">
                  <label htmlFor="form-package" className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                    {language === 'hi' ? 'तीर्थ यात्रा पैकेज का चयन करें *' : 'Select Pilgrimage Tour *'}
                  </label>
                  <select
                    id="form-package"
                    required
                    value={packageId}
                    onChange={(e) => setPackageId(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-sm font-medium"
                  >
                    <option value="">-- {language === 'hi' ? 'चुनें' : 'Choose tour package'} --</option>
                    {packages.map((pkg) => (
                      <option key={pkg.id} value={pkg.id}>
                        {language === 'hi' ? pkg.nameHi : pkg.nameEn} (₹{pkg.priceLower.toLocaleString('en-IN')})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Traveller Count */}
                <div className="space-y-1.5">
                  <label htmlFor="form-count" className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                    {language === 'hi' ? 'यात्री संख्या *' : 'Total Travellers *'}
                  </label>
                  <input
                    id="form-count"
                    type="number"
                    min="1"
                    max="50"
                    required
                    value={travellerCount}
                    onChange={(e) => setTravellerCount(parseInt(e.target.value) || 1)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-sm font-medium font-sans"
                  />
                </div>
              </div>

              {/* Seat preference type */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wide block">
                  {language === 'hi' ? 'पसंदीदा बर्थ स्लीपर श्रेणी' : 'Preferred Berth Seat Preference'}
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="flex items-center space-x-3 bg-white border border-slate-200 px-4 py-3 rounded-xl cursor-pointer hover:border-orange-500 shadow-sm transition-all duration-200">
                    <input
                      type="radio"
                      name="seatType"
                      checked={seatType === 'Lower'}
                      onChange={() => setSeatType('Lower')}
                      className="text-orange-600 focus:ring-orange-500 h-4 w-4"
                    />
                    <div className="text-xs sm:text-sm">
                      <span className="font-bold text-gray-800 block">{language === 'hi' ? 'लोअर स्लीपर (निचला)' : 'Lower Sleeper'}</span>
                      <span className="text-[10px] text-gray-500 font-sans">{language === 'hi' ? 'वरिष्ठ नागरिकों हेतु उत्तम' : 'Perfect for seniors'}</span>
                    </div>
                  </label>

                  <label className="flex items-center space-x-3 bg-white border border-slate-200 px-4 py-3 rounded-xl cursor-pointer hover:border-orange-500 shadow-sm transition-all duration-200">
                    <input
                      type="radio"
                      name="seatType"
                      checked={seatType === 'Upper'}
                      onChange={() => setSeatType('Upper')}
                      className="text-orange-600 focus:ring-orange-500 h-4 w-4"
                    />
                    <div className="text-xs sm:text-sm">
                      <span className="font-bold text-gray-800 block">{language === 'hi' ? 'अपर स्लीपर (ऊपरी)' : 'Upper Sleeper'}</span>
                      <span className="text-[10px] text-gray-500 font-sans">{language === 'hi' ? 'बचत एवं सुलभ व्यवस्था' : 'Budget & compact option'}</span>
                    </div>
                  </label>
                </div>
              </div>

              {/* Extra Message / Request details */}
              <div className="space-y-1.5">
                <label htmlFor="form-msg" className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                  {language === 'hi' ? 'विशेष आवश्यकता या कोई संदेश (वैकल्पिक)' : 'Special Requests / Message (Optional)'}
                </label>
                <textarea
                  id="form-msg"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-sm font-medium"
                  placeholder={language === 'hi' ? 'उदा: घर के बुजुर्गों के लिए लोअर बर्थ की जरूरत है।' : 'e.g. Requesting lower berths for elderly family members.'}
                />
              </div>

              {/* Form submit button */}
              <button
                id="submit-enquiry-btn"
                type="submit"
                className="w-full inline-flex items-center justify-center space-x-2.5 py-4 bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white font-bold text-sm sm:text-base rounded-2xl shadow-lg hover:shadow-xl shadow-orange-500/10 transition-all duration-200"
              >
                <Send className="h-4.5 w-4.5" />
                <span>{language === 'hi' ? 'व्हाट्सएप द्वारा बुकिंग अनुरोध भेजें' : 'Send Booking Request via WhatsApp'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
