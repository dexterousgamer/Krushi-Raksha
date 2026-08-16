import { AppLanguage, CropType, CropGrowthStage, FarmType, FieldVulnerability, FarmerProfile } from '../types';

export interface IndianState {
  id: string;
  nameEn: string;
  nameOr: string;
  nameHi: string;
  region: 'East' | 'North' | 'South' | 'West' | 'Central' | 'Northeast';
}

export interface DistrictOption {
  id: string;
  stateId: string;
  stateName: string;
  name: string;
  nameEn: string;
  nameOr: string;
  nameHi: string;
  lat: number;
  lng: number;
  coastalZone?: boolean;
  baseFloodVulnerability: FieldVulnerability;
  majorCrops: CropType[];
}

export const INDIAN_STATES: IndianState[] = [
  { id: 'odisha', nameEn: 'Odisha', nameOr: 'ଓଡ଼ିଶା', nameHi: 'ओडिशा', region: 'East' },
  { id: 'andhra_pradesh', nameEn: 'Andhra Pradesh', nameOr: 'ଆନ୍ଧ୍ର ପ୍ରଦେଶ', nameHi: 'आंध्र प्रदेश', region: 'South' },
  { id: 'west_bengal', nameEn: 'West Bengal', nameOr: 'ପଶ୍ଚିମ ବଙ୍ଗ', nameHi: 'पश्चिम बंगाल', region: 'East' },
  { id: 'tamil_nadu', nameEn: 'Tamil Nadu', nameOr: 'ତାମିଲନାଡୁ', nameHi: 'तमिलनाडु', region: 'South' },
  { id: 'maharashtra', nameEn: 'Maharashtra', nameOr: 'ମହାରାଷ୍ଟ୍ର', nameHi: 'महाराष्ट्र', region: 'West' },
  { id: 'punjab', nameEn: 'Punjab', nameOr: 'ପଞ୍ଜାବ', nameHi: 'पंजाब', region: 'North' },
  { id: 'haryana', nameEn: 'Haryana', nameOr: 'ହରିୟାଣା', nameHi: 'हरियाणा', region: 'North' },
  { id: 'uttar_pradesh', nameEn: 'Uttar Pradesh', nameOr: 'ଉତ୍ତର ପ୍ରଦେଶ', nameHi: 'उत्तर प्रदेश', region: 'North' },
  { id: 'bihar', nameEn: 'Bihar', nameOr: 'ବିହାର', nameHi: 'बिहार', region: 'East' },
  { id: 'karnataka', nameEn: 'Karnataka', nameOr: 'କର୍ଣ୍ଣାଟକ', nameHi: 'कर्नाटक', region: 'South' },
  { id: 'telangana', nameEn: 'Telangana', nameOr: 'ତେଲେଙ୍ଗାନା', nameHi: 'तेलंगाना', region: 'South' },
  { id: 'kerala', nameEn: 'Kerala', nameOr: 'କେରଳ', nameHi: 'केरल', region: 'South' },
  { id: 'gujarat', nameEn: 'Gujarat', nameOr: 'ଗୁଜରାଟ', nameHi: 'गुजरात', region: 'West' },
  { id: 'rajasthan', nameEn: 'Rajasthan', nameOr: 'ରାଜସ୍ଥାନ', nameHi: 'राजस्थान', region: 'North' },
  { id: 'madhya_pradesh', nameEn: 'Madhya Pradesh', nameOr: 'ମଧ୍ୟ ପ୍ରଦେଶ', nameHi: 'मध्य प्रदेश', region: 'Central' },
  { id: 'assam', nameEn: 'Assam', nameOr: 'ଆସାମ', nameHi: 'असम', region: 'Northeast' },
  { id: 'jharkhand', nameEn: 'Jharkhand', nameOr: 'ଝାଡ଼ଖଣ୍ଡ', nameHi: 'झारखंड', region: 'East' },
  { id: 'chhattisgarh', nameEn: 'Chhattisgarh', nameOr: 'ଛତିଶଗଡ଼', nameHi: 'छत्तीसगढ़', region: 'Central' },
  { id: 'uttarakhand', nameEn: 'Uttarakhand', nameOr: 'ଉତ୍ତରାଖଣ୍ଡ', nameHi: 'उत्तराखंड', region: 'North' },
  { id: 'himachal_pradesh', nameEn: 'Himachal Pradesh', nameOr: 'ହିମାଚଳ ପ୍ରଦେଶ', nameHi: 'हिमाचल प्रदेश', region: 'North' }
];

export const PAN_INDIA_DISTRICTS: DistrictOption[] = [
  // 1. ODISHA
  { id: 'balasore', stateId: 'odisha', stateName: 'Odisha', name: 'Balasore', nameEn: 'Balasore', nameOr: 'ବାଲେଶ୍ୱର', nameHi: 'बालेश्वर', lat: 21.4934, lng: 86.9135, coastalZone: true, baseFloodVulnerability: 'High', majorCrops: ['Paddy', 'Vegetables', 'Mustard', 'Betel Vine'] },
  { id: 'bhadrak', stateId: 'odisha', stateName: 'Odisha', name: 'Bhadrak', nameEn: 'Bhadrak', nameOr: 'ଭଦ୍ରକ', nameHi: 'भद्रक', lat: 21.0543, lng: 86.5005, coastalZone: true, baseFloodVulnerability: 'High', majorCrops: ['Paddy', 'Jute', 'Vegetables'] },
  { id: 'kendrapara', stateId: 'odisha', stateName: 'Odisha', name: 'Kendrapara', nameEn: 'Kendrapara', nameOr: 'କେନ୍ଦ୍ରାପଡ଼ା', nameHi: 'केंद्रपड़ा', lat: 20.4998, lng: 86.4229, coastalZone: true, baseFloodVulnerability: 'High', majorCrops: ['Paddy', 'Pulses', 'Vegetables'] },
  { id: 'puri', stateId: 'odisha', stateName: 'Odisha', name: 'Puri', nameEn: 'Puri', nameOr: 'ପୁରୀ', nameHi: 'पुरी', lat: 19.8135, lng: 85.8312, coastalZone: true, baseFloodVulnerability: 'High', majorCrops: ['Paddy', 'Vegetables', 'Groundnut'] },
  { id: 'jagatsinghpur', stateId: 'odisha', stateName: 'Odisha', name: 'Jagatsinghpur', nameEn: 'Jagatsinghpur', nameOr: 'ଜଗତସିଂହପୁର', nameHi: 'जगतसिंहपुर', lat: 20.2573, lng: 86.1706, coastalZone: true, baseFloodVulnerability: 'High', majorCrops: ['Paddy', 'Betel Vine', 'Vegetables'] },
  { id: 'ganjam', stateId: 'odisha', stateName: 'Odisha', name: 'Ganjam', nameEn: 'Ganjam', nameOr: 'ଗଞ୍ଜାମ', nameHi: 'गंजम', lat: 19.3800, lng: 85.0500, coastalZone: true, baseFloodVulnerability: 'High', majorCrops: ['Paddy', 'Pulses', 'Sugarcane'] },
  { id: 'cuttack', stateId: 'odisha', stateName: 'Odisha', name: 'Cuttack', nameEn: 'Cuttack', nameOr: 'କଟକ', nameHi: 'कटक', lat: 20.4625, lng: 85.8830, coastalZone: false, baseFloodVulnerability: 'Medium', majorCrops: ['Paddy', 'Vegetables', 'Pulses'] },
  { id: 'mayurbhanj', stateId: 'odisha', stateName: 'Odisha', name: 'Mayurbhanj', nameEn: 'Mayurbhanj', nameOr: 'ମୟୂରଭଞ୍ଜ', nameHi: 'मयूरभंज', lat: 21.9322, lng: 86.7457, coastalZone: false, baseFloodVulnerability: 'Medium', majorCrops: ['Paddy', 'Millets', 'Mustard'] },
  { id: 'khordha', stateId: 'odisha', stateName: 'Odisha', name: 'Khordha', nameEn: 'Khordha', nameOr: 'ଖୋର୍ଦ୍ଧା', nameHi: 'खोर्धा', lat: 20.1809, lng: 85.6212, coastalZone: false, baseFloodVulnerability: 'Medium', majorCrops: ['Paddy', 'Vegetables', 'Pulses'] },
  { id: 'sambalpur', stateId: 'odisha', stateName: 'Odisha', name: 'Sambalpur', nameEn: 'Sambalpur', nameOr: 'ସମ୍ବଲପୁର', nameHi: 'संबलपुर', lat: 21.4669, lng: 83.9812, coastalZone: false, baseFloodVulnerability: 'Low', majorCrops: ['Paddy', 'Vegetables', 'Pulses'] },
  { id: 'bargarh', stateId: 'odisha', stateName: 'Odisha', name: 'Bargarh', nameEn: 'Bargarh', nameOr: 'ବରଗଡ଼', nameHi: 'बरगढ़', lat: 21.3333, lng: 83.6167, coastalZone: false, baseFloodVulnerability: 'Low', majorCrops: ['Paddy', 'Pulses', 'Sugarcane'] },
  { id: 'koraput', stateId: 'odisha', stateName: 'Odisha', name: 'Koraput', nameEn: 'Koraput', nameOr: 'କୋରାପୁଟ', nameHi: 'कोरापुट', lat: 18.8135, lng: 82.7123, coastalZone: false, baseFloodVulnerability: 'Medium', majorCrops: ['Millets', 'Paddy', 'Vegetables'] },

  // 2. ANDHRA PRADESH
  { id: 'east_godavari', stateId: 'andhra_pradesh', stateName: 'Andhra Pradesh', name: 'East Godavari', nameEn: 'East Godavari (Kakinada)', nameOr: 'ପୂର୍ବ ଗୋଦାବରୀ', nameHi: 'पूर्वी गोदावरी', lat: 16.9891, lng: 82.2475, coastalZone: true, baseFloodVulnerability: 'High', majorCrops: ['Paddy', 'Sugarcane', 'Groundnut'] },
  { id: 'west_godavari', stateId: 'andhra_pradesh', stateName: 'Andhra Pradesh', name: 'West Godavari', nameEn: 'West Godavari (Eluru)', nameOr: 'ପଶ୍ଚିମ ଗୋଦାବରୀ', nameHi: 'पश्चिम गोदावरी', lat: 16.7107, lng: 81.0952, coastalZone: true, baseFloodVulnerability: 'High', majorCrops: ['Paddy', 'Sugarcane', 'Pulses'] },
  { id: 'krishna', stateId: 'andhra_pradesh', stateName: 'Andhra Pradesh', name: 'Krishna (Machilipatnam)', nameEn: 'Krishna', nameOr: 'କୃଷ୍ଣା', nameHi: 'कृष्णा', lat: 16.1809, lng: 81.1303, coastalZone: true, baseFloodVulnerability: 'High', majorCrops: ['Paddy', 'Pulses', 'Sugarcane'] },
  { id: 'guntur', stateId: 'andhra_pradesh', stateName: 'Andhra Pradesh', name: 'Guntur', nameEn: 'Guntur', nameOr: 'ଗୁଣ୍ଟୁର', nameHi: 'गुंटूर', lat: 16.3067, lng: 80.4365, coastalZone: false, baseFloodVulnerability: 'Medium', majorCrops: ['Paddy', 'Pulses', 'Vegetables'] },
  { id: 'visakhapatnam', stateId: 'andhra_pradesh', stateName: 'Andhra Pradesh', name: 'Visakhapatnam', nameEn: 'Visakhapatnam', nameOr: 'ବିଶାଖାପାଟଣା', nameHi: 'विशाखापट्टनम', lat: 17.6868, lng: 83.2185, coastalZone: true, baseFloodVulnerability: 'High', majorCrops: ['Paddy', 'Sugarcane', 'Groundnut'] },
  { id: 'srikakulam', stateId: 'andhra_pradesh', stateName: 'Andhra Pradesh', name: 'Srikakulam', nameEn: 'Srikakulam', nameOr: 'ଶ୍ରୀକାକୁଲମ', nameHi: 'श्रीकाकुलम', lat: 18.2949, lng: 83.8938, coastalZone: true, baseFloodVulnerability: 'High', majorCrops: ['Paddy', 'Jute', 'Groundnut'] },
  { id: 'nellore', stateId: 'andhra_pradesh', stateName: 'Andhra Pradesh', name: 'Nellore', nameEn: 'Nellore', nameOr: 'ନେଲୋର', nameHi: 'नेल्लोर', lat: 14.4426, lng: 79.9865, coastalZone: true, baseFloodVulnerability: 'High', majorCrops: ['Paddy', 'Sugarcane'] },

  // 3. WEST BENGAL
  { id: 'south_24_parganas', stateId: 'west_bengal', stateName: 'West Bengal', name: 'South 24 Parganas (Sundarbans)', nameEn: 'South 24 Parganas', nameOr: 'ଦକ୍ଷିଣ ୨୪ ପରଗଣା', nameHi: 'दक्षिण 24 परगना', lat: 22.1352, lng: 88.5492, coastalZone: true, baseFloodVulnerability: 'High', majorCrops: ['Paddy', 'Vegetables', 'Betel Vine', 'Jute'] },
  { id: 'purba_medinipur', stateId: 'west_bengal', stateName: 'West Bengal', name: 'Purba Medinipur (Digha/Tamluk)', nameEn: 'Purba Medinipur', nameOr: 'ପୂର୍ବ ମେଦିନୀପୁର', nameHi: 'पूर्व मेदिनीपुर', lat: 21.9322, lng: 87.7787, coastalZone: true, baseFloodVulnerability: 'High', majorCrops: ['Paddy', 'Betel Vine', 'Vegetables', 'Groundnut'] },
  { id: 'murshidabad', stateId: 'west_bengal', stateName: 'West Bengal', name: 'Murshidabad', nameEn: 'Murshidabad', nameOr: 'ମୁର୍ଶିଦାବାଦ', nameHi: 'मुर्शिदाबाद', lat: 24.1759, lng: 88.2802, coastalZone: false, baseFloodVulnerability: 'High', majorCrops: ['Jute', 'Paddy', 'Mustard', 'Vegetables'] },
  { id: 'bardhaman', stateId: 'west_bengal', stateName: 'West Bengal', name: 'Purba Bardhaman (Rice Bowl)', nameEn: 'Purba Bardhaman', nameOr: 'ବର୍ଦ୍ଧମାନ', nameHi: 'बर्धमान', lat: 23.2324, lng: 87.8615, coastalZone: false, baseFloodVulnerability: 'Medium', majorCrops: ['Paddy', 'Mustard', 'Vegetables', 'Pulses'] },
  { id: 'hooghly', stateId: 'west_bengal', stateName: 'West Bengal', name: 'Hooghly', nameEn: 'Hooghly', nameOr: 'ହୁଗୁଳି', nameHi: 'हुगली', lat: 22.9031, lng: 88.3968, coastalZone: false, baseFloodVulnerability: 'Medium', majorCrops: ['Jute', 'Paddy', 'Vegetables'] },
  { id: 'malda', stateId: 'west_bengal', stateName: 'West Bengal', name: 'Malda', nameEn: 'Malda', nameOr: 'ମାଲଦା', nameHi: 'मालदा', lat: 25.0108, lng: 88.1411, coastalZone: false, baseFloodVulnerability: 'High', majorCrops: ['Jute', 'Paddy', 'Vegetables', 'Pulses'] },

  // 4. TAMIL NADU
  { id: 'thanjavur', stateId: 'tamil_nadu', stateName: 'Tamil Nadu', name: 'Thanjavur (Cauvery Delta)', nameEn: 'Thanjavur', nameOr: 'ଥାଞ୍ଜାଭୁର', nameHi: 'तंजावुर', lat: 10.7870, lng: 79.1378, coastalZone: false, baseFloodVulnerability: 'High', majorCrops: ['Paddy', 'Sugarcane', 'Pulses'] },
  { id: 'nagapattinam', stateId: 'tamil_nadu', stateName: 'Tamil Nadu', name: 'Nagapattinam', nameEn: 'Nagapattinam', nameOr: 'ନାଗାପଟ୍ଟନମ', nameHi: 'नागापट्टिनम', lat: 10.7672, lng: 79.8449, coastalZone: true, baseFloodVulnerability: 'High', majorCrops: ['Paddy', 'Pulses', 'Groundnut'] },
  { id: 'cuddalore', stateId: 'tamil_nadu', stateName: 'Tamil Nadu', name: 'Cuddalore', nameEn: 'Cuddalore', nameOr: 'କୁଦାଲୋର', nameHi: 'कुड्डालोर', lat: 11.7480, lng: 79.7714, coastalZone: true, baseFloodVulnerability: 'High', majorCrops: ['Paddy', 'Sugarcane', 'Groundnut'] },
  { id: 'madurai', stateId: 'tamil_nadu', stateName: 'Tamil Nadu', name: 'Madurai', nameEn: 'Madurai', nameOr: 'ମଦୁରାଇ', nameHi: 'मदुरै', lat: 9.9252, lng: 78.1198, coastalZone: false, baseFloodVulnerability: 'Low', majorCrops: ['Paddy', 'Millets', 'Pulses'] },
  { id: 'coimbatore', stateId: 'tamil_nadu', stateName: 'Tamil Nadu', name: 'Coimbatore', nameEn: 'Coimbatore', nameOr: 'କୋଏମ୍ବାଟୁର', nameHi: 'कोयंबटूर', lat: 11.0168, lng: 76.9558, coastalZone: false, baseFloodVulnerability: 'Low', majorCrops: ['Sugarcane', 'Vegetables', 'Millets'] },

  // 5. MAHARASHTRA
  { id: 'nashik', stateId: 'maharashtra', stateName: 'Maharashtra', name: 'Nashik', nameEn: 'Nashik', nameOr: 'ନାସିକ', nameHi: 'नासिक', lat: 19.9975, lng: 73.7898, coastalZone: false, baseFloodVulnerability: 'Medium', majorCrops: ['Vegetables', 'Sugarcane', 'Pulses'] },
  { id: 'pune', stateId: 'maharashtra', stateName: 'Maharashtra', name: 'Pune', nameEn: 'Pune', nameOr: 'ପୁଣେ', nameHi: 'पुणे', lat: 18.5204, lng: 73.8567, coastalZone: false, baseFloodVulnerability: 'Medium', majorCrops: ['Sugarcane', 'Vegetables', 'Pulses'] },
  { id: 'kolhapur', stateId: 'maharashtra', stateName: 'Maharashtra', name: 'Kolhapur', nameEn: 'Kolhapur', nameOr: 'କୋଲ୍ହାପୁର', nameHi: 'कोल्हापुर', lat: 16.7050, lng: 74.2433, coastalZone: false, baseFloodVulnerability: 'High', majorCrops: ['Sugarcane', 'Paddy', 'Groundnut'] },
  { id: 'nagpur', stateId: 'maharashtra', stateName: 'Maharashtra', name: 'Nagpur', nameEn: 'Nagpur', nameOr: 'ନାଗପୁର', nameHi: 'नागपुर', lat: 21.1458, lng: 79.0882, coastalZone: false, baseFloodVulnerability: 'Medium', majorCrops: ['Pulses', 'Paddy', 'Vegetables'] },
  { id: 'aurangabad', stateId: 'maharashtra', stateName: 'Maharashtra', name: 'Chhatrapati Sambhaji Nagar', nameEn: 'Chhatrapati Sambhaji Nagar (Aurangabad)', nameOr: 'ଔରଙ୍ଗାବାଦ', nameHi: 'छत्रपति संभाजीनगर', lat: 19.8762, lng: 75.3433, coastalZone: false, baseFloodVulnerability: 'Low', majorCrops: ['Pulses', 'Sugarcane', 'Millets'] },
  { id: 'amravati', stateId: 'maharashtra', stateName: 'Maharashtra', name: 'Amravati', nameEn: 'Amravati', nameOr: 'ଅମରାବତୀ', nameHi: 'अमरावती', lat: 20.9320, lng: 77.7523, coastalZone: false, baseFloodVulnerability: 'Medium', majorCrops: ['Pulses', 'Vegetables'] },

  // 6. PUNJAB
  { id: 'ludhiana', stateId: 'punjab', stateName: 'Punjab', name: 'Ludhiana', nameEn: 'Ludhiana', nameOr: 'ଲୁଧିଆନା', nameHi: 'लुधियाना', lat: 30.9010, lng: 75.8573, coastalZone: false, baseFloodVulnerability: 'Low', majorCrops: ['Paddy', 'Mustard', 'Sugarcane', 'Vegetables'] },
  { id: 'amritsar', stateId: 'punjab', stateName: 'Punjab', name: 'Amritsar', nameEn: 'Amritsar', nameOr: 'ଅମୃତସର', nameHi: 'अमृतसर', lat: 31.6340, lng: 74.8723, coastalZone: false, baseFloodVulnerability: 'Low', majorCrops: ['Paddy', 'Mustard', 'Vegetables'] },
  { id: 'jalandhar', stateId: 'punjab', stateName: 'Punjab', name: 'Jalandhar', nameEn: 'Jalandhar', nameOr: 'ଜଳନ୍ଧର', nameHi: 'जालंधर', lat: 31.3260, lng: 75.5762, coastalZone: false, baseFloodVulnerability: 'Low', majorCrops: ['Paddy', 'Mustard', 'Sugarcane'] },
  { id: 'patiala', stateId: 'punjab', stateName: 'Punjab', name: 'Patiala', nameEn: 'Patiala', nameOr: 'ପଟିଆଲା', nameHi: 'पटियाला', lat: 30.3398, lng: 76.3869, coastalZone: false, baseFloodVulnerability: 'Medium', majorCrops: ['Paddy', 'Mustard', 'Sugarcane'] },
  { id: 'bathinda', stateId: 'punjab', stateName: 'Punjab', name: 'Bathinda', nameEn: 'Bathinda', nameOr: 'ଭଟିଣ୍ଡା', nameHi: 'बठिंडा', lat: 30.2110, lng: 74.9455, coastalZone: false, baseFloodVulnerability: 'Low', majorCrops: ['Mustard', 'Paddy', 'Pulses'] },

  // 7. HARYANA
  { id: 'karnal', stateId: 'haryana', stateName: 'Haryana', name: 'Karnal (Basmati Hub)', nameEn: 'Karnal', nameOr: 'କରନାଲ', nameHi: 'करनाल', lat: 29.6857, lng: 76.9905, coastalZone: false, baseFloodVulnerability: 'Medium', majorCrops: ['Paddy', 'Mustard', 'Sugarcane', 'Vegetables'] },
  { id: 'kurukshetra', stateId: 'haryana', stateName: 'Haryana', name: 'Kurukshetra', nameEn: 'Kurukshetra', nameOr: 'କୁରୁକ୍ଷେତ୍ର', nameHi: 'कुरुक्षेत्र', lat: 29.9695, lng: 76.8783, coastalZone: false, baseFloodVulnerability: 'Medium', majorCrops: ['Paddy', 'Mustard', 'Sugarcane'] },
  { id: 'hisar', stateId: 'haryana', stateName: 'Haryana', name: 'Hisar', nameEn: 'Hisar', nameOr: 'ହିସାର', nameHi: 'हिसार', lat: 29.1492, lng: 75.7217, coastalZone: false, baseFloodVulnerability: 'Low', majorCrops: ['Mustard', 'Pulses', 'Millets'] },
  { id: 'ambala', stateId: 'haryana', stateName: 'Haryana', name: 'Ambala', nameEn: 'Ambala', nameOr: 'ଅମ୍ବାଲା', nameHi: 'अंबाला', lat: 30.3782, lng: 76.7767, coastalZone: false, baseFloodVulnerability: 'High', majorCrops: ['Paddy', 'Mustard', 'Sugarcane'] },

  // 8. UTTAR PRADESH
  { id: 'varanasi', stateId: 'uttar_pradesh', stateName: 'Uttar Pradesh', name: 'Varanasi', nameEn: 'Varanasi', nameOr: 'ବାରାଣାସୀ', nameHi: 'वाराणसी', lat: 25.3176, lng: 82.9739, coastalZone: false, baseFloodVulnerability: 'Medium', majorCrops: ['Paddy', 'Mustard', 'Vegetables', 'Pulses'] },
  { id: 'gorakhpur', stateId: 'uttar_pradesh', stateName: 'Uttar Pradesh', name: 'Gorakhpur (Terai Basin)', nameEn: 'Gorakhpur', nameOr: 'ଗୋରଖପୁର', nameHi: 'गोरखपुर', lat: 26.7606, lng: 83.3732, coastalZone: false, baseFloodVulnerability: 'High', majorCrops: ['Paddy', 'Sugarcane', 'Mustard'] },
  { id: 'lucknow', stateId: 'uttar_pradesh', stateName: 'Uttar Pradesh', name: 'Lucknow', nameEn: 'Lucknow', nameOr: 'ଲକ୍ଷ୍ନୌ', nameHi: 'लखनऊ', lat: 26.8467, lng: 80.9462, coastalZone: false, baseFloodVulnerability: 'Medium', majorCrops: ['Paddy', 'Vegetables', 'Mustard'] },
  { id: 'prayagraj', stateId: 'uttar_pradesh', stateName: 'Uttar Pradesh', name: 'Prayagraj (Allahabad)', nameEn: 'Prayagraj', nameOr: 'ପ୍ରୟାଗରାଜ', nameHi: 'प्रयागराज', lat: 25.4358, lng: 81.8463, coastalZone: false, baseFloodVulnerability: 'Medium', majorCrops: ['Paddy', 'Pulses', 'Mustard'] },
  { id: 'meerut', stateId: 'uttar_pradesh', stateName: 'Uttar Pradesh', name: 'Meerut', nameEn: 'Meerut', nameOr: 'ମିରଟ', nameHi: 'मेरठ', lat: 28.9845, lng: 77.7064, coastalZone: false, baseFloodVulnerability: 'Low', majorCrops: ['Sugarcane', 'Mustard', 'Vegetables'] },
  { id: 'lakhimpur_kheri', stateId: 'uttar_pradesh', stateName: 'Uttar Pradesh', name: 'Lakhimpur Kheri', nameEn: 'Lakhimpur Kheri', nameOr: 'ଲକ୍ଷ୍ମୀପୁର ଖେରୀ', nameHi: 'लखीमपुर खीरी', lat: 27.9465, lng: 80.7787, coastalZone: false, baseFloodVulnerability: 'High', majorCrops: ['Sugarcane', 'Paddy', 'Mustard'] },

  // 9. BIHAR
  { id: 'patna', stateId: 'bihar', stateName: 'Bihar', name: 'Patna', nameEn: 'Patna', nameOr: 'ପାଟନା', nameHi: 'पटना', lat: 25.5941, lng: 85.1376, coastalZone: false, baseFloodVulnerability: 'High', majorCrops: ['Paddy', 'Pulses', 'Vegetables', 'Mustard'] },
  { id: 'muzaffarpur', stateId: 'bihar', stateName: 'Bihar', name: 'Muzaffarpur', nameEn: 'Muzaffarpur', nameOr: 'ମୁଜାଫରପୁର', nameHi: 'मुजफ्फरपुर', lat: 26.1209, lng: 85.3647, coastalZone: false, baseFloodVulnerability: 'High', majorCrops: ['Paddy', 'Vegetables', 'Pulses'] },
  { id: 'darbhanga', stateId: 'bihar', stateName: 'Bihar', name: 'Darbhanga (Kosi Floodplain)', nameEn: 'Darbhanga', nameOr: 'ଦରଭଙ୍ଗା', nameHi: 'दरभंगा', lat: 26.1542, lng: 85.8918, coastalZone: false, baseFloodVulnerability: 'High', majorCrops: ['Paddy', 'Jute', 'Pulses', 'Mustard'] },
  { id: 'bhagalpur', stateId: 'bihar', stateName: 'Bihar', name: 'Bhagalpur', nameEn: 'Bhagalpur', nameOr: 'ଭାଗଲପୁର', nameHi: 'भागलपुर', lat: 25.2425, lng: 86.9842, coastalZone: false, baseFloodVulnerability: 'High', majorCrops: ['Paddy', 'Jute', 'Vegetables'] },
  { id: 'purnia', stateId: 'bihar', stateName: 'Bihar', name: 'Purnia', nameEn: 'Purnia', nameOr: 'ପୂର୍ଣ୍ଣିଆ', nameHi: 'पूर्णिया', lat: 25.7771, lng: 87.4753, coastalZone: false, baseFloodVulnerability: 'High', majorCrops: ['Jute', 'Paddy', 'Mustard'] },

  // 10. KARNATAKA
  { id: 'mysuru', stateId: 'karnataka', stateName: 'Karnataka', name: 'Mysuru', nameEn: 'Mysuru', nameOr: 'ମହୀଶୂର', nameHi: 'मैसूरु', lat: 12.2958, lng: 76.6394, coastalZone: false, baseFloodVulnerability: 'Low', majorCrops: ['Paddy', 'Sugarcane', 'Pulses', 'Vegetables'] },
  { id: 'mandya', stateId: 'karnataka', stateName: 'Karnataka', name: 'Mandya (Sugar Belt)', nameEn: 'Mandya', nameOr: 'ମାଣ୍ଡ୍ୟା', nameHi: 'मांड्या', lat: 12.5218, lng: 76.8951, coastalZone: false, baseFloodVulnerability: 'Medium', majorCrops: ['Sugarcane', 'Paddy', 'Pulses'] },
  { id: 'belagavi', stateId: 'karnataka', stateName: 'Karnataka', name: 'Belagavi', nameEn: 'Belagavi', nameOr: 'ବେଲଗାଭି', nameHi: 'बेलगावी', lat: 15.8497, lng: 74.4977, coastalZone: false, baseFloodVulnerability: 'Medium', majorCrops: ['Sugarcane', 'Paddy', 'Vegetables'] },
  { id: 'shivamogga', stateId: 'karnataka', stateName: 'Karnataka', name: 'Shivamogga (Malnad)', nameEn: 'Shivamogga', nameOr: 'ଶିଭମୋଗା', nameHi: 'शिवमोग्गा', lat: 13.9299, lng: 75.5681, coastalZone: false, baseFloodVulnerability: 'High', majorCrops: ['Paddy', 'Sugarcane', 'Betel Vine'] },
  { id: 'dharwad', stateId: 'karnataka', stateName: 'Karnataka', name: 'Dharwad', nameEn: 'Dharwad', nameOr: 'ଧାରୱାଡ', nameHi: 'धारवाड़', lat: 15.4589, lng: 75.0078, coastalZone: false, baseFloodVulnerability: 'Low', majorCrops: ['Pulses', 'Groundnut', 'Millets'] },

  // 11. TELANGANA
  { id: 'karimnagar', stateId: 'telangana', stateName: 'Telangana', name: 'Karimnagar', nameEn: 'Karimnagar', nameOr: 'କରିମନଗର', nameHi: 'करीमनगर', lat: 18.4386, lng: 79.1288, coastalZone: false, baseFloodVulnerability: 'Medium', majorCrops: ['Paddy', 'Pulses', 'Vegetables'] },
  { id: 'warangal', stateId: 'telangana', stateName: 'Telangana', name: 'Warangal', nameEn: 'Warangal', nameOr: 'ୱାରଙ୍ଗଲ', nameHi: 'वारंगल', lat: 17.9689, lng: 79.5941, coastalZone: false, baseFloodVulnerability: 'Medium', majorCrops: ['Paddy', 'Pulses', 'Vegetables'] },
  { id: 'nalgonda', stateId: 'telangana', stateName: 'Telangana', name: 'Nalgonda', nameEn: 'Nalgonda', nameOr: 'ନଲଗୋଣ୍ଡା', nameHi: 'नलगोंडा', lat: 17.0575, lng: 79.2684, coastalZone: false, baseFloodVulnerability: 'Low', majorCrops: ['Paddy', 'Pulses', 'Millets'] },
  { id: 'nizamabad', stateId: 'telangana', stateName: 'Telangana', name: 'Nizamabad', nameEn: 'Nizamabad', nameOr: 'ନିଜାମାବାଦ', nameHi: 'निजामाबाद', lat: 18.6725, lng: 78.0941, coastalZone: false, baseFloodVulnerability: 'Medium', majorCrops: ['Paddy', 'Sugarcane', 'Pulses'] },

  // 12. KERALA
  { id: 'palakkad', stateId: 'kerala', stateName: 'Kerala', name: 'Palakkad (Rice Granary)', nameEn: 'Palakkad', nameOr: 'ପାଲକ୍କାଡ', nameHi: 'पालक्काड़', lat: 10.7867, lng: 76.6548, coastalZone: false, baseFloodVulnerability: 'Medium', majorCrops: ['Paddy', 'Vegetables', 'Pulses'] },
  { id: 'alappuzha', stateId: 'kerala', stateName: 'Kerala', name: 'Alappuzha (Kuttanad Below Sea Level)', nameEn: 'Alappuzha', nameOr: 'ଆଲାପ୍ପୁଝା', nameHi: 'अलप्पुझा', lat: 9.4981, lng: 76.3388, coastalZone: true, baseFloodVulnerability: 'High', majorCrops: ['Paddy', 'Vegetables'] },
  { id: 'wayanad', stateId: 'kerala', stateName: 'Kerala', name: 'Wayanad', nameEn: 'Wayanad', nameOr: 'ୱାୟାନାଡ', nameHi: 'वायनाड', lat: 11.6854, lng: 76.1320, coastalZone: false, baseFloodVulnerability: 'High', majorCrops: ['Vegetables', 'Paddy', 'Pulses'] },
  { id: 'thrissur', stateId: 'kerala', stateName: 'Kerala', name: 'Thrissur', nameEn: 'Thrissur', nameOr: 'ତ୍ରିଶୁର', nameHi: 'त्रिशूर', lat: 10.5276, lng: 76.2144, coastalZone: true, baseFloodVulnerability: 'High', majorCrops: ['Paddy', 'Vegetables'] },

  // 13. GUJARAT
  { id: 'surat', stateId: 'gujarat', stateName: 'Gujarat', name: 'Surat', nameEn: 'Surat', nameOr: 'ସୁରତ', nameHi: 'सूरत', lat: 21.1702, lng: 72.8311, coastalZone: true, baseFloodVulnerability: 'High', majorCrops: ['Sugarcane', 'Paddy', 'Vegetables'] },
  { id: 'rajkot', stateId: 'gujarat', stateName: 'Gujarat', name: 'Rajkot (Saurashtra)', nameEn: 'Rajkot', nameOr: 'ରାଜକୋଟ', nameHi: 'राजकोट', lat: 22.3039, lng: 70.8022, coastalZone: false, baseFloodVulnerability: 'Low', majorCrops: ['Groundnut', 'Pulses', 'Mustard'] },
  { id: 'junagadh', stateId: 'gujarat', stateName: 'Gujarat', name: 'Junagadh', nameEn: 'Junagadh', nameOr: 'ଜୁନାଗଡ଼', nameHi: 'जूनागढ़', lat: 21.5222, lng: 70.4579, coastalZone: true, baseFloodVulnerability: 'Medium', majorCrops: ['Groundnut', 'Pulses', 'Sugarcane'] },
  { id: 'anand', stateId: 'gujarat', stateName: 'Gujarat', name: 'Anand (Charotar)', nameEn: 'Anand', nameOr: 'ଆନନ୍ଦ', nameHi: 'आनंद', lat: 22.5645, lng: 72.9289, coastalZone: false, baseFloodVulnerability: 'Medium', majorCrops: ['Vegetables', 'Paddy', 'Pulses'] },
  { id: 'mehsana', stateId: 'gujarat', stateName: 'Gujarat', name: 'Mehsana', nameEn: 'Mehsana', nameOr: 'ମେହସାନା', nameHi: 'मेहसाणा', lat: 23.5880, lng: 72.3693, coastalZone: false, baseFloodVulnerability: 'Low', majorCrops: ['Mustard', 'Pulses', 'Vegetables'] },

  // 14. RAJASTHAN
  { id: 'sriganganagar', stateId: 'rajasthan', stateName: 'Rajasthan', name: 'Sri Ganganagar (Canal Belt)', nameEn: 'Sri Ganganagar', nameOr: 'ଶ୍ରୀ ଗଙ୍ଗାନଗର', nameHi: 'श्रीगंगानगर', lat: 29.9038, lng: 73.8772, coastalZone: false, baseFloodVulnerability: 'Low', majorCrops: ['Mustard', 'Paddy', 'Sugarcane', 'Pulses'] },
  { id: 'hanumangarh', stateId: 'rajasthan', stateName: 'Rajasthan', name: 'Hanumangarh', nameEn: 'Hanumangarh', nameOr: 'ହନୁମାନଗଡ଼', nameHi: 'हनुमानगढ़', lat: 29.5817, lng: 74.3294, coastalZone: false, baseFloodVulnerability: 'Low', majorCrops: ['Mustard', 'Paddy', 'Pulses'] },
  { id: 'kota', stateId: 'rajasthan', stateName: 'Rajasthan', name: 'Kota (Chambal Basin)', nameEn: 'Kota', nameOr: 'କୋଟା', nameHi: 'कोटा', lat: 25.2138, lng: 75.8648, coastalZone: false, baseFloodVulnerability: 'Medium', majorCrops: ['Pulses', 'Mustard', 'Paddy'] },
  { id: 'jaipur', stateId: 'rajasthan', stateName: 'Rajasthan', name: 'Jaipur', nameEn: 'Jaipur', nameOr: 'ଜୟପୁର', nameHi: 'जयपुर', lat: 26.9124, lng: 75.7873, coastalZone: false, baseFloodVulnerability: 'Low', majorCrops: ['Mustard', 'Vegetables', 'Pulses'] },
  { id: 'alwar', stateId: 'rajasthan', stateName: 'Rajasthan', name: 'Alwar', nameEn: 'Alwar', nameOr: 'ଆଲୱାର', nameHi: 'अलवर', lat: 27.5530, lng: 76.6346, coastalZone: false, baseFloodVulnerability: 'Low', majorCrops: ['Mustard', 'Pulses', 'Vegetables'] },

  // 15. MADHYA PRADESH
  { id: 'hoshangabad', stateId: 'madhya_pradesh', stateName: 'Madhya Pradesh', name: 'Narmadapuram (Hoshangabad)', nameEn: 'Narmadapuram (Hoshangabad)', nameOr: 'ହୋଶଙ୍ଗାବାଦ', nameHi: 'नर्मदापुरम', lat: 22.7519, lng: 77.7289, coastalZone: false, baseFloodVulnerability: 'Medium', majorCrops: ['Paddy', 'Pulses', 'Mustard'] },
  { id: 'indore', stateId: 'madhya_pradesh', stateName: 'Madhya Pradesh', name: 'Indore (Malwa)', nameEn: 'Indore', nameOr: 'ଇନ୍ଦୋର', nameHi: 'इंदौर', lat: 22.7196, lng: 75.8577, coastalZone: false, baseFloodVulnerability: 'Low', majorCrops: ['Pulses', 'Vegetables', 'Mustard'] },
  { id: 'jabalpur', stateId: 'madhya_pradesh', stateName: 'Madhya Pradesh', name: 'Jabalpur', nameEn: 'Jabalpur', nameOr: 'ଜବଲପୁର', nameHi: 'जबलपुर', lat: 23.1815, lng: 79.9864, coastalZone: false, baseFloodVulnerability: 'Medium', majorCrops: ['Paddy', 'Pulses', 'Mustard'] },
  { id: 'ujjain', stateId: 'madhya_pradesh', stateName: 'Madhya Pradesh', name: 'Ujjain', nameEn: 'Ujjain', nameOr: 'ଉଜ୍ଜୈନ', nameHi: 'उज्जैन', lat: 23.1765, lng: 75.7885, coastalZone: false, baseFloodVulnerability: 'Low', majorCrops: ['Pulses', 'Mustard', 'Vegetables'] },

  // 16. ASSAM
  { id: 'kamrup', stateId: 'assam', stateName: 'Assam', name: 'Kamrup (Guwahati/Brahmaputra)', nameEn: 'Kamrup', nameOr: 'କାମରୂପ', nameHi: 'कामरूप', lat: 26.1445, lng: 91.7362, coastalZone: false, baseFloodVulnerability: 'High', majorCrops: ['Paddy', 'Jute', 'Mustard', 'Vegetables'] },
  { id: 'nagaon', stateId: 'assam', stateName: 'Assam', name: 'Nagaon', nameEn: 'Nagaon', nameOr: 'ନଗାଓଁ', nameHi: 'नगांव', lat: 26.3468, lng: 92.6840, coastalZone: false, baseFloodVulnerability: 'High', majorCrops: ['Paddy', 'Jute', 'Mustard'] },
  { id: 'dibrugarh', stateId: 'assam', stateName: 'Assam', name: 'Dibrugarh', nameEn: 'Dibrugarh', nameOr: 'ଡିବ୍ରୁଗଡ଼', nameHi: 'डिब्रूगढ़', lat: 27.4728, lng: 94.9120, coastalZone: false, baseFloodVulnerability: 'High', majorCrops: ['Paddy', 'Vegetables', 'Mustard'] },
  { id: 'cachar', stateId: 'assam', stateName: 'Assam', name: 'Cachar (Barak Valley)', nameEn: 'Cachar', nameOr: 'କାଛାର', nameHi: 'कछार', lat: 24.8333, lng: 92.7789, coastalZone: false, baseFloodVulnerability: 'High', majorCrops: ['Paddy', 'Vegetables', 'Pulses'] },

  // 17. JHARKHAND
  { id: 'ranchi', stateId: 'jharkhand', stateName: 'Jharkhand', name: 'Ranchi', nameEn: 'Ranchi', nameOr: 'ରାଞ୍ଚି', nameHi: 'राँची', lat: 23.3441, lng: 85.3096, coastalZone: false, baseFloodVulnerability: 'Low', majorCrops: ['Paddy', 'Vegetables', 'Pulses'] },
  { id: 'east_singhbhum', stateId: 'jharkhand', stateName: 'Jharkhand', name: 'East Singhbhum (Jamshedpur)', nameEn: 'East Singhbhum', nameOr: 'ପୂର୍ବ ସିଂହଭୂମ', nameHi: 'पूर्वी सिंहभूम', lat: 22.8046, lng: 86.2029, coastalZone: false, baseFloodVulnerability: 'Medium', majorCrops: ['Paddy', 'Vegetables', 'Mustard'] },
  { id: 'hazaribagh', stateId: 'jharkhand', stateName: 'Jharkhand', name: 'Hazaribagh', nameEn: 'Hazaribagh', nameOr: 'ହଜାରିବାଗ', nameHi: 'हज़ारीबाग', lat: 23.9925, lng: 85.3637, coastalZone: false, baseFloodVulnerability: 'Low', majorCrops: ['Paddy', 'Pulses', 'Vegetables'] },

  // 18. CHHATTISGARH
  { id: 'raipur', stateId: 'chhattisgarh', stateName: 'Chhattisgarh', name: 'Raipur (Mahanadi Basin)', nameEn: 'Raipur', nameOr: 'ରାୟପୁର', nameHi: 'रायपुर', lat: 21.2514, lng: 81.6296, coastalZone: false, baseFloodVulnerability: 'Medium', majorCrops: ['Paddy', 'Pulses', 'Vegetables'] },
  { id: 'durg', stateId: 'chhattisgarh', stateName: 'Chhattisgarh', name: 'Durg', nameEn: 'Durg', nameOr: 'ଦୁର୍ଗ', nameHi: 'दुर्ग', lat: 21.1904, lng: 81.2849, coastalZone: false, baseFloodVulnerability: 'Low', majorCrops: ['Paddy', 'Pulses', 'Mustard'] },
  { id: 'bilaspur', stateId: 'chhattisgarh', stateName: 'Chhattisgarh', name: 'Bilaspur', nameEn: 'Bilaspur', nameOr: 'ବିଲାସପୁର', nameHi: 'बिलासपुर', lat: 22.0797, lng: 82.1409, coastalZone: false, baseFloodVulnerability: 'Medium', majorCrops: ['Paddy', 'Pulses', 'Vegetables'] },

  // 19. UTTARAKHAND
  { id: 'udham_singh_nagar', stateId: 'uttarakhand', stateName: 'Uttarakhand', name: 'Udham Singh Nagar (Tarai)', nameEn: 'Udham Singh Nagar', nameOr: 'ଉଧମ ସିଂହ ନଗର', nameHi: 'उधम सिंह नगर', lat: 28.9800, lng: 79.4000, coastalZone: false, baseFloodVulnerability: 'High', majorCrops: ['Paddy', 'Sugarcane', 'Mustard'] },
  { id: 'haridwar', stateId: 'uttarakhand', stateName: 'Uttarakhand', name: 'Haridwar', nameEn: 'Haridwar', nameOr: 'ହରିଦ୍ୱାର', nameHi: 'हरिद्वार', lat: 29.9457, lng: 78.1642, coastalZone: false, baseFloodVulnerability: 'High', majorCrops: ['Sugarcane', 'Paddy', 'Mustard'] },

  // 20. HIMACHAL PRADESH
  { id: 'kangra', stateId: 'himachal_pradesh', stateName: 'Himachal Pradesh', name: 'Kangra', nameEn: 'Kangra', nameOr: 'କାଙ୍ଗଡ଼ା', nameHi: 'कांगड़ा', lat: 32.0998, lng: 76.2691, coastalZone: false, baseFloodVulnerability: 'Medium', majorCrops: ['Paddy', 'Vegetables', 'Mustard'] },
  { id: 'mandi', stateId: 'himachal_pradesh', stateName: 'Himachal Pradesh', name: 'Mandi', nameEn: 'Mandi', nameOr: 'ମଣ୍ଡି', nameHi: 'मंडी', lat: 31.7087, lng: 76.9320, coastalZone: false, baseFloodVulnerability: 'High', majorCrops: ['Vegetables', 'Pulses', 'Mustard'] }
];

export const PAN_INDIA_PRESETS: { title: string; subtitle: string; stateId: string; districtId: string; profile: Partial<FarmerProfile> }[] = [
  {
    title: '🌾 Balasore Lowland Paddy (Odisha)',
    subtitle: 'Ramesh Kumar • 3.5 Acres • Low-lying coastal flood zone',
    stateId: 'odisha',
    districtId: 'balasore',
    profile: {
      name: 'Ramesh Kumar Jena',
      phone: '+91 94372 88412',
      state: 'Odisha',
      district: 'Balasore',
      districtKey: 'balasore',
      block: 'Bahanaga',
      village: 'Kalyani',
      crop: 'Paddy',
      cropVariety: 'Swarna (MTU 7029)',
      cropStage: 'Mature',
      farmType: 'Low-lying',
      fieldVulnerability: 'High',
      acres: 3.5,
      soilType: 'Clay Loam',
      coordinates: { lat: 21.4934, lng: 86.9135 }
    }
  },
  {
    title: '🌾 Ludhiana High-Yield Paddy/Mustard (Punjab)',
    subtitle: 'Gurpreet Singh • 6.0 Acres • Canal irrigated fertile plains',
    stateId: 'punjab',
    districtId: 'ludhiana',
    profile: {
      name: 'Gurpreet Singh Dhillon',
      phone: '+91 98150 23411',
      state: 'Punjab',
      district: 'Ludhiana',
      districtKey: 'ludhiana',
      block: 'Samrala',
      village: 'Kotla',
      crop: 'Paddy',
      cropVariety: 'PR 126 / Pusa Basmati',
      cropStage: 'Flowering',
      farmType: 'Medium Land',
      fieldVulnerability: 'Low',
      acres: 6.0,
      soilType: 'Alluvial Loam',
      coordinates: { lat: 30.9010, lng: 75.8573 }
    }
  },
  {
    title: '🎋 Thanjavur Cauvery Delta Rice (Tamil Nadu)',
    subtitle: 'M. Selvam • 4.5 Acres • Low-lying Cauvery delta zone',
    stateId: 'tamil_nadu',
    districtId: 'thanjavur',
    profile: {
      name: 'M. Selvam',
      phone: '+91 94431 56789',
      state: 'Tamil Nadu',
      district: 'Thanjavur',
      districtKey: 'thanjavur',
      block: 'Papanasam',
      village: 'Thiruvaiyaru',
      crop: 'Paddy',
      cropVariety: 'CR 1009 Sub-1 (Submergence Tolerant)',
      cropStage: 'Mature',
      farmType: 'Low-lying',
      fieldVulnerability: 'High',
      acres: 4.5,
      soilType: 'Heavy Clay',
      coordinates: { lat: 10.7870, lng: 79.1378 }
    }
  },
  {
    title: '🌱 Pune Sugarcane & Vegetables (Maharashtra)',
    subtitle: 'Anand Patil • 3.2 Acres • Western Ghats watershed',
    stateId: 'maharashtra',
    districtId: 'pune',
    profile: {
      name: 'Anand Patil',
      phone: '+91 98220 77610',
      state: 'Maharashtra',
      district: 'Pune',
      districtKey: 'pune',
      block: 'Baramati',
      village: 'Malegaon',
      crop: 'Sugarcane',
      cropVariety: 'Co 86032 (Nira)',
      cropStage: 'Vegetative',
      farmType: 'Medium Land',
      fieldVulnerability: 'Medium',
      acres: 3.2,
      soilType: 'Black Cotton Soil',
      coordinates: { lat: 18.5204, lng: 73.8567 }
    }
  },
  {
    title: '🌿 Sundarbans Coastal Jute & Paddy (West Bengal)',
    subtitle: 'Subhas Mondal • 2.8 Acres • High storm-surge salinity risk',
    stateId: 'west_bengal',
    districtId: 'south_24_parganas',
    profile: {
      name: 'Subhas Mondal',
      phone: '+91 98302 44109',
      state: 'West Bengal',
      district: 'South 24 Parganas',
      districtKey: 'south_24_parganas',
      block: 'Gosaba',
      village: 'Rangabelia',
      crop: 'Paddy',
      cropVariety: 'Dudheswar / Gosaba Local',
      cropStage: 'Mature',
      farmType: 'Low-lying',
      fieldVulnerability: 'High',
      acres: 2.8,
      soilType: 'Saline Clay',
      coordinates: { lat: 22.1352, lng: 88.5492 }
    }
  },
  {
    title: '🌾 Karnal Basmati Rice (Haryana)',
    subtitle: 'Rajinder Sharma • 5.0 Acres • Gangetic plain canal basin',
    stateId: 'haryana',
    districtId: 'karnal',
    profile: {
      name: 'Rajinder Sharma',
      phone: '+91 94160 88231',
      state: 'Haryana',
      district: 'Karnal',
      districtKey: 'karnal',
      block: 'Gharaunda',
      village: 'Chaura',
      crop: 'Paddy',
      cropVariety: 'Pusa Basmati 1509',
      cropStage: 'Mature',
      farmType: 'Medium Land',
      fieldVulnerability: 'Medium',
      acres: 5.0,
      soilType: 'Alluvial Loam',
      coordinates: { lat: 29.6857, lng: 76.9905 }
    }
  },
  {
    title: '🌿 Kamrup Floodplain Rice & Jute (Assam)',
    subtitle: 'Biren Kalita • 3.0 Acres • Brahmaputra riparian flood basin',
    stateId: 'assam',
    districtId: 'kamrup',
    profile: {
      name: 'Biren Kalita',
      phone: '+91 94350 11928',
      state: 'Assam',
      district: 'Kamrup',
      districtKey: 'kamrup',
      block: 'Hajo',
      village: 'Sualkuchi',
      crop: 'Paddy',
      cropVariety: 'Ranjit Sub-1',
      cropStage: 'Mature',
      farmType: 'Low-lying',
      fieldVulnerability: 'High',
      acres: 3.0,
      soilType: 'Alluvial Silt',
      coordinates: { lat: 26.1445, lng: 91.7362 }
    }
  },
  {
    title: '🌾 Gorakhpur Sugarcane & Paddy (Uttar Pradesh)',
    subtitle: 'Ram Vilas Yadav • 4.0 Acres • Rapti river basin floodplain',
    stateId: 'uttar_pradesh',
    districtId: 'gorakhpur',
    profile: {
      name: 'Ram Vilas Yadav',
      phone: '+91 94500 44321',
      state: 'Uttar Pradesh',
      district: 'Gorakhpur',
      districtKey: 'gorakhpur',
      block: 'Sahjanwa',
      village: 'Bari Gaon',
      crop: 'Sugarcane',
      cropVariety: 'Co 0238',
      cropStage: 'Vegetative',
      farmType: 'Low-lying',
      fieldVulnerability: 'High',
      acres: 4.0,
      soilType: 'Clay Loam',
      coordinates: { lat: 26.7606, lng: 83.3732 }
    }
  }
];

// Helper Utilities
export const getDistrictsByState = (stateId: string): DistrictOption[] => {
  if (!stateId) return PAN_INDIA_DISTRICTS;
  return PAN_INDIA_DISTRICTS.filter(d => d.stateId.toLowerCase() === stateId.toLowerCase());
};

export const getStateById = (stateId: string): IndianState | undefined => {
  return INDIAN_STATES.find(s => s.id.toLowerCase() === stateId.toLowerCase());
};

export const getDistrictById = (districtId: string): DistrictOption | undefined => {
  if (!districtId) return undefined;
  const lower = districtId.toLowerCase();
  return PAN_INDIA_DISTRICTS.find(d => d.id.toLowerCase() === lower || d.nameEn.toLowerCase() === lower || d.name.toLowerCase() === lower);
};

export const getStateLabel = (state: IndianState, lang: AppLanguage): string => {
  if (lang === 'or') return `${state.nameEn} (${state.nameOr})`;
  if (lang === 'hi') return `${state.nameEn} (${state.nameHi})`;
  return state.nameEn;
};

export const getDistrictLabel = (district: DistrictOption, lang: AppLanguage): string => {
  if (lang === 'or') return `${district.nameEn} (${district.nameOr})`;
  if (lang === 'hi') return `${district.nameEn} (${district.nameHi})`;
  return district.nameEn;
};

export const findStateByDistrictId = (districtId: string): IndianState | undefined => {
  const dist = getDistrictById(districtId);
  if (!dist) return undefined;
  return getStateById(dist.stateId);
};

export const PAN_INDIA_PRESET_FARMERS = PAN_INDIA_PRESETS;


