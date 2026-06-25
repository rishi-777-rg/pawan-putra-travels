import React, { useState } from 'react';
import { 
  Lock, Key, Users, Landmark, Bus, Compass, Plus, Edit, Trash, 
  Eye, Check, X, ShieldAlert, LogOut, FileText, Settings, Calendar, User 
} from 'lucide-react';
import { TourPackage, Vehicle, Enquiry, Language } from '../types';

interface AdminDashboardProps {
  packages: TourPackage[];
  onAddPackage: (pack: TourPackage) => void;
  onEditPackage: (pack: TourPackage) => void;
  onDeletePackage: (id: string) => void;
  vehicles: Vehicle[];
  onAddVehicle: (veh: Vehicle) => void;
  onDeleteVehicle: (id: string) => void;
  enquiries: Enquiry[];
  onUpdateEnquiryStatus: (id: string, status: 'Pending' | 'Contacted' | 'Cancelled') => void;
  onDeleteEnquiry: (id: string) => void;
  language: Language;
  onLoginSuccess: () => void;
  onLogout: () => void;
  isLoggedIn: boolean;
  ownerPhoto: string;
  ownerNameHi: string;
  ownerNameEn: string;
  onUpdateOwnerDetails: (photo: string, nameHi: string, nameEn: string) => void;
}

export default function AdminDashboard({
  packages,
  onAddPackage,
  onEditPackage,
  onDeletePackage,
  vehicles,
  onAddVehicle,
  onDeleteVehicle,
  enquiries,
  onUpdateEnquiryStatus,
  onDeleteEnquiry,
  language,
  onLoginSuccess,
  onLogout,
  isLoggedIn,
  ownerPhoto,
  ownerNameHi,
  ownerNameEn,
  onUpdateOwnerDetails
}: AdminDashboardProps) {
  // Login Form states
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('jitendra1008');
  const [loginError, setLoginError] = useState('');

  // Dashboard Sidebar states
  const [activeTab, setActiveTab] = useState<'packages' | 'vehicles' | 'enquiries' | 'profile'>('packages');

  // Package Manager forms states
  const [editingPackageId, setEditingPackageId] = useState<string | null>(null);
  const [nameHi, setNameHi] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [durationHi, setDurationHi] = useState('');
  const [durationEn, setDurationEn] = useState('');
  const [priceUpper, setPriceUpper] = useState(15000);
  const [priceLower, setPriceLower] = useState(17000);
  const [vehicleHi, setVehicleHi] = useState('');
  const [vehicleEn, setVehicleEn] = useState('');
  const [routeHi, setRouteHi] = useState('');
  const [routeEn, setRouteEn] = useState('');
  const [foodHi, setFoodHi] = useState('');
  const [foodEn, setFoodEn] = useState('');
  const [accommodationHi, setAccommodationHi] = useState('');
  const [accommodationEn, setAccommodationEn] = useState('');
  const [notesHi, setNotesHi] = useState('');
  const [notesEn, setNotesEn] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [isPackageFormOpen, setIsPackageFormOpen] = useState(false);

  // Owner Form States
  const [ownerFormPhoto, setOwnerFormPhoto] = useState(ownerPhoto);
  const [ownerFormNameHi, setOwnerFormNameHi] = useState(ownerNameHi);
  const [ownerFormNameEn, setOwnerFormNameEn] = useState(ownerNameEn);
  const [saveSuccess, setSaveSuccess] = useState(false);

  React.useEffect(() => {
    setOwnerFormPhoto(ownerPhoto);
    setOwnerFormNameHi(ownerNameHi);
    setOwnerFormNameEn(ownerNameEn);
  }, [ownerPhoto, ownerNameHi, ownerNameEn]);

  const handleOwnerFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateOwnerDetails(ownerFormPhoto, ownerFormNameHi, ownerFormNameEn);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  // Vehicle Manager form states
  const [vehName, setVehName] = useState('');
  const [vehType, setVehType] = useState('Sleeper Bus');
  const [vehSeats, setVehSeats] = useState(30);
  const [vehAc, setVehAc] = useState<'AC' | 'Non-AC'>('AC');
  const [vehFeatures, setVehFeatures] = useState('');
  const [vehPriceKm, setVehPriceKm] = useState(24);
  const [vehReg, setVehReg] = useState('');
  const [isVehicleFormOpen, setIsVehicleFormOpen] = useState(false);

  // Handle Admin Login Verification
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === 'jitendra1008') {
      onLoginSuccess();
      setLoginError('');
    } else {
      setLoginError(language === 'hi' ? 'अमान्य क्रेडेंशियल्स! सही आईडी और पासवर्ड डालें।' : 'Invalid credentials! Try again.');
    }
  };

  // Open Add Package Form
  const openAddPackageForm = () => {
    setEditingPackageId(null);
    setNameHi('');
    setNameEn('');
    setDepartureDate('');
    setDurationHi('');
    setDurationEn('');
    setPriceUpper(15000);
    setPriceLower(17000);
    setVehicleHi('2x2 एसी स्लीपर कोच बस, एयर सस्पेंशन');
    setVehicleEn('2x2 AC Sleeper Coach Bus, Air Suspension');
    setRouteHi('');
    setRouteEn('');
    setFoodHi('शुद्ध सात्विक भोजन, चाय, नाश्ता');
    setFoodEn('Pure Satvik Meals, Tea, and Breakfast');
    setAccommodationHi('धार्मिक स्थलों पर हॉल की व्यवस्था');
    setAccommodationEn('Collective stay in Halls');
    setNotesHi('बुकिंग चालू है, ₹5,000 एडवांस जमाकर सीट सुनिश्चित करें');
    setNotesEn('Booking is open, secure seat with ₹5,000 advance');
    setImageUrl('');
    setIsPackageFormOpen(true);
  };

  // Open Edit Package Form
  const openEditPackageForm = (pkg: TourPackage) => {
    setEditingPackageId(pkg.id);
    setNameHi(pkg.nameHi);
    setNameEn(pkg.nameEn);
    setDepartureDate(pkg.departureDate);
    setDurationHi(pkg.durationHi);
    setDurationEn(pkg.durationEn);
    setPriceUpper(pkg.priceUpper);
    setPriceLower(pkg.priceLower);
    setVehicleHi(pkg.vehicleHi);
    setVehicleEn(pkg.vehicleEn);
    setRouteHi(pkg.routeHi.join(', '));
    setRouteEn(pkg.routeEn.join(', '));
    setFoodHi(pkg.foodHi);
    setFoodEn(pkg.foodEn);
    setAccommodationHi(pkg.accommodationHi);
    setAccommodationEn(pkg.accommodationEn);
    setNotesHi(pkg.notesHi.join('\n'));
    setNotesEn(pkg.notesEn.join('\n'));
    setImageUrl(pkg.imageUrl || '');
    setIsPackageFormOpen(true);
  };

  // Submit Package Form (Add or Edit)
  const handlePackageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const splitRouteHi = routeHi.split(',').map(s => s.trim()).filter(Boolean);
    const splitRouteEn = routeEn.split(',').map(s => s.trim()).filter(Boolean);
    const splitNotesHi = notesHi.split('\n').map(s => s.trim()).filter(Boolean);
    const splitNotesEn = notesEn.split('\n').map(s => s.trim()).filter(Boolean);

    const packageData: TourPackage = {
      id: editingPackageId || `pkg-${Date.now()}`,
      nameHi,
      nameEn,
      departureDate,
      durationHi,
      durationEn,
      priceUpper: Number(priceUpper),
      priceLower: Number(priceLower),
      vehicleHi,
      vehicleEn,
      routeHi: splitRouteHi.length > 0 ? splitRouteHi : [nameHi],
      routeEn: splitRouteEn.length > 0 ? splitRouteEn : [nameEn],
      foodHi,
      foodEn,
      accommodationHi,
      accommodationEn,
      notesHi: splitNotesHi,
      notesEn: splitNotesEn,
      isCustom: true,
      imageUrl: imageUrl.trim() || undefined
    };

    if (editingPackageId) {
      onEditPackage(packageData);
    } else {
      onAddPackage(packageData);
    }
    setIsPackageFormOpen(false);
  };

  // Submit Vehicle Form
  const handleVehicleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const splitFeatures = vehFeatures.split(',').map(s => s.trim()).filter(Boolean);
    
    const newVeh: Vehicle = {
      id: `veh-${Date.now()}`,
      name: vehName,
      type: vehType,
      seats: Number(vehSeats),
      acType: vehAc,
      features: splitFeatures,
      pricePerKm: Number(vehPriceKm),
      registrationNumber: vehReg
    };

    onAddVehicle(newVeh);
    // Reset Form
    setVehName('');
    setVehReg('');
    setVehFeatures('');
    setIsVehicleFormOpen(false);
  };

  // Unauthenticated: Render Login Form
  if (!isLoggedIn) {
    return (
      <div id="admin-login-screen" className="min-h-[80vh] flex items-center justify-center bg-[#FDFCF0] py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-3xl border border-slate-200 shadow-sm">
          <div className="text-center">
            <div className="mx-auto h-14 w-14 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center border border-orange-200">
              <Lock className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-3xl font-extrabold text-stone-900 tracking-tight font-sans">
              {language === 'hi' ? 'प्रशासक लॉगिन' : 'Admin Login Portal'}
            </h2>
            <p className="mt-2 text-xs text-gray-500 font-medium">
              {language === 'hi' ? 'पवन पुत्र ट्रैवल्स प्रबंधन पैनल' : 'Pawan Putra Travels Management Dashboard'}
            </p>
          </div>

          <form id="admin-login-form" className="mt-8 space-y-6" onSubmit={handleLogin}>
            {loginError && (
              <div className="bg-red-50 border border-red-200 text-red-800 rounded-xl px-4 py-3 text-xs font-semibold flex items-center space-x-2">
                <ShieldAlert className="h-4 w-4 text-red-600 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            {/* Hint Box */}
            <div className="bg-orange-50/40 border border-slate-200 p-4 rounded-2xl text-xs text-orange-800 shadow-sm">
              <span className="font-bold block mb-1">🔑 {language === 'hi' ? 'त्वरित लॉगिन गाइड:' : 'Quick Login Credentials:'}</span>
              <p>Username: <strong className="font-mono bg-white px-1.5 py-0.5 rounded border border-orange-100">admin</strong></p>
              <p className="mt-1">Password: <strong className="font-mono bg-white px-1.5 py-0.5 rounded border border-orange-100">jitendra1008</strong></p>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="login-username" className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                  {language === 'hi' ? 'यूज़रनेम' : 'Username'}
                </label>
                <input
                  id="login-username"
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-sm font-medium"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="login-password" className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                  {language === 'hi' ? 'पासवर्ड' : 'Password'}
                </label>
                <input
                  id="login-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-sm font-medium"
                />
              </div>
            </div>

            <button
              id="admin-login-submit"
              type="submit"
              className="w-full flex justify-center py-3.5 px-4 border border-transparent text-sm font-bold rounded-xl text-white bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 shadow-md"
            >
              {language === 'hi' ? 'सफलतापूर्वक प्रवेश करें' : 'Sign In Now'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Authenticated: Render Admin Panel Dashboard Workspace
  return (
    <div id="admin-authenticated-dashboard" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-[80vh]">
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Sidebar Controls */}
        <aside className="lg:w-1/4 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm h-fit space-y-6">
          <div className="flex items-center space-x-3 pb-4 border-b border-stone-100">
            <div className="bg-orange-100 text-orange-600 p-2.5 rounded-full">
              <Settings className="h-5 w-5 animate-spin" />
            </div>
            <div>
              <h3 className="font-extrabold text-stone-900 text-base">{language === 'hi' ? 'नियंत्रण बोर्ड' : 'Admin Panel'}</h3>
              <p className="text-[10px] text-gray-500 font-bold uppercase">{language === 'hi' ? 'सुरक्षित प्रशासक लॉग' : 'SECURED SESSION'}</p>
            </div>
          </div>

          <nav className="flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
            <button
              id="tab-packages-btn"
              onClick={() => setActiveTab('packages')}
              className={`flex items-center space-x-2.5 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold w-full transition-all shrink-0 ${
                activeTab === 'packages'
                  ? 'bg-orange-600 text-white shadow-md shadow-orange-500/10'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-orange-600'
              }`}
            >
              <Compass className="h-4.5 w-4.5" />
              <span>{language === 'hi' ? 'पैकेज प्रबंधक' : 'Manage Packages'}</span>
              <span className="ml-auto font-sans bg-black/10 text-current text-[10px] px-2 py-0.5 rounded-full">{packages.length}</span>
            </button>

            <button
              id="tab-vehicles-btn"
              onClick={() => setActiveTab('vehicles')}
              className={`flex items-center space-x-2.5 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold w-full transition-all shrink-0 ${
                activeTab === 'vehicles'
                  ? 'bg-orange-600 text-white shadow-md shadow-orange-500/10'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-orange-600'
              }`}
            >
              <Bus className="h-4.5 w-4.5" />
              <span>{language === 'hi' ? 'वाहन प्रबंधन' : 'Vehicle Fleet'}</span>
              <span className="ml-auto font-sans bg-black/10 text-current text-[10px] px-2 py-0.5 rounded-full">{vehicles.length}</span>
            </button>

            <button
              id="tab-enquiries-btn"
              onClick={() => setActiveTab('enquiries')}
              className={`flex items-center space-x-2.5 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold w-full transition-all shrink-0 ${
                activeTab === 'enquiries'
                  ? 'bg-orange-600 text-white shadow-md shadow-orange-500/10'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-orange-600'
              }`}
            >
              <Users className="h-4.5 w-4.5" />
              <span>{language === 'hi' ? 'बुकिंग पूछताछ' : 'Enquiries'}</span>
              <span className="ml-auto font-sans bg-black/10 text-current text-[10px] px-2 py-0.5 rounded-full">
                {enquiries.filter(e => e.status === 'Pending').length} / {enquiries.length}
              </span>
            </button>

            <button
              id="tab-profile-btn"
              onClick={() => setActiveTab('profile')}
              className={`flex items-center space-x-2.5 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold w-full transition-all shrink-0 ${
                activeTab === 'profile'
                  ? 'bg-orange-600 text-white shadow-md shadow-orange-500/10'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-orange-600'
              }`}
            >
              <User className="h-4.5 w-4.5" />
              <span>{language === 'hi' ? 'संचालक प्रोफ़ाइल' : 'Owner Profile'}</span>
            </button>
          </nav>

          <button
            onClick={onLogout}
            className="flex items-center justify-center space-x-2 w-full py-3 border border-red-200 hover:bg-red-50 text-red-600 text-xs font-bold rounded-xl transition-colors mt-4"
          >
            <LogOut className="h-4 w-4" />
            <span>{language === 'hi' ? 'लॉगआउट करें' : 'Exit Admin Session'}</span>
          </button>
        </aside>

        {/* Workspace Display Area */}
        <main className="flex-1 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
          
          {/* TAB 1: TOUR PACKAGES MANAGER */}
          {activeTab === 'packages' && (
            <div id="workspace-packages" className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-stone-100">
                <div>
                  <h3 className="text-xl font-extrabold text-stone-900">{language === 'hi' ? 'तीर्थ यात्रा पैकेज सूची' : 'Tour Packages Management'}</h3>
                  <p className="text-xs text-gray-500 mt-1">{language === 'hi' ? 'अमरनाथ, रामायण, चारधाम एवं नर्मदा परिक्रमा पैकेज संपादन' : 'Add, edit, or remove holy tour itineraries'}</p>
                </div>
                <button
                  id="add-package-trigger"
                  onClick={openAddPackageForm}
                  className="inline-flex items-center space-x-1.5 px-4 py-2.5 bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold rounded-xl shadow transition-colors"
                >
                  <Plus className="h-4 w-4" />
                  <span>{language === 'hi' ? 'नया पैकेज जोड़ें' : 'Create Package'}</span>
                </button>
              </div>

              {/* Package Add/Edit Form Overlay Modal */}
              {isPackageFormOpen && (
                <form id="package-editor-form" onSubmit={handlePackageSubmit} className="bg-[#FDFCF0] border border-slate-200 p-6 rounded-2xl space-y-6 animate-fade-in shadow-sm">
                  <div className="flex items-center justify-between border-b border-stone-200 pb-3">
                    <h4 className="text-sm font-bold text-orange-800 uppercase tracking-wider flex items-center space-x-2">
                      <FileText className="h-4.5 w-4.5" />
                      <span>{editingPackageId ? (language === 'hi' ? 'पैकेज संपादित करें' : 'Edit Itinerary') : (language === 'hi' ? 'नया यात्रा पैकेज बनाएं' : 'Create New Holy Itinerary')}</span>
                    </h4>
                    <button 
                      type="button" 
                      onClick={() => setIsPackageFormOpen(false)}
                      className="text-stone-400 hover:text-stone-600"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Hindi Title */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">यात्रा नाम (Hindi) *</label>
                      <input
                        type="text" required value={nameHi} onChange={(e) => setNameHi(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm font-medium"
                        placeholder="उदा: अमरनाथ पावन यात्रा"
                      />
                    </div>
                    {/* English Title */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">Tour Name (English) *</label>
                      <input
                        type="text" required value={nameEn} onChange={(e) => setNameEn(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm font-medium"
                        placeholder="e.g. Divine Amarnath Yatra"
                      />
                    </div>
                  </div>

                  {/* Package Image Link */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                      {language === 'hi' ? 'यात्रा फोटो URL (वैकल्पिक)' : 'Tour Image URL (Optional)'}
                    </label>
                    <input
                      type="text"
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm font-medium"
                      placeholder="https://images.unsplash.com/photo-..."
                    />
                    <p className="text-[10px] text-gray-400 font-medium leading-relaxed">
                      {language === 'hi' 
                        ? 'छवि का प्रत्यक्ष लिंक डालें (जैसे Unsplash या Imgur से)। खाली रहने पर धार्मिक स्थलों के आधार पर डिफ़ॉल्ट सुंदर फोटो उपयोग होगी।' 
                        : 'Provide a direct link to an image (e.g. from Unsplash or Imgur). A relevant spiritual photo is used as fallback if left empty.'}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {/* Departure Date */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">प्रस्थान तिथि (Departure) *</label>
                      <input
                        type="date" required value={departureDate} onChange={(e) => setDepartureDate(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm font-medium font-sans"
                      />
                    </div>
                    {/* Hindi Duration */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">अवधि (Hindi) *</label>
                      <input
                        type="text" required value={durationHi} onChange={(e) => setDurationHi(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm font-medium"
                        placeholder="उदा: 10 से 12 दिन"
                      />
                    </div>
                    {/* English Duration */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">Duration (English) *</label>
                      <input
                        type="text" required value={durationEn} onChange={(e) => setDurationEn(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm font-medium"
                        placeholder="e.g. 10 to 12 Days"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Lower Price */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">लोअर स्लीपर किराया (₹ Lower Sleeper) *</label>
                      <input
                        type="number" required value={priceLower} onChange={(e) => setPriceLower(Number(e.target.value) || 0)}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm font-medium font-sans"
                      />
                    </div>
                    {/* Upper Price */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">अपर स्लीपर किराया (₹ Upper Sleeper) *</label>
                      <input
                        type="number" required value={priceUpper} onChange={(e) => setPriceUpper(Number(e.target.value) || 0)}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm font-medium font-sans"
                      />
                    </div>
                  </div>

                  {/* Route stop list input */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">यात्रा मार्ग (Hindi - स्वल्पविराम ',' द्वारा अलग करें)</label>
                      <textarea
                        rows={2} value={routeHi} onChange={(e) => setRouteHi(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm font-medium"
                        placeholder="उदा: जबलपुर, मथुरा, अमृतसर, वैष्णोदेवी"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">Route Map (English - Separate by comma ',')</label>
                      <textarea
                        rows={2} value={routeEn} onChange={(e) => setRouteEn(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm font-medium"
                        placeholder="e.g. Jabalpur, Mathura, Amritsar, Vaishnodevi"
                      />
                    </div>
                  </div>

                  {/* Food and Accomodation */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">भोजन विवरण (Bilingual Hindi/English)</label>
                      <input
                        type="text" value={foodHi} onChange={(e) => setFoodHi(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm font-medium"
                        placeholder="भोजन विवरण"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">रहने की व्यवस्था (Accommodation)</label>
                      <input
                        type="text" value={accommodationHi} onChange={(e) => setAccommodationHi(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm font-medium"
                        placeholder="धर्मशाला / होटल व्यवस्था"
                      />
                    </div>
                  </div>

                  {/* Rules / Notes */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">महत्वपूर्ण नियम (Hindi - लाइन द्वारा अलग करें)</label>
                      <textarea
                        rows={4} value={notesHi} onChange={(e) => setNotesHi(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 text-xs font-medium"
                        placeholder="हर लाइन पर एक नियम लिखें"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">Terms & Rules (English - Split by New Line)</label>
                      <textarea
                        rows={4} value={notesEn} onChange={(e) => setNotesEn(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 text-xs font-medium"
                        placeholder="One rule per line"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end space-x-3 pt-2">
                    <button
                      type="button" onClick={() => setIsPackageFormOpen(false)}
                      className="px-4 py-2 border border-stone-200 rounded-lg text-xs font-semibold text-stone-500 hover:bg-stone-100"
                    >
                      {language === 'hi' ? 'रद्द करें' : 'Cancel'}
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold rounded-lg shadow"
                    >
                      {language === 'hi' ? 'सुरक्षित सहेजें' : 'Save Changes'}
                    </button>
                  </div>
                </form>
              )}

              {/* Package List Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {packages.map((pkg) => (
                  <div key={pkg.id} className="border border-stone-200 p-5 rounded-2xl hover:border-orange-200 bg-white shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded">
                          {pkg.departureDate}
                        </span>
                        <div className="flex space-x-1.5">
                          <button
                            onClick={() => openEditPackageForm(pkg)}
                            className="p-1.5 text-stone-500 hover:text-orange-600 hover:bg-orange-50 rounded"
                            title="Edit"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => onDeletePackage(pkg.id)}
                            className="p-1.5 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded"
                            title="Delete"
                          >
                            <Trash className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      <h4 className="text-base font-bold text-stone-900 mt-2">
                        {language === 'hi' ? pkg.nameHi : pkg.nameEn}
                      </h4>
                      <p className="text-xs text-stone-500 mt-1 line-clamp-2">
                        Route: {pkg.routeEn.join(' ➔ ')}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-stone-100 pt-3 mt-4 text-xs font-bold font-sans text-orange-600">
                      <span>Lower: ₹{pkg.priceLower.toLocaleString()}</span>
                      <span className="text-stone-300">|</span>
                      <span>Upper: ₹{pkg.priceUpper.toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: VEHICLE FLEET MANAGER */}
          {activeTab === 'vehicles' && (
            <div id="workspace-vehicles" className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-stone-100">
                <div>
                  <h3 className="text-xl font-extrabold text-stone-900">{language === 'hi' ? 'वाहन बेड़ा संपादन' : 'Fleet Vehicle Management'}</h3>
                  <p className="text-xs text-gray-500 mt-1">{language === 'hi' ? 'नवीनतम बसें, लक्जरी स्लीपर और एयर सस्पेंशन गाड़ियाँ जोड़ें' : 'Manage travel buses and specifications'}</p>
                </div>
                <button
                  id="add-vehicle-trigger"
                  onClick={() => setIsVehicleFormOpen(!isVehicleFormOpen)}
                  className="inline-flex items-center space-x-1.5 px-4 py-2.5 bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold rounded-xl shadow transition-colors"
                >
                  <Plus className="h-4 w-4" />
                  <span>{language === 'hi' ? 'नया वाहन जोड़ें' : 'Register Vehicle'}</span>
                </button>
              </div>

              {isVehicleFormOpen && (
                <form id="vehicle-register-form" onSubmit={handleVehicleSubmit} className="bg-stone-50 border border-orange-100 p-5 rounded-2xl space-y-4 animate-fade-in">
                  <h4 className="text-xs font-bold text-orange-800 uppercase tracking-wider">{language === 'hi' ? 'वाहन क्रेडेंशियल भरें' : 'Fill Vehicle Spec Sheets'}</h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-gray-700">वाहन का नाम (Bus Name) *</label>
                      <input
                        type="text" required value={vehName} onChange={(e) => setVehName(e.target.value)}
                        className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-sm font-medium"
                        placeholder="e.g. Yatra Special Air Suspension"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-700">प्रकार (Type)</label>
                        <input
                          type="text" required value={vehType} onChange={(e) => setVehType(e.target.value)}
                          className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-sm font-medium"
                          placeholder="e.g. Sleeper Bus"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-700">सीट संख्या (Seats)</label>
                        <input
                          type="number" required value={vehSeats} onChange={(e) => setVehSeats(Number(e.target.value) || 0)}
                          className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-sm font-medium font-sans"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-gray-700">AC या Non-AC</label>
                      <select
                        value={vehAc} onChange={(e) => setVehAc(e.target.value as 'AC' | 'Non-AC')}
                        className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-sm font-medium"
                      >
                        <option value="AC">AC</option>
                        <option value="Non-AC">Non-AC</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-gray-700">किराया दर प्रति किमी (₹/Km)</label>
                      <input
                        type="number" value={vehPriceKm} onChange={(e) => setVehPriceKm(Number(e.target.value) || 0)}
                        className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-sm font-medium font-sans"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-gray-700">पंजीकरण संख्या (Reg No) *</label>
                      <input
                        type="text" required value={vehReg} onChange={(e) => setVehReg(e.target.value)}
                        className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-sm font-medium"
                        placeholder="MP-20-HA-XXXX"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-700 font-sans">सुविधाएं (Features - Separate with comma ',')</label>
                    <input
                      type="text" value={vehFeatures} onChange={(e) => setVehFeatures(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg border border-gray-200 text-sm font-medium"
                      placeholder="e.g. Charging ports, spiritual audio, soft suspensions"
                    />
                  </div>

                  <div className="flex justify-end space-x-2 pt-2">
                    <button
                      type="button" onClick={() => setIsVehicleFormOpen(false)}
                      className="px-3 py-1.5 border border-stone-200 rounded text-xs"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-orange-600 text-white rounded text-xs font-bold"
                    >
                      Save Bus
                    </button>
                  </div>
                </form>
              )}

              {/* Vehicles List Table */}
              <div className="overflow-x-auto border border-stone-100 rounded-2xl shadow-sm">
                <table className="min-w-full divide-y divide-stone-200 text-left text-xs">
                  <thead className="bg-stone-50 font-bold uppercase tracking-wider text-stone-500">
                    <tr>
                      <th className="px-6 py-4">वाहन (Vehicle)</th>
                      <th className="px-6 py-4">पंजीकरण (Reg No)</th>
                      <th className="px-6 py-4">श्रेणी (AC Type)</th>
                      <th className="px-6 py-4">सीटें (Seats)</th>
                      <th className="px-6 py-4">दर (Fare/Km)</th>
                      <th className="px-6 py-4">कार्रवाई (Action)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 bg-white">
                    {vehicles.map((v) => (
                      <tr key={v.id} className="hover:bg-stone-50/50">
                        <td className="px-6 py-4 font-bold text-stone-950">{v.name}</td>
                        <td className="px-6 py-4 font-mono font-medium">{v.registrationNumber}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded text-[10px] font-bold ${v.acType === 'AC' ? 'bg-blue-50 text-blue-700 border border-blue-100' : 'bg-amber-50 text-amber-700 border border-amber-100'}`}>
                            {v.acType}
                          </span>
                        </td>
                        <td className="px-6 py-4 font-sans font-semibold">{v.seats}</td>
                        <td className="px-6 py-4 font-sans font-semibold">₹{v.pricePerKm}/km</td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => onDeleteVehicle(v.id)}
                            className="p-1 hover:text-red-600 text-stone-400 rounded transition-colors"
                            title="Remove"
                          >
                            <Trash className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: BOOKING ENQUIRIES TABLE */}
          {activeTab === 'enquiries' && (
            <div id="workspace-enquiries" className="space-y-6">
              <div className="pb-4 border-b border-stone-100">
                <h3 className="text-xl font-extrabold text-stone-900">{language === 'hi' ? 'श्रद्धालु बुकिंग अनुरोध सूची' : 'Spiritual Enquiries Log'}</h3>
                <p className="text-xs text-gray-500 mt-1">{language === 'hi' ? 'वेबसाइट से प्राप्त सभी बुकिंग पूछताछ को प्रबंधित करें।' : 'Review pilgrim applications submitted from the contact form'}</p>
              </div>

              <div className="overflow-x-auto border border-stone-100 rounded-2xl shadow-sm">
                <table className="min-w-full divide-y divide-stone-200 text-left text-xs">
                  <thead className="bg-stone-50 font-bold uppercase tracking-wider text-stone-500">
                    <tr>
                      <th className="px-4 py-4">यात्री विवरण (Pilgrim)</th>
                      <th className="px-4 py-4">पैकेज (Tour)</th>
                      <th className="px-4 py-4">बर्थ प्रकार (Seat)</th>
                      <th className="px-4 py-4">संदेश (Note)</th>
                      <th className="px-4 py-4">स्थिति (Status)</th>
                      <th className="px-4 py-4 text-center">कार्रवाई (Actions)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 bg-white">
                    {enquiries.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="text-center py-8 text-stone-400 font-medium">
                          {language === 'hi' ? 'कोई बुकिंग अनुरोध प्राप्त नहीं हुआ।' : 'No enquiries logged yet.'}
                        </td>
                      </tr>
                    ) : (
                      enquiries.map((e) => {
                        const enqDate = new Date(e.timestamp).toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-IN', {
                          day: 'numeric',
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit'
                        });
                        return (
                          <tr key={e.id} className="hover:bg-stone-50/50">
                            <td className="px-4 py-4">
                              <div className="font-bold text-stone-950">{e.name}</div>
                              <div className="text-[11px] text-gray-500 font-sans mt-0.5 font-medium">Mob: {e.mobile}</div>
                              <div className="text-[10px] text-stone-400 font-mono mt-0.5">{enqDate}</div>
                            </td>
                            <td className="px-4 py-4">
                              <div className="font-semibold text-stone-800 line-clamp-1">{e.packageName}</div>
                              <div className="text-[10px] text-gray-400 font-medium font-sans">{e.travellerCount} pax</div>
                            </td>
                            <td className="px-4 py-4 font-semibold text-stone-800">
                              {e.seatType === 'Lower' ? (language === 'hi' ? 'निचला (Lower)' : 'Lower') : (language === 'hi' ? 'ऊपरी (Upper)' : 'Upper')}
                            </td>
                            <td className="px-4 py-4 text-stone-600 max-w-[150px] truncate" title={e.message}>
                              {e.message || '-'}
                            </td>
                            <td className="px-4 py-4">
                              <span className={`inline-flex px-2 py-1 rounded text-[10px] font-bold ${
                                e.status === 'Pending' 
                                  ? 'bg-amber-50 text-amber-700 border border-amber-100'
                                  : e.status === 'Contacted'
                                  ? 'bg-green-50 text-green-700 border border-green-100'
                                  : 'bg-red-50 text-red-700 border border-red-100'
                              }`}>
                                {e.status}
                              </span>
                            </td>
                            <td className="px-4 py-4">
                              <div className="flex items-center justify-center space-x-1">
                                <button
                                  onClick={() => onUpdateEnquiryStatus(e.id, 'Contacted')}
                                  className="p-1 text-stone-400 hover:text-green-600 rounded hover:bg-green-50"
                                  title="Mark Contacted"
                                >
                                  <Check className="h-4 w-4" />
                                </button>
                                <button
                                  onClick={() => onUpdateEnquiryStatus(e.id, 'Cancelled')}
                                  className="p-1 text-stone-400 hover:text-red-500 rounded hover:bg-red-50"
                                  title="Mark Cancelled"
                                >
                                  <X className="h-4 w-4" />
                                </button>
                                <button
                                  onClick={() => onDeleteEnquiry(e.id)}
                                  className="p-1 text-stone-400 hover:text-stone-700 rounded hover:bg-stone-50"
                                  title="Delete Permanent"
                                >
                                  <Trash className="h-4 w-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div id="workspace-profile" className="space-y-8 animate-fade-in">
              <div className="pb-4 border-b border-stone-100">
                <h3 className="text-xl font-extrabold text-stone-900">
                  {language === 'hi' ? 'संचालक प्रोफ़ाइल अनुकूलन' : 'Owner Profile Control'}
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  {language === 'hi' 
                    ? 'वेबसाइट पर प्रदर्शित होने वाली श्री जितेन्द्र भैया की फोटो एवं नाम को सीधे बदलें।' 
                    : 'Customize Shriram/Jitendra Bhaiya photo URL and display titles in real-time across the platform.'}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left Column: Live Card Preview of how they look on the platform */}
                <div className="lg:col-span-5 bg-gradient-to-br from-amber-50 to-orange-50/50 p-6 rounded-3xl border border-amber-100 shadow-sm space-y-6">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-orange-600">
                      {language === 'hi' ? 'लाइव प्रीव्यू' : 'LIVE CARD PREVIEW'}
                    </span>
                    <h4 className="text-sm font-bold text-gray-800 mt-0.5">
                      {language === 'hi' ? 'वेबसाइट पर इस तरह दिखेगा' : 'How it appears on website'}
                    </h4>
                  </div>

                  <div className="bg-white rounded-2xl border border-slate-200/60 p-5 flex flex-col items-center text-center shadow-sm max-w-sm mx-auto">
                    <div className="relative h-32 w-32 rounded-full overflow-hidden border-2 border-amber-500 shadow-md bg-orange-50">
                      <img 
                        src={ownerFormPhoto || '/src/assets/images/jitendra_bhaiya.jpg'} 
                        alt={language === 'hi' ? ownerFormNameHi : ownerFormNameEn} 
                        className="h-full w-full object-cover"
                        onError={(e) => {
                          // fallback
                          (e.currentTarget as HTMLImageElement).src = '/src/assets/images/jitendra_bhaiya.jpg';
                        }}
                      />
                    </div>
                    <div className="mt-4">
                      <span className="text-orange-600 text-[9px] font-bold tracking-widest uppercase block mb-1">
                        {language === 'hi' ? 'संस्थापक एवं संचालक' : 'FOUNDER & TRAVEL DIRECTOR'}
                      </span>
                      <h5 className="text-base font-extrabold text-gray-900">
                        {language === 'hi' ? ownerFormNameHi || 'श्री जितेन्द्र भैया' : ownerFormNameEn || 'Shri Jitendra Bhaiya'}
                      </h5>
                      <p className="text-[11px] text-gray-400 font-medium mt-1 leading-relaxed">
                        {language === 'hi' 
                          ? 'पवन पुत्र ट्रैवल्स जबलपुर, मध्य प्रदेश' 
                          : 'Pawan Putra Travels Jabalpur, Madhya Pradesh'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Column: Editing Form */}
                <form id="owner-profile-form" onSubmit={handleOwnerFormSubmit} className="lg:col-span-7 bg-white border border-slate-200 p-6 rounded-3xl shadow-sm space-y-5">
                  <h4 className="text-sm font-bold text-stone-800 uppercase tracking-wider">
                    {language === 'hi' ? 'प्रोफ़ाइल विवरण संपादित करें' : 'Edit Profile Credentials'}
                  </h4>

                  {/* Owner Photo Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                      {language === 'hi' ? 'संचालक फोटो URL *' : 'Owner Photo URL *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={ownerFormPhoto}
                      onChange={(e) => setOwnerFormPhoto(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-orange-500"
                      placeholder="e.g. /src/assets/images/jitendra_bhaiya.jpg"
                    />
                    <p className="text-[10px] text-gray-400 font-medium leading-relaxed">
                      {language === 'hi' 
                        ? 'छवि का प्रत्यक्ष लिंक डालें या डिफ़ॉल्ट छवि का उपयोग करने के लिए "/src/assets/images/jitendra_bhaiya.jpg" रखें।' 
                        : 'Provide a direct link to an image or keep "/src/assets/images/jitendra_bhaiya.jpg" to use the high-fidelity local portrait.'}
                    </p>
                  </div>

                  {/* Owner Name Hindi */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                      {language === 'hi' ? 'संचालक का नाम (हिंदी) *' : 'Owner Name (Hindi) *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={ownerFormNameHi}
                      onChange={(e) => setOwnerFormNameHi(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-orange-500"
                    />
                  </div>

                  {/* Owner Name English */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
                      {language === 'hi' ? 'संचालक का नाम (English) *' : 'Owner Name (English) *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={ownerFormNameEn}
                      onChange={(e) => setOwnerFormNameEn(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-orange-500"
                    />
                  </div>

                  {/* Save feedback & Save button */}
                  <div className="pt-4 border-t border-stone-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      {saveSuccess && (
                        <div className="bg-green-50 border border-green-200 text-green-700 text-[11px] font-bold py-1.5 px-3 rounded-xl animate-fade-in flex items-center space-x-1.5">
                          <Check className="h-4 w-4 shrink-0 text-green-600" />
                          <span>{language === 'hi' ? 'प्रोफ़ाइल विवरण अपडेट हो गया है!' : 'Credentials saved successfully!'}</span>
                        </div>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="px-6 py-2.5 text-xs font-extrabold rounded-xl text-white bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 shadow-md transition-colors whitespace-nowrap self-end sm:self-auto"
                    >
                      {language === 'hi' ? 'विवरण सुरक्षित करें' : 'Save Changes'}
                    </button>
                  </div>

                </form>

              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
