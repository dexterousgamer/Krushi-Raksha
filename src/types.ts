export type WeatherScenarioKey = 'normal' | 'heavy_rain' | 'cyclone_warning' | 'post_flood';
export type AppLanguage = 'en' | 'or' | 'hi';

export type CropType = 'Paddy' | 'Vegetables' | 'Groundnut' | 'Mustard' | 'Pulses' | 'Sugarcane' | 'Jute' | 'Betel Vine' | 'Millets';
export type CropGrowthStage = 'Seedling' | 'Vegetative' | 'Flowering' | 'Mature' | 'Harvested';
export type FieldVulnerability = 'Low' | 'Medium' | 'High';
export type FarmType = 'Upland' | 'Medium Land' | 'Low-lying';

export interface FarmerProfile {
  id: string;
  name: string;
  phone: string;
  village: string;
  block: string;
  district: string;
  districtKey?: string;
  state: string;
  stateId?: string;
  crop: CropType;
  cropVariety: string;
  cropStage: CropGrowthStage;
  farmType: FarmType;
  fieldVulnerability: FieldVulnerability;
  acres: number;
  soilType?: string;
  sowingDate: string;
  expectedHarvestDate: string;
  irrigationSource?: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface WeatherTimelinePoint {
  time: string;
  rainfall: number;
  windSpeed: number;
  windGust?: number;
  pop?: number;
}

export interface WeatherData {
  condition: string;
  warningLevel: string;
  warningCode?: 'red' | 'orange' | 'yellow' | 'green';
  rainfallMm: number;
  windSpeedKmh: number;
  windGustKmh?: number;
  temperatureC?: number;
  humidityPercent?: number;
  surfacePressureHpa?: number;
  floodRiskPercent: number;
  timeToImpactHours: number;
  expectedDurationHours: number;
  headline: string;
  bulletinSource: string;
  forecastSummary: string;
  district?: string;
  districtKey?: string;
  state?: string;
  stateId?: string;
  lastUpdated?: string;
  timeline?: WeatherTimelinePoint[];
  dataSource?: string;
  cycloneStatus?: 'active_cyclone' | 'depression' | 'heavy_monsoon' | 'normal';
  warningTitle?: string;
  warningTitleOdia?: string;
  warningTitleHindi?: string;
  alertDescription?: string;
  alertDescriptionOdia?: string;
  alertDescriptionHindi?: string;
}

export interface RiskBreakdown {
  weatherSeverityScore: number; // 0 - 100
  floodRiskScore: number; // 0 - 100
  fieldVulnerabilityScore: number; // 0 - 100
  cropVulnerabilityScore: number; // 0 - 100
  totalRiskScore: number; // 0 - 100
  riskLevel: 'LOW' | 'MODERATE' | 'HIGH' | 'CRITICAL';
  contributingFactors: string[];
}

export interface SensorTelemetry {
  soilMoisturePercent: number;
  waterLevelCm: number;
  rainfallAccumulationMm: number;
  temperatureCelsius: number;
  humidityPercent: number;
  lastUpdated: string;
  status: 'NORMAL' | 'WARNING' | 'CRITICAL';
  waterLevelTrend: { time: string; levelCm: number; thresholdWarning: number; thresholdCritical: number }[];
}

export interface AdvisoryItem {
  id: string;
  title: string;
  instructions: string[];
  priority: 'High' | 'Critical' | 'Medium';
  category: 'Drainage' | 'Harvest Protection' | 'Crop Safety' | 'Storage' | 'Chemical/Fertilizer';
}

export interface CompleteAdvisory {
  id: string;
  timestamp: string;
  farmerId: string;
  crop: CropType;
  cropStage: CropGrowthStage;
  scenario: string;
  riskScore: number;
  riskLevel: string;
  whyExplanation: string;
  beforeDisaster: AdvisoryItem[];
  duringDisaster: AdvisoryItem[];
  afterDisaster: AdvisoryItem[];
  officialSourceTag: string;
}

export interface DistrictOfficerStats {
  id: string;
  districtName: string;
  registeredFarmers: number;
  highRiskFarms: number;
  criticalFarms: number;
  advisoriesSent: number;
  riskLevel: 'Low' | 'Moderate' | 'High' | 'Critical';
  vulnerabilityFactor: string;
  primaryCrops: string[];
}

export interface OfficerFarmerRecord {
  id: string;
  name: string;
  location: string;
  district: string;
  crop: string;
  acres: number;
  risk: 'Low' | 'Moderate' | 'High' | 'Critical';
  riskScore: number;
  status: 'Advisory Sent' | 'Monitoring' | 'Action Required' | 'SMS Delivered' | 'Pending Verification';
  phone: string;
}

export interface DamageReport {
  cropDamage: 'No damage' | 'Partial damage' | 'Severe damage';
  waterStatus: 'No flooding' | 'Water receding' | 'Field still flooded';
  submergenceDays: number;
  lodgingObserved: boolean;
  estimatedLossPercent: number;
  notes: string;
}

export interface RecoveryRecommendation {
  crop: CropType;
  damage: string;
  water: string;
  immediateActions: string[];
  fieldDrainageAdvice: string[];
  nutrientRemediation: string[];
  pestDiseaseWatch: string[];
  insuranceClaimSteps: string[];
  alternateCroppingPlan: string;
}
