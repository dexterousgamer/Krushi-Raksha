import React, { useState } from 'react';
import {
  AlertTriangle,
  ShieldAlert,
  Calendar,
  Layers,
  MapPin,
  Clock,
  ArrowRight,
  TrendingUp,
  Volume2,
  VolumeX,
  Radio,
  FileCheck,
  CheckCircle2,
  Droplets,
  Edit3,
  Sparkles,
  Info
} from 'lucide-react';
import { FarmerProfile, WeatherData, RiskBreakdown, AppLanguage } from '../types';
import { NavTab } from './Sidebar';
import { speechService } from '../utils/audioSpeech';
import { TRANSLATIONS } from '../data/translations';
import {
  formatNumber,
  formatUnit,
  getLocalizedCrop,
  getLocalizedStage,
  getLocalizedFarmType,
  getLocalizedRiskLevel
} from '../utils/localization';

interface FarmerDashboardProps {
  farmer: FarmerProfile;
  weather: WeatherData;
  riskBreakdown: RiskBreakdown;
  sensorCritical: boolean;
  onNavigate: (tab: NavTab) => void;
  onOpenFarmerModal: () => void;
  language?: AppLanguage;
}

export const FarmerDashboard: React.FC<FarmerDashboardProps> = ({
  farmer,
  weather,
  riskBreakdown,
  sensorCritical,
  onNavigate,
  onOpenFarmerModal,
  language = 'or' as AppLanguage
}) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const tDash = t.dashboard;
  const tInputs = t.inputsForm;

  const isHighRisk = riskBreakdown.totalRiskScore >= 70;
  const isCriticalRisk = riskBreakdown.totalRiskScore >= 85 || sensorCritical;

  const handleSpeakDashboard = () => {
    if (isSpeaking) {
      speechService.stop();
      setIsSpeaking(false);
      return;
    }

    let speechText = '';
    let speechTitle = '';
    if (language === 'or') {
      speechTitle = `ଚାଷୀ ସାରାଂଶ: ${farmer.name} (${farmer.village || farmer.district})`;
      speechText = `ନମସ୍କାର ${farmer.name}। ଆପଣଙ୍କ ${farmer.district} ଜିଲ୍ଲାରେ ପାଣିପାଗ ବିଭାଗର ${weather.warningLevel} ଚାଲୁଅଛି। ଆପଣଙ୍କ ${farmer.crop} ଫସଲ (${farmer.cropStage} ଅବସ୍ଥା) ପାଇଁ ବିପଦ ସ୍ତର ${riskBreakdown.totalRiskScore} ପ୍ରତିଶତ ଅଟେ। ତୁରନ୍ତ ପାଚିଲା ଫସଲ ଅମଳ କରନ୍ତୁ ଏବଂ ବିଲରୁ ପାଣି ନିଷ୍କାସନ ନାଳି ଖୋଳନ୍ତୁ।`;
    } else if (language === 'hi') {
      speechTitle = `किसान सारांश: ${farmer.name} (${farmer.village || farmer.district})`;
      speechText = `नमस्ते ${farmer.name} जी। आपके ${farmer.district} जिले में मौसम विभाग की ${weather.warningLevel} प्रभावी है। आपकी ${farmer.crop} फसल (${farmer.cropStage} अवस्था) के लिए जोखिम स्तर ${riskBreakdown.totalRiskScore} प्रतिशत है। तुरंत पकी फसल की कटाई करें और जल निकासी नाली बनाएं।`;
    } else {
      speechTitle = `Farm Summary: ${farmer.name} (${farmer.village || farmer.district})`;
      speechText = `Hello ${farmer.name}. Automated weather warning for ${farmer.district}: ${weather.warningLevel}. Total risk score for your ${farmer.crop} (${farmer.cropStage} stage) is ${riskBreakdown.totalRiskScore} out of 100. Please harvest mature crop and clear field drainage trenches immediately.`;
    }

    speechService.speak({
      language,
      text: speechText,
      title: speechTitle,
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false)
    });
  };

  const getCropDisplay = (crop: string) => {
    switch (crop) {
      case 'Paddy': return tInputs.paddy;
      case 'Vegetables': return tInputs.vegetables;
      case 'Pulses': return tInputs.pulses;
      case 'Mustard': return tInputs.mustard;
      case 'Groundnut': return tInputs.groundnut;
      case 'Sugarcane': return tInputs.sugarcane;
      case 'Jute': return tInputs.jute;
      case 'Betel Vine': return tInputs.betelVine;
      case 'Millets': return tInputs.millets;
      default: return crop;
    }
  };

  const getStageDisplay = (stage: string) => {
    switch (stage) {
      case 'Seedling': return tInputs.seedling;
      case 'Vegetative': return tInputs.vegetative;
      case 'Flowering': return tInputs.flowering;
      case 'Mature': return tInputs.mature;
      case 'Harvested': return tInputs.harvested;
      default: return stage;
    }
  };

  const getTopographyDisplay = (topo: string) => {
    switch (topo) {
      case 'Low-lying': return tInputs.lowLying;
      case 'Medium Land': return tInputs.mediumLand;
      case 'Upland': return tInputs.upland;
      default: return topo;
    }
  };

  return (
    <div id="farmer-dashboard-view" className="space-y-6 max-w-5xl mx-auto">
      
      {/* 1. Dynamic Hyperlocal Alert Banner (Based on Live Automated Predictions) */}
      <div
        id="automated-weather-alert-banner"
        className={`rounded-3xl p-5 sm:p-6 border transition-all shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4 ${
          isCriticalRisk
            ? 'bg-rose-50 border-rose-300 text-[#7f1d1d]'
            : isHighRisk
            ? 'bg-amber-50 border-amber-300 text-[#78350f]'
            : 'bg-[#eef5ee] border-[#b4dcb4] text-[#1b3d2b]'
        }`}
      >
        <div className="flex items-start gap-4">
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0 shadow-xs ${
              isCriticalRisk
                ? 'bg-rose-600 text-white animate-pulse'
                : isHighRisk
                ? 'bg-amber-500 text-white'
                : 'bg-[#204a33] text-white'
            }`}
          >
            {isCriticalRisk ? '🚨' : isHighRisk ? '⚠️' : '✅'}
          </div>

          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`text-[10px] sm:text-xs font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                  isCriticalRisk
                    ? 'bg-rose-600 text-white'
                    : isHighRisk
                    ? 'bg-amber-600 text-white'
                    : 'bg-[#204a33] text-white'
                }`}
              >
                {weather.warningLevel.split('(')[0]}
              </span>
              <span className="text-xs font-bold text-[#5a4f40] flex items-center gap-1">
                <Radio className="w-3 h-3 text-emerald-600 animate-pulse" />
                <span>{tDash.automatedForecastFor} {farmer.district}</span>
              </span>
            </div>

            <h2 className="text-lg sm:text-xl font-black text-[#29221b] leading-snug">
              {weather.headline || weather.warningTitle || `Weather Alert for ${farmer.district}`}
            </h2>

            <p className="text-xs sm:text-sm text-[#42392d] max-w-2xl leading-relaxed">
              {weather.forecastSummary || weather.alertDescription}
            </p>
          </div>
        </div>

        {/* Audio Advisory Playback Button */}
        <div className="flex items-center gap-2 self-start md:self-center shrink-0">
          <button
            id="dashboard-voice-readout-btn"
            onClick={handleSpeakDashboard}
            className="flex items-center gap-2 bg-[#204a33] hover:bg-[#183a27] text-white px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold shadow-xs transition-all cursor-pointer hover:scale-105"
          >
            {isSpeaking ? (
              <VolumeX className="w-4 h-4 text-rose-300 animate-pulse" />
            ) : (
              <Volume2 className="w-4 h-4 text-amber-300" />
            )}
            <span>
              {isSpeaking ? tDash.stopVoice : tDash.listenVoiceSummary}
            </span>
          </button>
        </div>
      </div>

      {/* 2. User Farm Profile & Inputs Summary Card with Quick Edit Button */}
      <div className="bg-[#fdfbf7] rounded-3xl p-6 sm:p-7 border border-[#e8e2d6] shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#ebdcca] pb-4 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#1b3d2b] text-amber-300 flex items-center justify-center text-xl shadow-xs">
              🌾
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-black text-lg sm:text-xl text-[#29221b]">
                  {farmer.name}
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 bg-[#eef5ee] text-[#1b3d2b] rounded-full border border-[#cbe1ce]">
                  {formatNumber(farmer.phone, language)}
                </span>
              </div>
              <p className="text-xs text-[#736859] flex items-center gap-1.5 mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-[#1b3d2b]" />
                <span>
                  {farmer.village ? `${farmer.village}, ` : ''}{farmer.block ? `${farmer.block}, ` : ''}{farmer.district}, {farmer.state || 'India'}
                </span>
              </p>
            </div>
          </div>

          {/* Edit Inputs Action Button */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => onNavigate('inputs')}
              className="flex items-center gap-1.5 bg-[#1b3d2b] hover:bg-[#132c1f] text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-2xl transition-all cursor-pointer shadow-xs group"
            >
              <Edit3 className="w-4 h-4 text-amber-300 group-hover:rotate-12 transition-transform" />
              <span>{tDash.editInputsBtn}</span>
            </button>
          </div>
        </div>

        {/* 4 Key Farmer Input Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-[#f8f4ec] p-3.5 rounded-2xl border border-[#e6dfd1]">
            <span className="text-[11px] font-bold text-[#8c7e6c] uppercase tracking-wider block">
              {tDash.cropVariety}
            </span>
            <span className="text-sm sm:text-base font-black text-[#29221b] mt-0.5 block truncate">
              {getLocalizedCrop(farmer.crop, language)}
            </span>
            <span className="text-[11px] text-[#5a4f40] block truncate">
              {farmer.cropVariety || t.common.standardCultivar}
            </span>
          </div>

          <div className="bg-[#f8f4ec] p-3.5 rounded-2xl border border-[#e6dfd1]">
            <span className="text-[11px] font-bold text-[#8c7e6c] uppercase tracking-wider block">
              {tDash.growthStage}
            </span>
            <span className="text-sm sm:text-base font-black text-[#29221b] mt-0.5 block">
              {getLocalizedStage(farmer.cropStage, language)}
            </span>
            <span className="text-[11px] text-[#b45309] font-bold block">
              {farmer.cropStage === 'Mature' ? (language === 'or' ? '⚡ ତୁରନ୍ତ ଅମଳ ଆବଶ୍ୟକ' : language === 'hi' ? '⚡ कटाई योग्य' : '⚡ Ready to Harvest') : (language === 'or' ? 'ସତର୍କତା ବଜାୟ ରଖନ୍ତୁ' : language === 'hi' ? 'सतर्क रहें' : 'Normal Vigilance')}
            </span>
          </div>

          <div className="bg-[#f8f4ec] p-3.5 rounded-2xl border border-[#e6dfd1]">
            <span className="text-[11px] font-bold text-[#8c7e6c] uppercase tracking-wider block">
              {tDash.areaTopography}
            </span>
            <span className="text-sm sm:text-base font-black text-[#29221b] mt-0.5 block">
              {formatUnit(farmer.acres, 'acres', language)}
            </span>
            <span className="text-[11px] text-[#5a4f40] block">
              {getLocalizedFarmType(farmer.farmType, language)} ({farmer.soilType || 'Clay Loam'})
            </span>
          </div>

          <div className="bg-[#f8f4ec] p-3.5 rounded-2xl border border-[#e6dfd1]">
            <span className="text-[11px] font-bold text-[#8c7e6c] uppercase tracking-wider block">
              {tDash.vulnerability}
            </span>
            <span className={`text-sm sm:text-base font-black mt-0.5 block ${
              farmer.fieldVulnerability === 'High' ? 'text-[#b91c1c]' : 'text-[#d97706]'
            }`}>
              {farmer.fieldVulnerability === 'High' ? tInputs.highRisk : farmer.fieldVulnerability === 'Medium' ? tInputs.mediumRisk : tInputs.lowRisk}
            </span>
            <span className="text-[11px] text-[#736859] block">
              {farmer.fieldVulnerability === 'High' ? (language === 'or' ? 'ଖାଲୁଆ ବନ୍ୟାପ୍ରବଣ ଅଞ୍ଚଳ' : language === 'hi' ? 'निचला बाढ़ क्षेत्र' : 'Low-lying flood basin') : (language === 'or' ? 'ଦ୍ରୁତ ନିଷ୍କାସନ' : language === 'hi' ? 'शीघ्र निकासी' : 'Rapid drainage')}
            </span>
          </div>
        </div>
      </div>

      {/* 3. Transparent Dynamic Risk Calculation Breakdown */}
      <div className="bg-[#fdfbf7] rounded-3xl p-6 sm:p-7 border border-[#e8e2d6] shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#ebdcca] pb-4 mb-5">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#8c7e6c] block">
              {tDash.weightedCalculation}
            </span>
            <h3 className="text-base sm:text-lg font-black text-[#29221b] mt-0.5">
              {tDash.riskScoreTitle}
            </h3>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <span className="text-2xl sm:text-3xl font-black text-[#29221b]">
                {formatNumber(riskBreakdown.totalRiskScore, language)}
                <span className="text-base text-[#736859]">/{formatNumber(100, language)}</span>
              </span>
              <span className="block text-[10px] font-bold text-[#8c7e6c]">
                {tDash.weightedCalculation}
              </span>
            </div>

            <span
              className={`px-3 py-1.5 rounded-2xl text-xs font-black uppercase tracking-wider border ${
                riskBreakdown.riskLevel === 'CRITICAL'
                  ? 'bg-rose-100 text-rose-800 border-rose-300 animate-pulse'
                  : riskBreakdown.riskLevel === 'HIGH'
                  ? 'bg-amber-100 text-amber-900 border-amber-300'
                  : riskBreakdown.riskLevel === 'MODERATE'
                  ? 'bg-yellow-100 text-yellow-900 border-yellow-300'
                  : 'bg-emerald-100 text-emerald-900 border-emerald-300'
              }`}
            >
              {getLocalizedRiskLevel(riskBreakdown.riskLevel, language)}
            </span>
          </div>
        </div>

        {/* 4-Part Risk Weight Bars */}
        <div className="space-y-3.5">
          <div>
            <div className="flex justify-between text-xs font-bold text-[#42392d] mb-1">
              <span>{tDash.weatherSeverityWeight} {weather.warningLevel.split('(')[0]}</span>
              <span>{formatUnit(riskBreakdown.weatherSeverityScore, 'percent', language)}</span>
            </div>
            <div className="w-full bg-[#ebdcca] h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-[#b91c1c] h-full rounded-full transition-all duration-500"
                style={{ width: `${riskBreakdown.weatherSeverityScore}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-bold text-[#42392d] mb-1">
              <span>{tDash.floodProbWeight}</span>
              <span>{formatUnit(riskBreakdown.floodRiskScore, 'percent', language)}</span>
            </div>
            <div className="w-full bg-[#ebdcca] h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-[#d97706] h-full rounded-full transition-all duration-500"
                style={{ width: `${riskBreakdown.floodRiskScore}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-bold text-[#42392d] mb-1">
              <span>{tDash.topographyWeight} ({getLocalizedFarmType(farmer.farmType, language)})</span>
              <span>{formatUnit(riskBreakdown.fieldVulnerabilityScore, 'percent', language)}</span>
            </div>
            <div className="w-full bg-[#ebdcca] h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-[#1b3d2b] h-full rounded-full transition-all duration-500"
                style={{ width: `${riskBreakdown.fieldVulnerabilityScore}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-bold text-[#42392d] mb-1">
              <span>{tDash.cropSensitivityWeight} ({getLocalizedCrop(farmer.crop, language)} - {getLocalizedStage(farmer.cropStage, language)})</span>
              <span>{formatUnit(riskBreakdown.cropVulnerabilityScore, 'percent', language)}</span>
            </div>
            <div className="w-full bg-[#ebdcca] h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-[#204a33] h-full rounded-full transition-all duration-500"
                style={{ width: `${riskBreakdown.cropVulnerabilityScore}%` }}
              />
            </div>
          </div>
        </div>

        {/* Contributing Factors Pills */}
        <div className="mt-5 pt-4 border-t border-[#ebdcca]">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#8c7e6c] block mb-2">
            {tDash.keyDrivers}
          </span>
          <div className="flex flex-wrap gap-2">
            {riskBreakdown.contributingFactors.map((factor, idx) => (
              <span
                key={idx}
                className="text-xs bg-[#f8f4ec] text-[#42392d] border border-[#e6dfd1] px-3 py-1 rounded-xl font-medium"
              >
                • {factor}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Immediate High-Priority Action Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div
          onClick={() => onNavigate('advisory')}
          className="p-5 rounded-3xl bg-[#fdfbf7] hover:bg-[#f5efe3] border border-[#e8e2d6] transition-all cursor-pointer group shadow-xs space-y-2 flex flex-col justify-between"
        >
          <div>
            <div className="w-9 h-9 rounded-xl bg-[#1b3d2b] text-white flex items-center justify-center text-lg mb-2">
              💡
            </div>
            <h4 className="font-bold text-sm sm:text-base text-[#29221b] group-hover:text-[#1b3d2b]">
              {tDash.actionGuideCard}
            </h4>
            <p className="text-xs text-[#5a4f40] mt-1 leading-relaxed">
              {tDash.actionGuideDesc}
            </p>
          </div>
          <div className="flex items-center gap-1 text-xs font-bold text-[#1b3d2b] pt-2 border-t border-[#ebdcca]">
            <span>{language === 'or' ? '୩-ପର୍ଯ୍ୟାୟ ନିର୍ଦ୍ଦେଶାବଳୀ ଦେଖନ୍ତୁ' : language === 'hi' ? '3-चरण निर्देश देखें' : 'View 3-Stage Checklist'}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        <div
          onClick={() => onNavigate('weather')}
          className="p-5 rounded-3xl bg-[#fdfbf7] hover:bg-[#f5efe3] border border-[#e8e2d6] transition-all cursor-pointer group shadow-xs space-y-2 flex flex-col justify-between"
        >
          <div>
            <div className="w-9 h-9 rounded-xl bg-[#d97706] text-white flex items-center justify-center text-lg mb-2">
              ⛈️
            </div>
            <h4 className="font-bold text-sm sm:text-base text-[#29221b] group-hover:text-[#d97706]">
              {tDash.weatherRadarCard}
            </h4>
            <p className="text-xs text-[#5a4f40] mt-1 leading-relaxed">
              {tDash.weatherRadarDesc}
            </p>
          </div>
          <div className="flex items-center gap-1 text-xs font-bold text-[#d97706] pt-2 border-t border-[#ebdcca]">
            <span>{language === 'or' ? 'ପାଣିପାଗ ଗ୍ରାଫ୍ ଦେଖନ୍ତୁ' : language === 'hi' ? 'मौसम ग्राफ देखें' : 'View Timeline Chart'}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        <div
          onClick={() => onNavigate('comms')}
          className="p-5 rounded-3xl bg-[#fdfbf7] hover:bg-[#f5efe3] border border-[#e8e2d6] transition-all cursor-pointer group shadow-xs space-y-2 flex flex-col justify-between"
        >
          <div>
            <div className="w-9 h-9 rounded-xl bg-[#204a33] text-white flex items-center justify-center text-lg mb-2">
              📞
            </div>
            <h4 className="font-bold text-sm sm:text-base text-[#29221b] group-hover:text-[#204a33]">
              {tDash.commsCard}
            </h4>
            <p className="text-xs text-[#5a4f40] mt-1 leading-relaxed">
              {tDash.commsDesc}
            </p>
          </div>
          <div className="flex items-center gap-1 text-xs font-bold text-[#204a33] pt-2 border-t border-[#ebdcca]">
            <span>{language === 'or' ? 'IVR ଓ SMS ପରୀକ୍ଷା କରନ୍ତୁ' : language === 'hi' ? 'IVR व SMS परीक्षण' : 'Test IVR & SMS'}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </div>
  );
};
