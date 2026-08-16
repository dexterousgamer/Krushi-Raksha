import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Sidebar, NavTab } from './components/Sidebar';
import { FarmerDashboard } from './components/FarmerDashboard';
import { FarmInputsPanel } from './components/FarmInputsPanel';
import { WeatherAlertPage } from './components/WeatherAlertPage';
import { AiAdvisoryPage } from './components/AiAdvisoryPage';
import { SmsIvrPage } from './components/SmsIvrPage';
import { FieldSensorsPage } from './components/FieldSensorsPage';
import { OfficerDashboard } from './components/OfficerDashboard';
import { RecoveryPage } from './components/RecoveryPage';
import { JudgeDemoGuideModal } from './components/JudgeDemoGuideModal';
import { AudioPlayerBar } from './components/AudioPlayerBar';
import { FarmerProfileModal } from './components/FarmerProfileModal';

import { WeatherData, FarmerProfile, SensorTelemetry, AppLanguage } from './types';
import { DEFAULT_FARMER, SCENARIO_WEATHER_DATA, INITIAL_SENSOR_TELEMETRY } from './data/mockData';
import { calculateFarmRisk } from './utils/riskCalculator';
import {
  INDIAN_STATES,
  PAN_INDIA_DISTRICTS,
  getStateById,
  getDistrictById,
  getDistrictsByState,
  findStateByDistrictId
} from './data/indiaGeodata';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  
  // Custom user inputs state for Farmer Profile with local storage persistence
  const [farmer, setFarmer] = useState<FarmerProfile>(() => {
    const saved = localStorage.getItem('krushiraksha_farmer');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return {
          ...DEFAULT_FARMER,
          ...parsed,
          state: parsed.state || 'Odisha',
          stateId: parsed.stateId || 'odisha',
          districtKey: parsed.districtKey || 'balasore',
          district: parsed.district || 'Balasore'
        };
      } catch (e) {
        console.warn('Failed to parse saved farmer profile:', e);
      }
    }
    return {
      ...DEFAULT_FARMER,
      state: 'Odisha',
      stateId: 'odisha',
      districtKey: 'balasore',
      district: 'Balasore',
      soilType: 'Clay Loam'
    };
  });

  // App Language with localStorage persistence (defaults to English or saved preference)
  const [language, setLanguageState] = useState<AppLanguage>(() => {
    const savedLang = localStorage.getItem('krushiraksha_language');
    if (savedLang === 'or' || savedLang === 'hi' || savedLang === 'en') {
      return savedLang as AppLanguage;
    }
    return 'en';
  });

  const setLanguage = (newLang: AppLanguage) => {
    setLanguageState(newLang);
    localStorage.setItem('krushiraksha_language', newLang);
  };

  const [showJudgeGuide, setShowJudgeGuide] = useState<boolean>(false);
  const [showFarmerModal, setShowFarmerModal] = useState<boolean>(false);

  // Automated Weather Data State
  const [liveWeather, setLiveWeather] = useState<WeatherData>(SCENARIO_WEATHER_DATA.cyclone_warning);
  const [isWeatherLoading, setIsWeatherLoading] = useState<boolean>(false);

  // Stateful IoT Sensor Telemetry
  const [sensorTelemetry, setSensorTelemetry] = useState<SensorTelemetry>(INITIAL_SENSOR_TELEMETRY);

  // Automated weather fetcher for any district and state across India
  const fetchAutomatedWeather = useCallback(async (districtId: string, stateName?: string) => {
    setIsWeatherLoading(true);
    try {
      const stateParam = stateName ? `&state=${encodeURIComponent(stateName)}` : '';
      const res = await fetch(`/api/weather?district=${encodeURIComponent(districtId)}${stateParam}`);
      if (res.ok) {
        const data = await res.json();
        setLiveWeather((prev) => ({
          ...prev,
          district: data.district,
          state: data.state,
          condition: data.warningTitle || `Automated Forecast for ${data.district}`,
          warningLevel: data.warningLevel || 'Yellow Alert (Be Updated)',
          warningTitle: data.warningTitle || 'Automated Weather Warning',
          warningTitleOdia: data.warningTitleOdia,
          warningTitleHindi: data.warningTitleHindi,
          alertDescription: data.alertDescription || data.forecastSummary,
          alertDescriptionOdia: data.alertDescriptionOdia,
          alertDescriptionHindi: data.alertDescriptionHindi,
          forecastSummary: data.forecastSummary,
          rainfallMm: data.rainfallMm,
          windSpeedKmh: data.windSpeedKmh,
          windGustKmh: data.windGustKmh,
          temperatureC: data.temperatureC,
          humidityPercent: data.humidityPercent,
          surfacePressureHpa: data.surfacePressureHpa,
          headline: data.headline,
          lastUpdated: data.lastUpdated,
          timeline: data.timeline || prev.timeline
        }));
      }
    } catch (err) {
      console.warn('Automated weather API fallback:', err);
    } finally {
      setIsWeatherLoading(false);
    }
  }, []);

  // Save farmer to localStorage and trigger automated weather update if district or state changed
  const handleSaveFarmer = (updated: FarmerProfile) => {
    const prevDistrict = farmer.districtKey || (farmer.district || '').toLowerCase();
    const newDistrict = updated.districtKey || (updated.district || '').toLowerCase();
    const prevState = farmer.state || 'Odisha';
    const newState = updated.state || 'Odisha';
    
    setFarmer(updated);
    localStorage.setItem('krushiraksha_farmer', JSON.stringify(updated));
    if (prevDistrict !== newDistrict || prevState !== newState) {
      fetchAutomatedWeather(newDistrict, newState);
    }
  };

  // Initial load automated weather
  useEffect(() => {
    const currentDist = farmer.districtKey || (farmer.district || '').toLowerCase();
    fetchAutomatedWeather(currentDist, farmer.state);
  }, []);

  // Handle State Selection (automatically picks first district of that state)
  const handleSelectState = (stateId: string) => {
    const stateObj = getStateById(stateId);
    const districts = getDistrictsByState(stateId);
    const firstDistrict = districts[0] || { id: 'balasore', nameEn: 'Balasore', lat: 21.4934, lng: 86.9135 };

    const updated: FarmerProfile = {
      ...farmer,
      state: stateObj ? stateObj.nameEn : 'Odisha',
      stateId: stateId,
      districtKey: firstDistrict.id,
      district: firstDistrict.nameEn,
      coordinates: { lat: firstDistrict.lat, lng: firstDistrict.lng }
    };
    handleSaveFarmer(updated);
  };

  // Sync district selector directly from Navbar / Weather page
  const handleSelectDistrict = (districtKey: string) => {
    const districtObj = getDistrictById(districtKey);
    let stateName = farmer.state || 'Odisha';
    let stateId = farmer.stateId || 'odisha';

    if (districtObj) {
      stateId = districtObj.stateId;
      const st = getStateById(districtObj.stateId);
      if (st) stateName = st.nameEn;
    }

    const updated: FarmerProfile = {
      ...farmer,
      state: stateName,
      stateId: stateId,
      districtKey: districtKey,
      district: districtObj ? districtObj.nameEn : (districtKey.charAt(0).toUpperCase() + districtKey.slice(1)),
      coordinates: districtObj ? { lat: districtObj.lat, lng: districtObj.lng } : farmer.coordinates
    };
    handleSaveFarmer(updated);
  };

  // Update IoT water level
  const handleUpdateWaterLevel = (newLevelCm: number) => {
    setSensorTelemetry(prev => ({
      ...prev,
      waterLevelCm: newLevelCm,
      rateOfRiseCmPerHour: newLevelCm > prev.waterLevelCm ? 3.5 : -1.2,
      lastReadingTime: 'Just Now'
    }));
  };

  // Dynamic Risk Score recalculation based on current farmer inputs & live weather
  const riskBreakdown = useMemo(() => {
    return calculateFarmRisk({
      farmer,
      weather: liveWeather,
      sensorTelemetry
    });
  }, [farmer, liveWeather, sensorTelemetry]);

  return (
    <div id="krushiraksha-app" className="min-h-screen bg-[#f5efe3] text-[#29221b] flex flex-col font-sans selection:bg-[#1b3d2b] selection:text-white">
      
      {/* Top Header Navbar with Language Switcher, Inputs Trigger & Automated Weather */}
      <Navbar
        weather={liveWeather}
        farmer={farmer}
        language={language}
        onSelectLanguage={setLanguage}
        onOpenFarmerModal={() => setShowFarmerModal(true)}
        onSelectState={handleSelectState}
        onSelectDistrict={handleSelectDistrict}
        onRefreshWeather={() => fetchAutomatedWeather(farmer.districtKey || (farmer.district || '').toLowerCase(), farmer.state)}
        isWeatherLoading={isWeatherLoading}
        onOpenGuide={() => setShowJudgeGuide(true)}
      />

      {/* Main Layout Container */}
      <div className="flex-1 flex flex-col lg:flex-row max-w-7xl w-full mx-auto">
        
        {/* Sidebar Navigation */}
        <Sidebar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          riskBreakdown={riskBreakdown}
          sensorCritical={sensorTelemetry.waterLevelCm >= 20}
          language={language}
        />

        {/* Content Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto max-w-5xl">
          {activeTab === 'dashboard' && (
            <FarmerDashboard
              farmer={farmer}
              weather={liveWeather}
              riskBreakdown={riskBreakdown}
              sensorCritical={sensorTelemetry.waterLevelCm >= 20}
              onNavigate={setActiveTab}
              onOpenFarmerModal={() => setShowFarmerModal(true)}
              language={language}
            />
          )}

          {activeTab === 'inputs' && (
            <div className="space-y-6">
              <FarmInputsPanel
                farmer={farmer}
                onSaveFarmer={handleSaveFarmer}
                language={language}
              />
            </div>
          )}

          {activeTab === 'weather' && (
            <WeatherAlertPage
              weather={liveWeather}
              farmer={farmer}
              onSelectState={handleSelectState}
              onSelectDistrict={handleSelectDistrict}
              onRefreshWeather={() => fetchAutomatedWeather(farmer.districtKey || (farmer.district || '').toLowerCase(), farmer.state)}
              isWeatherLoading={isWeatherLoading}
              language={language}
            />
          )}

          {activeTab === 'advisory' && (
            <AiAdvisoryPage
              farmer={farmer}
              weather={liveWeather}
              riskBreakdown={riskBreakdown}
              onOpenFarmerModal={() => setShowFarmerModal(true)}
              language={language}
            />
          )}

          {activeTab === 'comms' && (
            <SmsIvrPage
              farmer={farmer}
              weather={liveWeather}
              riskBreakdown={riskBreakdown}
              onNavigate={setActiveTab}
              language={language}
            />
          )}

          {activeTab === 'sensors' && (
            <FieldSensorsPage
              farmer={farmer}
              telemetry={sensorTelemetry}
              onUpdateWaterLevel={handleUpdateWaterLevel}
              riskBreakdown={riskBreakdown}
              language={language}
            />
          )}

          {activeTab === 'officer' && (
            <OfficerDashboard language={language} />
          )}

          {activeTab === 'recovery' && (
            <RecoveryPage
              farmer={farmer}
              scenario="cyclone_warning"
              onNavigate={setActiveTab}
              language={language}
            />
          )}
        </main>
      </div>

      {/* User Farm Inputs & Profile Modal */}
      <FarmerProfileModal
        isOpen={showFarmerModal}
        onClose={() => setShowFarmerModal(false)}
        farmer={farmer}
        onSaveFarmer={handleSaveFarmer}
        language={language}
      />

      {/* 5-Minute Hackathon Demo Guide Walkthrough Modal */}
      <JudgeDemoGuideModal
        isOpen={showJudgeGuide}
        onClose={() => setShowJudgeGuide(false)}
        onNavigateTab={setActiveTab}
        onSelectScenario={() => {}}
        language={language}
      />

      {/* Live Odia, Hindi & English Audio Broadcast Player */}
      <AudioPlayerBar appLanguage={language} />
    </div>
  );
}
