import React from 'react';
import {
  Sliders,
  AlertTriangle,
  Info,
  Waves
} from 'lucide-react';
import { SensorTelemetry, RiskBreakdown, FarmerProfile, AppLanguage } from '../types';

interface FieldSensorsPageProps {
  farmer: FarmerProfile;
  telemetry: SensorTelemetry;
  onUpdateWaterLevel: (newLevelCm: number) => void;
  riskBreakdown: RiskBreakdown;
  language: AppLanguage;
}

export const FieldSensorsPage: React.FC<FieldSensorsPageProps> = ({
  farmer,
  telemetry,
  onUpdateWaterLevel,
  language
}) => {
  const isCritical = telemetry.waterLevelCm >= 20;
  const isWarning = telemetry.waterLevelCm >= 15 && telemetry.waterLevelCm < 20;

  return (
    <div id="field-sensors-view" className="space-y-6 max-w-4xl mx-auto">
      {/* Top Header */}
      <div className="bg-[#fdfbf7] rounded-3xl p-6 border border-[#e8e2d6] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">💧</span>
            <h2 className="text-xl sm:text-2xl font-black text-[#29221b]">
              {language === 'or'
                ? 'ଜମିରେ ପାଣି ଓ ବର୍ଷା ସ୍ତର'
                : language === 'hi'
                ? 'खेत का जल स्तर एवं बाढ़ सेंसर'
                : 'Field Water & Flood Level Gauge'}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#736859] mt-1">
            {farmer.name} • {farmer.village}, {farmer.district} • {farmer.acres} {language === 'or' ? 'ଏକର ଜମି' : language === 'hi' ? 'एकड़ खेत' : 'Acres Field'}
          </p>
        </div>

        <span className={`text-xs font-bold px-3 py-1.5 rounded-full border ${
          isCritical
            ? 'bg-rose-100 text-rose-800 border-rose-200 font-black animate-pulse'
            : isWarning
            ? 'bg-amber-100 text-amber-900 border-amber-200'
            : 'bg-[#eef5ee] text-[#1b3d2b] border-[#cbe1ce]'
        }`}>
          {isCritical
            ? (language === 'or' ? '🚨 ବିପଦ ସ୍ତର ଉପରେ' : language === 'hi' ? '🚨 बाढ़ का गंभीर खतरा' : '🚨 Critical Flood Level')
            : isWarning
            ? (language === 'or' ? '⚠️ ସତର୍କତା ସ୍ତର' : language === 'hi' ? '⚠️ चेतावनी स्तर' : '⚠️ Warning Level')
            : (language === 'or' ? '✅ ସ୍ୱାଭାବିକ' : language === 'hi' ? '✅ सुरक्षित सामान्य स्तर' : '✅ Normal Level')}
        </span>
      </div>

      {/* Main Single Water Gauge Card */}
      <div className="bg-[#fdfbf7] rounded-3xl p-6 sm:p-8 border border-[#e8e2d6] shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          
          {/* Big Number & Level Description */}
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#8c7e6c]">
              {language === 'or'
                ? 'ଜମିରେ ଜମିଥିବା ପାଣିର ଉଚ୍ଚତା'
                : language === 'hi'
                ? 'खेत में भरे पानी की वर्तमान गहराई'
                : 'Current Water Depth in Field'}
            </span>

            <div className="flex items-baseline gap-2">
              <span className={`text-5xl sm:text-6xl font-black ${
                isCritical ? 'text-[#b91c1c]' : isWarning ? 'text-[#b45309]' : 'text-[#204a33]'
              }`}>
                {telemetry.waterLevelCm}
              </span>
              <span className="text-xl font-bold text-[#736859]">cm</span>
            </div>

            <p className="text-sm font-semibold text-[#42392d] max-w-md leading-relaxed">
              {isCritical
                ? (language === 'or'
                    ? 'ପାଣି ୨୦ ସେଣ୍ଟିମିଟର ଟପିଛି! ଧାନ ଗଛ ବୁଡ଼ି ରହିଲେ ନଷ୍ଟ ହୋଇଯିବ, ତୁରନ୍ତ ହିଡ଼ କାଟି ପାଣି ବାହାର କରନ୍ତୁ।'
                    : language === 'hi'
                    ? 'जल स्तर 20 सेमी से ऊपर पहुंच गया है! डूबी हुई फसल सड़ने का खतरा है, तुरंत मेड़ काटकर पानी निकालें।'
                    : 'Water level exceeded 20 cm! Submerged paddy roots are at severe risk. Open field drains immediately.')
                : isWarning
                ? (language === 'or'
                    ? 'ପାଣି ୧୫-୨୦ ସେଣ୍ଟିମିଟର ମଧ୍ୟରେ ଅଛି। ଅଧିକ ବର୍ଷା ହେଲେ ପାଣି ବାହାର କରିବାକୁ ପ୍ରସ୍ତୁତ ରୁହନ୍ତୁ।'
                    : language === 'hi'
                    ? 'जल स्तर 15-20 सेमी के बीच है। और बारिश होने पर तुरंत पानी निकालने के लिए तैयार रहें।'
                    : 'Water level is between 15-20 cm. Prepare to drain if more heavy rain arrives.')
                : (language === 'or'
                    ? 'ପାଣି ସ୍ତର ସ୍ୱାଭାବିକ ଅଛି (<୧୫ ସେମି)।'
                    : language === 'hi'
                    ? 'जल स्तर सुरक्षित सीमा (< 15 सेमी) में है।'
                    : 'Water depth is within safe agronomic limits (< 15 cm).')}
            </p>
          </div>

          {/* Water Tank Visual */}
          <div className="w-full md:w-48 bg-[#f2ecdf] rounded-2xl p-4 border border-[#e4dccd] text-center">
            <div className="relative h-40 bg-[#e5ddd0] rounded-xl overflow-hidden flex flex-col justify-end">
              {/* Critical threshold line at 20cm (50% of 40cm max) */}
              <div className="absolute top-[50%] left-0 right-0 border-b-2 border-dashed border-[#b91c1c] z-10">
                <span className="absolute right-1 -top-4 text-[9px] font-bold text-[#b91c1c] bg-white/90 px-1 rounded">
                  Danger (20cm)
                </span>
              </div>

              {/* Water fill animation */}
              <div
                className={`w-full transition-all duration-300 ${
                  isCritical ? 'bg-[#b91c1c]' : isWarning ? 'bg-[#d97706]' : 'bg-[#1e6f9f]'
                }`}
                style={{ height: `${Math.min(100, (telemetry.waterLevelCm / 40) * 100)}%` }}
              >
                <div className="w-full h-2 bg-white/30"></div>
              </div>
            </div>
            <span className="text-[11px] font-bold text-[#736859] mt-2 block">
              {language === 'or' ? 'କ୍ଷେତ୍ର ଜଳସ୍ତର ମିଟର' : language === 'hi' ? 'फील्ड वाटर गेज' : 'Field Water Gauge'}
            </span>
          </div>
        </div>

        {/* Interactive Sensor Slider for Judge Demo */}
        <div className="mt-8 pt-6 border-t border-[#ebdcca]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2">
            <label className="text-xs font-bold text-[#29221b] flex items-center gap-1.5">
              <Sliders className="w-4 h-4 text-[#1b3d2b]" />
              <span>
                {language === 'or'
                  ? 'ପାଣି ସ୍ତର ବଦଳାଇ ପରୀକ୍ଷା କରନ୍ତୁ (Judge Demo Slider):'
                  : language === 'hi'
                  ? 'जल स्तर बदलकर सिस्टम का परीक्षण करें (Demo Slider):'
                  : 'Adjust Water Level to Test Trigger (Demo Slider):'}
              </span>
            </label>
            <span className="text-xs font-black px-2.5 py-1 rounded-lg bg-[#f0eade] text-[#1b3d2b] self-start sm:self-auto">
              {telemetry.waterLevelCm} cm
            </span>
          </div>

          <input
            id="water-level-slider"
            type="range"
            min="0"
            max="35"
            value={telemetry.waterLevelCm}
            onChange={(e) => onUpdateWaterLevel(Number(e.target.value))}
            className="w-full h-2.5 bg-[#e4dccd] rounded-lg appearance-none cursor-pointer accent-[#1b3d2b]"
          />

          <div className="flex justify-between text-[11px] text-[#736859] mt-1.5 font-medium">
            <span>0 cm (Dry)</span>
            <span>15 cm (Safe Limit)</span>
            <span className="text-[#b91c1c] font-bold">20 cm (Overflow Danger)</span>
            <span>35 cm (Flooded)</span>
          </div>
        </div>
      </div>
    </div>
  );
};
