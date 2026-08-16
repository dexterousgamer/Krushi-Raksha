import {
  FarmerProfile,
  WeatherData,
  WeatherScenarioKey,
  DistrictOfficerStats,
  OfficerFarmerRecord,
  CompleteAdvisory,
  RecoveryRecommendation
} from '../types';

export const DEFAULT_FARMER: FarmerProfile = {
  id: 'OD-BLS-4921',
  name: 'Ramesh Kumar',
  phone: '+91 94371 82910',
  village: 'Remuna',
  block: 'Remuna Block',
  district: 'Balasore',
  state: 'Odisha',
  crop: 'Paddy',
  cropVariety: 'Swarna (MTU 7029)',
  cropStage: 'Mature',
  farmType: 'Low-lying',
  fieldVulnerability: 'High',
  acres: 3.5,
  sowingDate: '2026-06-18',
  expectedHarvestDate: '2026-10-25',
  coordinates: {
    lat: 21.5222,
    lng: 86.8778,
  },
};

export const ALTERNATIVE_FARMERS: FarmerProfile[] = [
  DEFAULT_FARMER,
  {
    id: 'OD-BDK-2104',
    name: 'Sita Devi',
    phone: '+91 98612 34509',
    village: 'Dhamnagar',
    block: 'Dhamnagar',
    district: 'Bhadrak',
    state: 'Odisha',
    crop: 'Vegetables',
    cropVariety: 'Brinjal & Tomato',
    cropStage: 'Flowering',
    farmType: 'Medium Land',
    fieldVulnerability: 'Medium',
    acres: 1.8,
    sowingDate: '2026-07-10',
    expectedHarvestDate: '2026-11-15',
    coordinates: {
      lat: 20.9167,
      lng: 86.5833,
    },
  },
  {
    id: 'OD-KND-8821',
    name: 'Manoj Das',
    phone: '+91 97781 90214',
    village: 'Rajnagar',
    block: 'Rajnagar',
    district: 'Kendrapara',
    state: 'Odisha',
    crop: 'Paddy',
    cropVariety: 'Pooja',
    cropStage: 'Mature',
    farmType: 'Low-lying',
    fieldVulnerability: 'High',
    acres: 4.2,
    sowingDate: '2026-06-15',
    expectedHarvestDate: '2026-10-20',
    coordinates: {
      lat: 20.5739,
      lng: 86.8142,
    },
  }
];

export const SCENARIO_WEATHER_DATA: Record<WeatherScenarioKey, WeatherData> = {
  cyclone_warning: {
    condition: 'Severe Cyclonic Storm (Bay of Bengal)',
    warningLevel: 'Red (Warning)',
    rainfallMm: 210,
    windSpeedKmh: 95,
    floodRiskPercent: 88,
    timeToImpactHours: 24,
    expectedDurationHours: 36,
    headline: 'IMD Red Alert: Severe Cyclone Approaching North Odisha Coast',
    bulletinSource: 'IMD Bhubaneswar Special Weather Bulletin No. 14 / OSDMA',
    forecastSummary:
      'Very heavy to extremely heavy rainfall with gale wind speed reaching 85-95 kmph gusting to 105 kmph expected over Balasore, Bhadrak, and Kendrapara districts during next 24 hours.'
  },
  heavy_rain: {
    condition: 'Deep Depression / Heavy Monsoon Inundation',
    warningLevel: 'Orange (Alert)',
    rainfallMm: 115,
    windSpeedKmh: 45,
    floodRiskPercent: 62,
    timeToImpactHours: 12,
    expectedDurationHours: 24,
    headline: 'IMD Orange Warning: Isolated Heavy to Very Heavy Rain Forecast',
    bulletinSource: 'IMD Meteorological Centre Bhubaneswar',
    forecastSummary:
      'Widespread rainfall with intense spells likely to inundate low-lying agricultural fields and cause surface runoff in coastal districts.'
  },
  normal: {
    condition: 'Favorable Weather / Light Cloud Cover',
    warningLevel: 'None',
    rainfallMm: 12,
    windSpeedKmh: 14,
    floodRiskPercent: 10,
    timeToImpactHours: 0,
    expectedDurationHours: 0,
    headline: 'Normal Agro-Meteorological Conditions',
    bulletinSource: 'Agro-Met Advisory Service, OUAT Bhubaneswar',
    forecastSummary:
      'Scattered light showers expected. Normal farm operations, fertilizer application, and scheduled intercultural practices can proceed safely.'
  },
  post_flood: {
    condition: 'Flood Water Receding / Post-Disaster Phase',
    warningLevel: 'Yellow (Watch)',
    rainfallMm: 18,
    windSpeedKmh: 20,
    floodRiskPercent: 40,
    timeToImpactHours: 0,
    expectedDurationHours: 48,
    headline: 'Post-Submergence Damage Assessment & Field Recovery Window',
    bulletinSource: 'Department of Agriculture & Farmers Empowerment, Govt. of Odisha',
    forecastSummary:
      'Rainfall intensity has decreased substantially. Focus shifts to rapid field de-watering, silt clearing, foliar nutrient rescue, and PMFBY claims.'
  }
};

/**
 * Validated ICAR-NRRI Cuttack / OUAT Bhubaneswar Agronomic Knowledge Base
 */
export const VALIDATED_KNOWLEDGE_BASE = [
  {
    id: 'KB-CYC-PAD-MAT',
    crop: 'Paddy',
    stage: 'Mature',
    hazard: 'Cyclone Warning',
    source: 'ICAR-National Rice Research Institute (NRRI) Cuttack Advisory Bulletin',
    beforeDisaster: [
      {
        id: 'B1',
        title: 'Emergency Harvest & Safe Threshing',
        priority: 'Critical' as const,
        category: 'Harvest Protection' as const,
        instructions: [
          'If crop is 80-85% mature (grain physiological maturity), immediately harvest without waiting for complete straw drying.',
          'Shift harvested bundles to elevated covered threshing yards or village community platforms immediately.',
          'Cover existing grain bags and harvested produce with polythene tarpaulins tightly anchored with ropes.'
        ]
      },
      {
        id: 'B2',
        title: 'Deep In-Field Drainage Channels',
        priority: 'Critical' as const,
        category: 'Drainage' as const,
        instructions: [
          'Clear all bund outlets and dig lateral drainage furrows at 5-meter intervals to prevent standing water stagnation.',
          'Open field sluice gates to maximize gravity drainage towards main village canals before tidal surge peak.'
        ]
      },
      {
        id: 'B3',
        title: 'Suspend Chemical Application',
        priority: 'High' as const,
        category: 'Chemical/Fertilizer' as const,
        instructions: [
          'Immediately halt all pesticide, fungicide, or top-dressing nitrogen sprays, as high wind and rain will cause 100% chemical runoff wash-off.'
        ]
      }
    ],
    duringDisaster: [
      {
        id: 'D1',
        title: 'Farmer Safety & Field Evacuation',
        priority: 'Critical' as const,
        category: 'Crop Safety' as const,
        instructions: [
          'Strictly avoid visiting low-lying fields, open water bodies, or electrical transformer zones during active gale winds and thunderstorm spells.',
          'Move domestic draft animals and small ruminants to designated multi-purpose cyclone shelters on high ground.',
          'Store farm implements, sprayers, and power tillers inside secure dry sheds.'
        ]
      }
    ],
    afterDisaster: [
      {
        id: 'A1',
        title: 'Rapid De-submergence & Silt Washing',
        priority: 'Critical' as const,
        category: 'Drainage' as const,
        instructions: [
          'Drain stagnant floodwater from lodged crop within 24 to 48 hours to minimize grain sprouting and fungal germination.',
          'Wash silt deposits off green leaves with clean water if available to restore photosynthetic surface.',
          'If lodging occurred on mature crop, bundle and erect 4-5 hills together to keep panicles above wet mud surface.'
        ]
      },
      {
        id: 'A2',
        title: 'Potash & Salt Spray for Sprouting Inhibition',
        priority: 'High' as const,
        category: 'Chemical/Fertilizer' as const,
        instructions: [
          'Spray 5% Common Salt (NaCl) solution on mature panicles to inhibit grain sprouting in lodged paddy.',
          'Apply foliar spray of 1% MOP (Potassium Chloride) or Potassium Nitrate (13-0-45) @ 10g/litre of water once field is drained to enhance root vigour.'
        ]
      },
      {
        id: 'A3',
        title: 'Pest & Bacterial Blight Surveillance',
        priority: 'Medium' as const,
        category: 'Crop Safety' as const,
        instructions: [
          'Scout for Bacterial Leaf Blight (BLB) and Brown Planthopper (BPH) post-inundation. Spray Copper Hydroxide @ 2g/L if bacterial infection spots appear.'
        ]
      }
    ]
  },
  {
    id: 'KB-CYC-PAD-VEG',
    crop: 'Paddy',
    stage: 'Vegetative',
    hazard: 'Cyclone Warning',
    source: 'OUAT Agro-Advisory Bulletin for Coastal Odisha',
    beforeDisaster: [
      {
        id: 'BV1',
        title: 'Reinforce Field Bunds & Drainage Sills',
        priority: 'Critical' as const,
        category: 'Drainage' as const,
        instructions: [
          'Create temporary spillways on peripheral field bunds to allow excess rain to escape without breaching earthworks.',
          'Ensure nursery beds or transplanted fields maintain drainage slope.'
        ]
      },
      {
        id: 'BV2',
        title: 'Postpone Top Dressing',
        priority: 'High' as const,
        category: 'Chemical/Fertilizer' as const,
        instructions: [
          'Hold back Urea and DAP application until after storm passage and soil moisture stabilizes.'
        ]
      }
    ],
    duringDisaster: [
      {
        id: 'DV1',
        title: 'Safety First',
        priority: 'Critical' as const,
        category: 'Crop Safety' as const,
        instructions: [
          'Do not attempt field inspection or bund repairs in torrential downpours.'
        ]
      }
    ],
    afterDisaster: [
      {
        id: 'AV1',
        title: 'Fast Drainage & Foliar Nutrition',
        priority: 'Critical' as const,
        category: 'Drainage' as const,
        instructions: [
          'Remove standing water rapidly. Vegetative paddy can tolerate 3-5 days submergence if de-watered smoothly.',
          'After water recedes, top-dress 25% extra Urea + 15 kg/ha MOP to stimulate new tiller growth.'
        ]
      }
    ]
  },
  {
    id: 'KB-RAIN-VEG',
    crop: 'Vegetables',
    stage: 'Flowering',
    hazard: 'Heavy Rain',
    source: 'Directorate of Horticulture Odisha',
    beforeDisaster: [
      {
        id: 'BRV1',
        title: 'Staking & Trellis Support',
        priority: 'Critical' as const,
        category: 'Crop Safety' as const,
        instructions: [
          'Provide sturdy bamboo stakes and tie branches of tomato, brinjal, and chilli crops to prevent lodging.',
          'Earth up soil around plant roots to strengthen base and create micro-drainage channels.'
        ]
      },
      {
        id: 'BRV2',
        title: 'Raised Bed Furrow Clearing',
        priority: 'Critical' as const,
        category: 'Drainage' as const,
        instructions: [
          'Ensure furrows between raised vegetable beds are clear of weeds and silt to allow instantaneous drainage.'
        ]
      }
    ],
    duringDisaster: [
      {
        id: 'DRV1',
        title: 'Protect Nursery Trays',
        priority: 'High' as const,
        category: 'Storage' as const,
        instructions: [
          'Shift seedling nursery trays to polyhouse or verandas to avoid rain splatter damage.'
        ]
      }
    ],
    afterDisaster: [
      {
        id: 'ARV1',
        title: 'Fungicidal Drenching & Aeration',
        priority: 'Critical' as const,
        category: 'Chemical/Fertilizer' as const,
        instructions: [
          'Drench root zone with Copper Oxychloride @ 3g/L or Ridomil Gold @ 2g/L to prevent damping off and root rot.',
          'Gently cultivate surface soil once workable to break crust and allow aeration to asphyxiated roots.'
        ]
      }
    ]
  }
];

export const ODISHA_DISTRICTS_DATA: DistrictOfficerStats[] = [
  {
    id: 'balasore',
    districtName: 'Balasore',
    registeredFarmers: 1284,
    highRiskFarms: 342,
    criticalFarms: 87,
    advisoriesSent: 1102,
    riskLevel: 'Critical',
    vulnerabilityFactor: 'Low-lying coastal plains & Subarnarekha river mouth confluence',
    primaryCrops: ['Paddy', 'Betel Vine', 'Mustard']
  },
  {
    id: 'bhadrak',
    districtName: 'Bhadrak',
    registeredFarmers: 940,
    highRiskFarms: 215,
    criticalFarms: 48,
    advisoriesSent: 820,
    riskLevel: 'High',
    vulnerabilityFactor: 'Baitarani river basin flood overflow risk',
    primaryCrops: ['Paddy', 'Vegetables', 'Jute']
  },
  {
    id: 'kendrapara',
    districtName: 'Kendrapara',
    registeredFarmers: 1120,
    highRiskFarms: 380,
    criticalFarms: 112,
    advisoriesSent: 1045,
    riskLevel: 'Critical',
    vulnerabilityFactor: 'Estuarine delta & tidal surge inundation susceptibility',
    primaryCrops: ['Paddy', 'Pulses', 'Coconut']
  },
  {
    id: 'jagatsinghpur',
    districtName: 'Jagatsinghpur',
    registeredFarmers: 860,
    highRiskFarms: 190,
    criticalFarms: 32,
    advisoriesSent: 790,
    riskLevel: 'High',
    vulnerabilityFactor: 'Mahanadi distributaries & coastal embankment exposure',
    primaryCrops: ['Paddy', 'Vegetables', 'Betel Vine']
  },
  {
    id: 'puri',
    districtName: 'Puri',
    registeredFarmers: 980,
    highRiskFarms: 160,
    criticalFarms: 24,
    advisoriesSent: 890,
    riskLevel: 'Moderate',
    vulnerabilityFactor: 'Chilika periphery & coastal gale winds',
    primaryCrops: ['Paddy', 'Groundnut', 'Vegetables']
  },
  {
    id: 'ganjam',
    districtName: 'Ganjam',
    registeredFarmers: 1350,
    highRiskFarms: 110,
    criticalFarms: 18,
    advisoriesSent: 1200,
    riskLevel: 'Moderate',
    vulnerabilityFactor: 'Rushikulya basin flash flood & wind impact',
    primaryCrops: ['Paddy', 'Cotton', 'Groundnut']
  },
  {
    id: 'cuttack',
    districtName: 'Cuttack',
    registeredFarmers: 1150,
    highRiskFarms: 145,
    criticalFarms: 21,
    advisoriesSent: 980,
    riskLevel: 'Moderate',
    vulnerabilityFactor: 'Deltaic river island lowlands',
    primaryCrops: ['Paddy', 'Vegetables', 'Floriculture']
  },
  {
    id: 'mayurbhanj',
    districtName: 'Mayurbhanj',
    registeredFarmers: 780,
    highRiskFarms: 65,
    criticalFarms: 8,
    advisoriesSent: 710,
    riskLevel: 'Low',
    vulnerabilityFactor: 'Upland plateau, lower flood risk',
    primaryCrops: ['Paddy', 'Millets', 'Mustard']
  }
];

export const OFFICER_FARMER_RECORDS: OfficerFarmerRecord[] = [
  {
    id: 'OD-BLS-4921',
    name: 'Ramesh Kumar',
    location: 'Remuna, Balasore',
    district: 'Balasore',
    crop: 'Paddy (Mature)',
    acres: 3.5,
    risk: 'High',
    riskScore: 82,
    status: 'Advisory Sent',
    phone: '+91 94371 82910'
  },
  {
    id: 'OD-BDK-2104',
    name: 'Sita Devi',
    location: 'Dhamnagar, Bhadrak',
    district: 'Bhadrak',
    crop: 'Vegetables (Flowering)',
    acres: 1.8,
    risk: 'Moderate',
    riskScore: 58,
    status: 'Monitoring',
    phone: '+91 98612 34509'
  },
  {
    id: 'OD-KND-8821',
    name: 'Manoj Das',
    location: 'Rajnagar, Kendrapara',
    district: 'Kendrapara',
    crop: 'Paddy (Mature)',
    acres: 4.2,
    risk: 'Critical',
    riskScore: 91,
    status: 'Action Required',
    phone: '+91 97781 90214'
  },
  {
    id: 'OD-BLS-3310',
    name: 'Pradeep Mohapatra',
    location: 'Basta, Balasore',
    district: 'Balasore',
    crop: 'Paddy (Vegetative)',
    acres: 2.5,
    risk: 'High',
    riskScore: 78,
    status: 'SMS Delivered',
    phone: '+91 94378 11203'
  },
  {
    id: 'OD-JSP-9012',
    name: 'Kabita Rout',
    location: 'Erasama, Jagatsinghpur',
    district: 'Jagatsinghpur',
    crop: 'Betel Vine',
    acres: 1.2,
    risk: 'High',
    riskScore: 76,
    status: 'Advisory Sent',
    phone: '+91 91245 66789'
  },
  {
    id: 'OD-PUR-4411',
    name: 'Bichitra Behera',
    location: 'Brahmagiri, Puri',
    district: 'Puri',
    crop: 'Groundnut',
    acres: 3.0,
    risk: 'Moderate',
    riskScore: 52,
    status: 'Monitoring',
    phone: '+91 99380 44321'
  },
  {
    id: 'OD-KND-7719',
    name: 'Subash Chandra Nayak',
    location: 'Mahakalapada, Kendrapara',
    district: 'Kendrapara',
    crop: 'Paddy (Mature)',
    acres: 5.0,
    risk: 'Critical',
    riskScore: 94,
    status: 'Action Required',
    phone: '+91 94390 12890'
  }
];

export const INITIAL_SENSOR_TELEMETRY = {
  soilMoisturePercent: 82,
  waterLevelCm: 18,
  rainfallAccumulationMm: 76,
  temperatureCelsius: 28,
  humidityPercent: 91,
  lastUpdated: 'Just now (Live)',
  status: 'WARNING' as const,
  waterLevelTrend: [
    { time: '06:00', levelCm: 4, thresholdWarning: 15, thresholdCritical: 20 },
    { time: '09:00', levelCm: 7, thresholdWarning: 15, thresholdCritical: 20 },
    { time: '12:00', levelCm: 11, thresholdWarning: 15, thresholdCritical: 20 },
    { time: '15:00', levelCm: 14, thresholdWarning: 15, thresholdCritical: 20 },
    { time: '18:00', levelCm: 18, thresholdWarning: 15, thresholdCritical: 20 },
    { time: '21:00 (Now)', levelCm: 18, thresholdWarning: 15, thresholdCritical: 20 }
  ]
};

export const RECOVERY_KNOWLEDGE_BASE: Record<string, RecoveryRecommendation> = {
  'Paddy_Partial_Water receding': {
    crop: 'Paddy',
    damage: 'Partial damage',
    water: 'Water receding',
    immediateActions: [
      'De-submerge field immediately by digging 30cm peripheral drains to remove excess water within 36 hours.',
      'Rinse mud and silt deposits from foliage using clear pond water or knapsack sprayers before mud hardens in the sun.',
      'Gently erect lodged plants in groups of 4-5 hills and tie their tops lightly with straw strings to protect grain from ground moisture.'
    ],
    fieldDrainageAdvice: [
      'Maintain 2-3 cm thin water film once submerged standing water is evacuated to prevent soil hardening and root crack.',
      'Ensure outlet channels are unobstructed to avoid water stagnation during secondary rainfall spells.'
    ],
    nutrientRemediation: [
      'Apply foliar spray of 1.0% Urea + 1.0% MOP (Potassium Chloride) or 2% DAP solution to trigger rapid chlorophyll recovery.',
      'Spray Zinc Sulphate (0.5%) + Lime (0.25%) if interveinal yellowing (chlorosis) appears on leaves.'
    ],
    pestDiseaseWatch: [
      'Watch for Bacterial Leaf Blight (BLB), Sheath Blight, and Brown Plant Hopper (BPH).',
      'Spray Plantomycin (1g/10L) + Copper Oxychloride (25g/10L) if bacterial blight lesions develop on leaf tips.'
    ],
    insuranceClaimSteps: [
      'Photograph damaged field with GPS geo-tag timestamp via the PMFBY Crop Insurance app within 72 hours of disaster.',
      'Notify your local Gram Panchayat Agronomy Assistant (VAW) or Krushi Sahayak.',
      'Submit Form-B intimation at your local Balasore District Agriculture Office / PACS bank.'
    ],
    alternateCroppingPlan:
      'For unrecoverable patches, prepare for contingency rabi pulses (Greengram / Blackgram / Mustard) or fast-growing toria as soon as field attains workable tilth.'
  }
};
