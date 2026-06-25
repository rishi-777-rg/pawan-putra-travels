import { TourPackage, Vehicle, Enquiry } from './types';

export const INITIAL_PACKAGES: TourPackage[] = [
  {
    id: 'amarnath-2026',
    nameHi: 'अमरनाथ यात्रा',
    nameEn: 'Amarnath Yatra',
    departureDate: '2026-07-01',
    durationHi: '10 से 12 दिन',
    durationEn: '10 to 12 Days',
    priceUpper: 16000,
    priceLower: 18000,
    vehicleHi: '2x2 एसी स्लीपर कोच बस, एयर सस्पेंशन, यात्रा स्पेशल',
    vehicleEn: '2x2 AC Sleeper Coach Bus, Air Suspension, Yatra Special',
    routeHi: [
      'जबलपुर',
      'मथुरा',
      'अमृतसर',
      'जलियांवाला बाग',
      'कुरुक्षेत्र',
      'वाघा बॉर्डर',
      'वैष्णोदेवी',
      'अमरनाथ'
    ],
    routeEn: [
      'Jabalpur',
      'Mathura',
      'Amritsar',
      'Jallianwala Bagh',
      'Kurukshetra',
      'Wagah Border',
      'Vaishno Devi',
      'Amarnath'
    ],
    foodHi: 'एक टाइम चाय, नाश्ता, शुद्ध शाकाहारी भोजन, एवं शाम की चाय',
    foodEn: 'One time Tea, Breakfast, Pure Vegetarian Meals, and Evening Tea',
    accommodationHi: 'धार्मिक स्थलों पर सामूहिक व्यवस्था हॉल में रहेगी',
    accommodationEn: 'Collective stay arrangement in Halls at pilgrimage sites',
    notesHi: [
      'बुकिंग चालू है, ₹5,000 एडवांस जमाकर सीट सुनिश्चित करें।',
      'जहां बस का मार्ग नहीं है, वहां का खर्च यात्रियों का स्वयं का होगा।',
      'रात्रि ठहरने की सामूहिक व्यवस्था हॉल में रहेगी।',
      'अपना आधार कार्ड अवश्य रखें।',
      'किसी भी प्राकृतिक आपदा के लिए पवन पुत्र ट्रैवल्स जिम्मेदार नहीं है।',
      'जम्मू बालटाल से अमरनाथ आने-जाने का भोजन एवं रहना यात्री का स्वयं का होगा।'
    ],
    notesEn: [
      'Booking is open, secure your seat by paying ₹5,000 advance.',
      'Where the bus route is not accessible, expenses will be borne by the travellers themselves.',
      'Night stay will be in common halls.',
      'Must carry your Aadhaar Card.',
      'Pawan Putra Travels is not responsible for any natural disasters.',
      'Food and lodging during the trek/commute from Jammu Baltal to Amarnath will be borne by the travellers.'
    ]
  },
  {
    id: 'ramayan-2026',
    nameHi: 'रामायण यात्रा (दक्षिण भारत दर्शन + 8 ज्योतिर्लिंग)',
    nameEn: 'Ramayan Yatra (South India Tour + 8 Jyotirlingas)',
    departureDate: '2026-08-01',
    durationHi: '16 से 18 दिन',
    durationEn: '16 to 18 Days',
    priceUpper: 22000,
    priceLower: 24000,
    vehicleHi: '2x2 एसी स्लीपर कोच बस, एयर सस्पेंशन',
    vehicleEn: '2x2 AC Sleeper Coach Bus, Air Suspension',
    routeHi: [
      'जबलपुर',
      'श्रीशैलम (मल्लिकार्जुन)',
      'तिरुपति बालाजी',
      'रामटेक',
      'मदुरै (मीनाक्षी मंदिर)',
      'रामेश्वरम',
      'कन्याकुमारी',
      'नासिक (पंचवटी)'
    ],
    routeEn: [
      'Jabalpur',
      'Srisailam (Mallikarjuna)',
      'Tirupati Balaji',
      'Ramtek',
      'Madurai (Meenakshi Temple)',
      'Rameshwaram',
      'Kanyakumari',
      'Nashik (Panchavati)'
    ],
    foodHi: 'हर दिन शुद्ध सात्विक चाय, नाश्ता, भोजन',
    foodEn: 'Daily pure Satvik Tea, Breakfast, and Meals',
    accommodationHi: 'धार्मिक स्थलों पर हॉल एवं यात्री अपने से रूम ले सकते हैं',
    accommodationEn: 'Hall stay at religious places; travellers can optionally book private rooms at their own expense',
    darshanSthalHi: [
      'श्री मल्लिकार्जुन – श्रीशैलम (ज्योतिर्लिंग)',
      'श्री भीमाशंकर – महाराष्ट्र (ज्योतिर्लिंग)',
      'श्री त्र्यंकेश्वर – नासिक (ज्योतिर्लिंग)',
      'श्री घृष्णेश्वर – एलोरा (ज्योतिर्लिंग)',
      'श्री परली वैजनाथ धाम (ज्योतिर्लिंग)',
      'श्री ओमकारेश्वर – मध्यप्रदेश (ज्योतिर्लिंग)',
      'श्री महाकालेश्वर – मध्यप्रदेश (ज्योतिर्लिंग)',
      'श्री रामेश्वरम – तमिलनाडु (ज्योतिर्लिंग)',
      'रामटेक (रामायण स्थल)',
      'किष्किंधा (रामायण स्थल)',
      'पंचवटी सरोवर (रामायण स्थल)',
      'कन्याकुमारी (रामायण स्थल)',
      'धनुषकोटि (रामायण स्थल)',
      'बाली सुग्रीव गुफा अंजनी पर्वत (रामायण स्थल)',
      'ऋष्यमूक पर्वत (रामायण स्थल)',
      'नासिक (पंचवटी) (रामायण स्थल)',
      'रामेश्वर (रामायण स्थल)',
      'हनुमान जन्मस्थल (अंजली पर्वत) (रामायण स्थल)',
      'तिरुपति बालाजी (प्रसिद्ध स्थल)',
      'वेलूर स्वर्ण मंदिर (प्रसिद्ध स्थल)',
      'कांचीपुरम - शिव काशी विष्णु काशी (प्रसिद्ध स्थल)',
      'श्रीरंगम (प्रसिद्ध स्थल)',
      'पद्मनाभस्वामी मंदिर – केरल (प्रसिद्ध स्थल)',
      'मदुरै मीनाक्षी मंदिर (प्रसिद्ध स्थल)'
    ],
    darshanSthalEn: [
      'Shri Mallikarjuna – Srisailam (Jyotirlinga)',
      'Shri Bhimashankar – Maharashtra (Jyotirlinga)',
      'Shri Trimbakeshwar – Nashik (Jyotirlinga)',
      'Shri Grishneshwar – Ellora (Jyotirlinga)',
      'Shri Parli Vaijnath Dham (Jyotirlinga)',
      'Shri Omkareshwar – Madhya Pradesh (Jyotirlinga)',
      'Shri Mahakaleshwar – Madhya Pradesh (Jyotirlinga)',
      'Shri Rameshwaram – Tamil Nadu (Jyotirlinga)',
      'Ramtek (Ramayan Site)',
      'Kishkindha (Ramayan Site)',
      'Panchavati Sarovar (Ramayan Site)',
      'Kanyakumari (Ramayan Site)',
      'Dhanushkodi (Ramayan Site)',
      'Bali Sugreev Caves Anjani Parvat (Ramayan Site)',
      'Rishyamook Parvat (Ramayan Site)',
      'Nashik Panchavati (Ramayan Site)',
      'Rameshwar (Ramayan Site)',
      'Hanuman Birthplace Anjali Parvat (Ramayan Site)',
      'Tirupati Balaji (Famous Site)',
      'Vellore Golden Temple (Famous Site)',
      'Kanchipuram - Shiva Kanchi Vishnu Kanchi (Famous Site)',
      'Srirangam (Famous Site)',
      'Padmanabhaswamy Temple – Kerala (Famous Site)',
      'Madurai Meenakshi Temple (Famous Site)'
    ],
    notesHi: [
      'बुकिंग चालू है, ₹5,000 एडवांस जमाकर सीट सुनिश्चित करें।',
      'कुल 24 ऐतिहासिक एवं धार्मिक स्थलों के दर्शन कराए जाएंगे, जिसमें 8 ज्योतिर्लिंग और 10 रामायण स्थल शामिल हैं।',
      'रात्रि विश्राम हॉल में रहेगा, निजी कमरे की व्यवस्था यात्री स्वयं के खर्च पर कर सकते हैं।',
      'अपना ओरिजिनल आधार कार्ड साथ अवश्य रखें।'
    ],
    notesEn: [
      'Booking is open, secure your seat by paying ₹5,000 advance.',
      'Full darshan of 24 historic and religious sites, including 8 Jyotirlingas and 10 Ramayan sites.',
      'Night stay in shared halls; private room arrangements can be made individually by travellers.',
      'Please keep your original Aadhaar Card with you.'
    ]
  },
  {
    id: 'chardham-2026',
    nameHi: 'चारधाम यात्रा',
    nameEn: 'Chardham Yatra',
    departureDate: '2026-10-01',
    durationHi: '15 दिन',
    durationEn: '15 Days',
    priceUpper: 22000,
    priceLower: 20000,
    vehicleHi: '2x2 एसी स्लीपर कोच बस, एयर सस्पेंशन, चारधाम यात्रा स्पेशल',
    vehicleEn: '2x2 AC Sleeper Coach Bus, Air Suspension, Chardham Yatra Special',
    routeHi: [
      'यमुनोत्री',
      'गंगोत्री',
      'केदारनाथ',
      'बद्रीनाथ',
      'मथुरा',
      'वृंदावन',
      'नेमीशारण'
    ],
    routeEn: [
      'Yamunotri',
      'Gangotri',
      'Kedarnath',
      'Badrinath',
      'Mathura',
      'Vrindavan',
      'Naimisharanya'
    ],
    foodHi: 'शुद्ध सात्विक भोजन, चाय, नाश्ता',
    foodEn: 'Pure Satvik Meals, Tea, and Breakfast',
    accommodationHi: 'धार्मिक स्थलों पर हॉल एवं यात्री अपने से रूम ले सकते हैं',
    accommodationEn: 'Collective stay in Halls; travellers can optionally book private rooms',
    upcomingTour: {
      date: '2026-11-24',
      nameHi: 'नर्मदा परिक्रमा (सोमनाथ द्वारका सहित)',
      nameEn: 'Narmada Parikrama (Including Somnath & Dwarka)'
    },
    notesHi: [
      'बुकिंग चालू है, ₹5,000 एडवांस जमाकर सीट सुनिश्चित करें।',
      'पवित्र चार धाम के साथ ब्रज भूमि (मथुरा-वृंदावन) एवं तपोभूमि नेमीशारण्य के विशेष दर्शन।',
      'यात्री अपने स्वास्थ्य प्रमाणपत्र व आवश्यक दवाएं साथ रखें।'
    ],
    notesEn: [
      'Booking is open, secure your seat by paying ₹5,000 advance.',
      'Along with the holy Char Dham, special darshan of Braj Bhoomi (Mathura-Vrindavan) and Tapobhoomi Naimisharanya.',
      'Travellers should carry their health fitness certificate and essential medicines.'
    ]
  },
  {
    id: 'narmada-2026',
    nameHi: 'नर्मदा परिक्रमा (सोमनाथ द्वारका सहित)',
    nameEn: 'Narmada Parikrama (Including Somnath & Dwarka)',
    departureDate: '2026-11-24',
    durationHi: '18 दिन',
    durationEn: '18 Days',
    priceUpper: 12000,
    priceLower: 14000,
    vehicleHi: 'लक्जरी 2x2 स्लीपर बस',
    vehicleEn: 'Luxury 2x2 Sleeper Bus',
    routeHi: [
      'बरमान घाट से प्रस्थान', 'भेड़ाघाट', 'अमरकंटक', 'जालेश्वर महादेव', 'माई की बगिया', 'सोनभद्र उद्गम',
      'दक्षिण तट यात्रा', 'डिंडोरी घाट', 'मंडला महाराजपुर घाट', 'बरमा', 'डोतेश्वर', 'होशंगाबाद घाट',
      'सेठानी घाट', 'खंडवा धूनी वाले बाबाजी', 'ओंकारेश्वर', 'बड़वानी', 'प्रकाशा', 'त्रिवेणी संगम',
      'केदारेश्वर दर्शन', 'दत्तेश्वर महादेव', 'दक्षिण काशी', 'अंकलेश्वर', 'रामकुंड', 'बलवला कुंड',
      'सूरज कुंड', 'हनुमान टेकरी', 'कोटेश्वर', 'विमलेश्वर', 'कटपुर (खम्बात की खाड़ी नाव द्वारा समुद्र पार)',
      'मीठी तलाई', 'जोतेश्वर मंदिर', 'भड़ौच', 'नीलकंठेश्वर', 'महादेव', 'नर्मदा दर्शन', 'सोमनाथ (ज्योतिर्लिंग)',
      'सुदामापुरी', 'पारेखदर', 'छाप द्वारका', 'मूल द्वारका', 'गोमती संगम स्नान', 'ओखापोर्ट',
      'नाव द्वारा गोपी तालाब', 'नागेश्वर', 'रणछोड़ डाकोर', 'महेश्वर (मंडलेश्वर)', 'नेमावर', 'सकलनपुर',
      'बीजासेनी देवी', 'कुड़नीघाट', 'बरमान घाट समापन', 'ओंकारेश्वर जल अर्पण एवं वापस'
    ],
    routeEn: [
      'Departure from Barman Ghat', 'Bhedaghat', 'Amarkantak', 'Jaleshwar Mahadev', 'Mai ki Bagiya', 'Sonbhadra Origin',
      'South Bank Route', 'Dindori Ghat', 'Mandla Maharajpur Ghat', 'Barma', 'Doteshwar', 'Hoshangabad Ghat',
      'Sethani Ghat', 'Khandwa Dhuni Wale Babaji', 'Omkareshwar', 'Barwani', 'Prakasha', 'Triveni Sangam',
      'Kedareshwar Darshan', 'Datteshwar Mahadev', 'Dakshin Kashi', 'Ankleshwar', 'Ramkund', 'Balvala Kund',
      'Suraj Kund', 'Hanuman Tekri', 'Koteshwar', 'Vimलेश्वर', 'Katpur (Gulf of Khambhat sea crossing by boat)',
      'Meethi Talai', 'Joteshwar Temple', 'Bharuch', 'Neelkantheshwar', 'Mahadev', 'Narmada Darshan', 'Somnath (Jyotirlinga)',
      'Sudamapuri', 'Parekhdar', 'Chhap Dwarka', 'Mul Dwarka', 'Gomti Sangam Holy Bath', 'Okha Port',
      'Gopi Talab by Boat', 'Nageshwar', 'Ranchhod Dakor', 'Maheshwar (Mandleshwar)', 'Nemawar', 'Salkanpur',
      'Bijaseni Devi', 'Kudnighat', 'Barman Ghat Conclusion', 'Omkareshwar Jal-Arpan & Return'
    ],
    foodHi: '1 टाइम चाय नाश्ता, 1 टाइम भोजन सहित',
    foodEn: 'Includes 1-time Tea & Breakfast and 1-time Meal daily',
    accommodationHi: 'धर्मशाला यात्री की स्वयं की रहेगी',
    accommodationEn: 'Dharamshala/lodging expenses to be managed directly by travellers',
    notesHi: [
      'यात्रा पूरी तरह से यात्रा मैनेजर के निर्देशानुसार होगी।',
      '3 से 10 वर्ष के बच्चों का आधा किराया लगेगा व अलग से सीट नहीं मिलेगी।',
      'धर्मशाला, रिक्शा, नाव एवं स्थानीय परिवहन का किराया यात्री स्वयं देगा।',
      'थाली, लोटा, कटोरी, कमंडल, सफेद धोती, नर्मदा जी की फोटो, चुनरी, 2 जनेऊ, पहनने के कपड़े एवं खाली प्लास्टिक की शीशी (100 ग्राम नर्मदा जल हेतु) साथ लाएं।'
    ],
    notesEn: [
      'The journey will progress strictly according to the Travel Manager\'s schedule.',
      'Children aged 3 to 10 years will be charged half price and will not receive an individual seat.',
      'Expenses for Dharamshala, rickshaw, boat crossing, and local transport must be borne by the travellers.',
      'Bring your own utensils (plate, small bowl, tumbler), white dhoti, Kamandal, Narmada ji photo, chunari, 2 Janeu, clothing, and an empty plastic bottle (for 100g holy water).'
    ]
  }
];

export const INITIAL_VEHICLES: Vehicle[] = [
  {
    id: 'v1',
    name: 'Air Suspension Luxury Sleeper Coach',
    type: 'Sleeper Coach Bus',
    seats: 30,
    acType: 'AC',
    features: ['Air Suspension', '2x2 Premium Sleeper Berths', 'Ample Luggage Space', 'Spiritual Music System'],
    pricePerKm: 24,
    registrationNumber: 'MP-20-HA-7860'
  },
  {
    id: 'v2',
    name: 'Luxury Pilgrim Bus 2x2',
    type: 'Luxury Seating/Sleeper',
    seats: 40,
    acType: 'AC',
    features: ['Comfortable Reclining Seats', 'Yatra Special Custom Body', 'Charging Ports', 'First Aid Kit'],
    pricePerKm: 20,
    registrationNumber: 'MP-20-PA-1008'
  }
];

export const INITIAL_ENQUIRIES: Enquiry[] = [
  {
    id: 'e1',
    name: 'Ramesh Chandra Patel',
    mobile: '9827012345',
    packageId: 'amarnath-2026',
    packageName: 'अमरनाथ यात्रा (Amarnath Yatra)',
    travellerCount: 2,
    seatType: 'Lower',
    message: 'हम पति-पत्नी यात्रा करना चाहते हैं। लोअर स्लीपर सीट बुक करनी है।',
    timestamp: '2026-06-23T10:15:00Z',
    status: 'Pending'
  },
  {
    id: 'e2',
    name: 'Savitri Devi Sahu',
    mobile: '7000812345',
    packageId: 'ramayan-2026',
    packageName: 'रामायण यात्रा (Ramayan Yatra)',
    travellerCount: 4,
    seatType: 'Upper',
    message: 'दक्षिण भारत दर्शन के बारे में अधिक जानकारी चाहिए। क्या हम 4 लोग हैं?',
    timestamp: '2026-06-24T08:30:00Z',
    status: 'Contacted'
  }
];
