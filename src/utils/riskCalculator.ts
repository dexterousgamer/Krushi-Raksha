import {
  CropGrowthStage,
  CropType,
  FieldVulnerability,
  RiskBreakdown,
  WeatherData,
  FarmerProfile,
  SensorTelemetry
} from '../types';

export interface CalculateFarmRiskOptions {
  farmer?: FarmerProfile;
  weather: WeatherData;
  crop?: CropType;
  cropStage?: CropGrowthStage;
  fieldVulnerability?: FieldVulnerability;
  sensorWaterLevelCm?: number;
  sensorTelemetry?: SensorTelemetry;
}

export function calculateFarmRisk(
  param1: WeatherData | CalculateFarmRiskOptions,
  cropParam?: CropType,
  cropStageParam?: CropGrowthStage,
  fieldVulnerabilityParam?: FieldVulnerability,
  sensorWaterLevelCmParam?: number
): RiskBreakdown {
  let weather: WeatherData;
  let crop: CropType = 'Paddy';
  let cropStage: CropGrowthStage = 'Mature';
  let fieldVulnerability: FieldVulnerability = 'High';
  let sensorWaterLevelCm: number | undefined;

  if (param1 && typeof param1 === 'object' && 'weather' in param1) {
    const opts = param1 as CalculateFarmRiskOptions;
    weather = opts.weather;
    if (opts.farmer) {
      crop = opts.farmer.crop;
      cropStage = opts.farmer.cropStage;
      fieldVulnerability = opts.farmer.fieldVulnerability;
    } else {
      crop = opts.crop || 'Paddy';
      cropStage = opts.cropStage || 'Mature';
      fieldVulnerability = opts.fieldVulnerability || 'High';
    }
    sensorWaterLevelCm = opts.sensorWaterLevelCm ?? opts.sensorTelemetry?.waterLevelCm;
  } else {
    weather = param1 as WeatherData;
    crop = cropParam || 'Paddy';
    cropStage = cropStageParam || 'Mature';
    fieldVulnerability = fieldVulnerabilityParam || 'High';
    sensorWaterLevelCm = sensorWaterLevelCmParam;
  }

  // 1. Weather Severity Score (0 - 100)
  let weatherSeverityScore = 20;
  if (weather.warningLevel.includes('Red')) {
    weatherSeverityScore = 95;
  } else if (weather.warningLevel.includes('Orange')) {
    weatherSeverityScore = 75;
  } else if (weather.warningLevel.includes('Yellow')) {
    weatherSeverityScore = 45;
  } else {
    weatherSeverityScore = 15;
  }

  // Adjust slightly based on wind speed & rainfall
  weatherSeverityScore = Math.min(
    100,
    Math.max(10, Math.round(weatherSeverityScore * 0.7 + (weather.rainfallMm / 200) * 20 + (weather.windSpeedKmh / 100) * 10))
  );

  // 2. Flood Risk Score (0 - 100)
  let floodRiskScore = weather.floodRiskPercent;
  if (sensorWaterLevelCm !== undefined) {
    if (sensorWaterLevelCm >= 20) {
      floodRiskScore = Math.max(floodRiskScore, 92);
    } else if (sensorWaterLevelCm >= 15) {
      floodRiskScore = Math.max(floodRiskScore, 75);
    }
  }

  // 3. Field Vulnerability Score (0 - 100)
  let fieldVulnerabilityScore = 30;
  if (fieldVulnerability === 'High') {
    fieldVulnerabilityScore = 90;
  } else if (fieldVulnerability === 'Medium') {
    fieldVulnerabilityScore = 60;
  } else {
    fieldVulnerabilityScore = 25;
  }

  // 4. Crop Vulnerability Score (0 - 100)
  let cropVulnerabilityScore = 40;
  if (crop === 'Paddy') {
    if (cropStage === 'Mature') {
      cropVulnerabilityScore = 90;
    } else if (cropStage === 'Flowering') {
      cropVulnerabilityScore = 80;
    } else if (cropStage === 'Vegetative') {
      cropVulnerabilityScore = 50;
    } else {
      cropVulnerabilityScore = 30;
    }
  } else if (crop === 'Vegetables') {
    if (cropStage === 'Flowering' || cropStage === 'Mature') {
      cropVulnerabilityScore = 95;
    } else {
      cropVulnerabilityScore = 70;
    }
  } else if (crop === 'Pulses' || crop === 'Mustard') {
    if (cropStage === 'Seedling' || cropStage === 'Flowering') {
      cropVulnerabilityScore = 85;
    } else {
      cropVulnerabilityScore = 60;
    }
  } else {
    cropVulnerabilityScore = 55;
  }

  // Transparent weighted formula:
  // Risk Score = Weather Severity × 40% + Flood Risk × 25% + Field Vulnerability × 20% + Crop Vulnerability × 15%
  const totalScore = Math.round(
    weatherSeverityScore * 0.4 +
    floodRiskScore * 0.25 +
    fieldVulnerabilityScore * 0.2 +
    cropVulnerabilityScore * 0.15
  );

  let riskLevel: 'LOW' | 'MODERATE' | 'HIGH' | 'CRITICAL' = 'LOW';
  if (totalScore >= 88) {
    riskLevel = 'CRITICAL';
  } else if (totalScore >= 70) {
    riskLevel = 'HIGH';
  } else if (totalScore >= 45) {
    riskLevel = 'MODERATE';
  } else {
    riskLevel = 'LOW';
  }

  const contributingFactors: string[] = [];
  if (weatherSeverityScore >= 70) {
    contributingFactors.push(`High weather severity (${weather.warningLevel.split('(')[0]} with ${weather.rainfallMm}mm rain forecast)`);
  }
  if (fieldVulnerability === 'High') {
    contributingFactors.push('Low-lying coastal delta field prone to rapid waterlogging');
  }
  if (cropStage === 'Mature') {
    contributingFactors.push(`${crop} is at physiological maturity (high lodging & grain sprouting risk)`);
  } else if (cropStage === 'Flowering') {
    contributingFactors.push(`${crop} is in flowering stage (flower drop & pollination disruption risk)`);
  }
  if (floodRiskScore >= 70) {
    contributingFactors.push(`High regional flood inundation probability (${floodRiskScore}%)`);
  }
  if (sensorWaterLevelCm && sensorWaterLevelCm >= 18) {
    contributingFactors.push(`Live IoT telemetry: Field water depth at ${sensorWaterLevelCm} cm (exceeding threshold)`);
  }

  if (contributingFactors.length === 0) {
    contributingFactors.push('Favorable weather and stable crop growth conditions with low inundation risk');
  }

  return {
    weatherSeverityScore,
    floodRiskScore,
    fieldVulnerabilityScore,
    cropVulnerabilityScore,
    totalRiskScore: totalScore,
    riskLevel,
    contributingFactors
  };
}
