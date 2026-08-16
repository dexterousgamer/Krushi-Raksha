import React, { useState, useMemo } from 'react';
import {
  CloudRain,
  Wind,
  Droplets,
  Clock,
  Radio,
  RefreshCw,
  MapPin,
  Compass,
  Gauge,
  Calendar,
  Volume2,
  VolumeX,
  AlertTriangle,
  Info,
  Globe2
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Line,
  ComposedChart
} from 'recharts';
import { WeatherData, FarmerProfile, AppLanguage } from '../types';
import { speechService } from '../utils/audioSpeech';
import {
  INDIAN_STATES,
  PAN_INDIA_DISTRICTS,
  getDistrictsByState,
  getStateById,
  getDistrictById,
  getStateLabel,
  getDistrictLabel,
  findStateByDistrictId
} from '../data/indiaGeodata';
import { formatNumber, formatUnit } from '../utils/localization';

interface WeatherAlertPageProps {
  weather: WeatherData;
  farmer: FarmerProfile;
  onSelectState?: (stateId: string) => void;
  onSelectDistrict: (districtKey: string) => void;
  onRefreshWeather: () => void;
  isWeatherLoading: boolean;
  language: AppLanguage;
}

export const WeatherAlertPage: React.FC<WeatherAlertPageProps> = ({
  weather,
  farmer,
  onSelectState,
  onSelectDistrict,
  onRefreshWeather,
  isWeatherLoading,
  language
}) => {
  const [isSpeaking, setIsSpeaking] = useState(false);

  const isRedAlert = weather.warningLevel.toLowerCase().includes('red');
  const isOrangeAlert = weather.warningLevel.toLowerCase().includes('orange');

  const currentStateId = useMemo(() => {
    if (farmer.stateId) return farmer.stateId;
    const foundState = findStateByDistrictId(farmer.districtKey || farmer.district);
    if (foundState) return foundState.id;
    const match = INDIAN_STATES.find(s => s.nameEn.toLowerCase() === (farmer.state || '').toLowerCase());
    return match ? match.id : 'odisha';
  }, [farmer.stateId, farmer.districtKey, farmer.district, farmer.state]);

  const availableDistricts = useMemo(() => {
    return getDistrictsByState(currentStateId);
  }, [currentStateId]);

  const handleStateChange = (stateId: string) => {
    if (onSelectState) {
      onSelectState(stateId);
    } else {
      const districts = getDistrictsByState(stateId);
      if (districts.length > 0) {
        onSelectDistrict(districts[0].id);
      }
    }
  };

  const handleSpeakWeather = () => {
    if (isSpeaking) {
      speechService.stop();
      setIsSpeaking(false);
      return;
    }

    let speechText = '';
    let speechTitle = '';
    if (language === 'or') {
      speechTitle = `${farmer.district} ପାଣିପାଗ ସତର୍କତା`;
      speechText = `ପାଣିପାଗ ସୂଚନା: ${farmer.district} ପାଇଁ ${weather.warningLevel} ଜାରି କରାଯାଇଛି। ଆଗାମୀ ୨୪ ଘଣ୍ଟାରେ ${weather.rainfallMm} ମିଲିମିଟର ବର୍ଷା ଏବଂ ${weather.windSpeedKmh} କିଲୋମିଟର ପ୍ରତି ଘଣ୍ଟା ବେଗରେ ପବନ ହେବାର ସମ୍ଭାବନା ଅଛି।`;
    } else if (language === 'hi') {
      speechTitle = `${farmer.district} मौसम चेतावनी`;
      speechText = `मौसम सूचना: ${farmer.district} (${farmer.state || 'भारत'}) हेतु ${weather.warningLevel} जारी किया गया है। अगले 24 घंटों में ${weather.rainfallMm} मिमी वर्षा एवं ${weather.windSpeedKmh} किमी प्रति घंटा की रफ्तार से हवाएं चलने का पूर्वानुमान है।`;
    } else {
      speechTitle = `${farmer.district} Weather Forecast`;
      speechText = `Automated weather forecast for ${farmer.district}, ${farmer.state || 'India'}: ${weather.warningLevel}. Rainfall expected: ${weather.rainfallMm} millimeters with sustained wind speeds of ${weather.windSpeedKmh} kilometers per hour and gusts up to ${weather.windGustKmh || 75} km/h.`;
    }

    speechService.speak({
      language,
      text: speechText,
      title: speechTitle,
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false)
    });
  };

  // Timeline data for chart
  const timelineData = weather.timeline && weather.timeline.length > 0
    ? weather.timeline
    : [
        { time: 'Now', rainfall: 12, windSpeed: weather.windSpeedKmh, windGust: weather.windGustKmh || 65 },
        { time: '+2h', rainfall: 24, windSpeed: weather.windSpeedKmh + 8, windGust: (weather.windGustKmh || 65) + 12 },
        { time: '+4h', rainfall: 42, windSpeed: weather.windSpeedKmh + 18, windGust: (weather.windGustKmh || 65) + 24 },
        { time: '+6h', rainfall: 58, windSpeed: weather.windSpeedKmh + 25, windGust: (weather.windGustKmh || 65) + 32 },
        { time: '+8h', rainfall: 38, windSpeed: weather.windSpeedKmh + 16, windGust: (weather.windGustKmh || 65) + 20 },
        { time: '+10h', rainfall: 22, windSpeed: weather.windSpeedKmh + 8, windGust: (weather.windGustKmh || 65) + 10 },
        { time: '+12h', rainfall: 14, windSpeed: weather.windSpeedKmh, windGust: weather.windGustKmh || 50 }
      ];

  return (
    <div id="weather-alerts-view" className="space-y-6 max-w-5xl mx-auto">
      
      {/* Top Header Card with State & District Selector & Automated Status */}
      <div className="bg-[#fdfbf7] rounded-3xl p-6 border border-[#e8e2d6] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">⛈️</span>
            <h2 className="text-xl sm:text-2xl font-black text-[#29221b]">
              {language === 'or'
                ? 'ସ୍ୱୟଂଚାଳିତ ପାଣିପାଗ ଓ ବାତ୍ୟା ପୂର୍ବାନୁମାନ'
                : language === 'hi'
                ? 'स्वचालित मौसम एवं चक्रवात पूर्वानुमान (Pan-India)'
                : 'Automated Weather Intelligence (Pan-India)'}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#736859] mt-1 flex items-center gap-2 flex-wrap">
            <span className="font-semibold text-[#1b3d2b]">
              {farmer.district}, {farmer.state || 'India'} ({farmer.coordinates.lat.toFixed(2)}°N, {farmer.coordinates.lng.toFixed(2)}°E)
            </span>
            <span>•</span>
            <span className="text-[#8c7e6c]">
              Last Automated Sync: {weather.lastUpdated || 'Just Now'}
            </span>
          </p>
        </div>

        {/* State + District Switcher & Voice Button */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* State Dropdown */}
          <div className="flex items-center gap-1.5 bg-[#f0eade] px-3 py-1.5 rounded-2xl border border-[#e4dccd]">
            <Globe2 className="w-4 h-4 text-emerald-700" />
            <select
              value={currentStateId}
              onChange={(e) => handleStateChange(e.target.value)}
              className="bg-transparent text-xs sm:text-sm font-bold text-[#29221b] focus:outline-none cursor-pointer"
            >
              {INDIAN_STATES.map((s) => (
                <option key={s.id} value={s.id}>
                  {getStateLabel(s, language)}
                </option>
              ))}
            </select>
          </div>

          {/* District Dropdown */}
          <div className="flex items-center gap-1.5 bg-[#f0eade] px-3 py-1.5 rounded-2xl border border-[#e4dccd]">
            <MapPin className="w-4 h-4 text-[#1b3d2b]" />
            <select
              value={farmer.districtKey || farmer.district.toLowerCase()}
              onChange={(e) => onSelectDistrict(e.target.value)}
              className="bg-transparent text-xs sm:text-sm font-bold text-[#29221b] focus:outline-none cursor-pointer"
            >
              {availableDistricts.map((d) => (
                <option key={d.id} value={d.id}>
                  {getDistrictLabel(d, language)}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={onRefreshWeather}
            disabled={isWeatherLoading}
            className="p-2.5 rounded-2xl bg-[#f0eade] hover:bg-[#e4dccd] text-[#1b3d2b] border border-[#e4dccd] transition-colors cursor-pointer disabled:opacity-50"
            title="Refresh Live Forecast"
          >
            <RefreshCw className={`w-4 h-4 ${isWeatherLoading ? 'animate-spin text-[#d97706]' : ''}`} />
          </button>

          <button
            onClick={handleSpeakWeather}
            className="flex items-center gap-1.5 bg-[#204a33] hover:bg-[#183a27] text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-2xl shadow-xs transition-all cursor-pointer"
          >
            {isSpeaking ? (
              <VolumeX className="w-4 h-4 text-rose-300" />
            ) : (
              <Volume2 className="w-4 h-4 text-amber-300" />
            )}
            <span>
              {isSpeaking
                ? language === 'or' ? 'ବନ୍ଦ' : language === 'hi' ? 'रोकें' : 'Stop'
                : language === 'or' ? '🔊 ପାଣିପାଗ ଶୁଣନ୍ତୁ' : language === 'hi' ? '🔊 मौसम सुनें' : '🔊 Listen Weather'}
            </span>
          </button>
        </div>
      </div>

      {/* Warning Banner */}
      <div
        className={`rounded-3xl p-6 border shadow-xs flex items-start gap-4 ${
          isRedAlert
            ? 'bg-rose-50 border-rose-300 text-[#7f1d1d]'
            : isOrangeAlert
            ? 'bg-amber-50 border-amber-300 text-[#78350f]'
            : 'bg-[#eef5ee] border-[#cbe1ce] text-[#1b3d2b]'
        }`}
      >
        <div
          className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0 ${
            isRedAlert
              ? 'bg-rose-600 text-white animate-pulse'
              : isOrangeAlert
              ? 'bg-amber-500 text-white'
              : 'bg-[#204a33] text-white'
          }`}
        >
          {isRedAlert ? '🚨' : isOrangeAlert ? '⚠️' : '✅'}
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-black/10">
              {weather.warningLevel.split('(')[0]}
            </span>
            <span className="text-xs font-medium opacity-80">
              Auto-Triggered via IMD Meteorological Engine
            </span>
          </div>

          <h3 className="text-lg sm:text-xl font-bold">
            {language === 'or'
              ? (weather.warningTitleOdia || weather.warningTitle || weather.headline)
              : language === 'hi'
              ? (weather.warningTitleHindi || weather.warningTitle || weather.headline)
              : (weather.warningTitle || weather.headline)}
          </h3>

          <p className="text-xs sm:text-sm opacity-90 leading-relaxed max-w-3xl">
            {language === 'or'
              ? (weather.alertDescriptionOdia || weather.alertDescription || weather.forecastSummary)
              : language === 'hi'
              ? (weather.alertDescriptionHindi || weather.alertDescription || weather.forecastSummary)
              : (weather.alertDescription || weather.forecastSummary)}
          </p>
        </div>
      </div>

      {/* 4 Live Meteorological Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        
        {/* Rainfall */}
        <div className="bg-[#fdfbf7] p-5 rounded-3xl border border-[#e8e2d6] shadow-xs space-y-1">
          <div className="flex items-center justify-between text-[#736859]">
            <span className="text-xs font-bold uppercase tracking-wider">
              {language === 'or' ? 'ଅନୁମାନିତ ବର୍ଷା' : language === 'hi' ? 'अनुमानित वर्षा' : 'Rain Forecast'}
            </span>
            <CloudRain className="w-4 h-4 text-[#1e6f9f]" />
          </div>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-3xl font-black text-[#29221b]">{formatNumber(weather.rainfallMm, language)}</span>
            <span className="text-xs font-bold text-[#736859]">{language === 'or' ? 'ମି.ମି. / ୩୬ଘଣ୍ଟା' : language === 'hi' ? 'मिमी / ३६घंटे' : 'mm / 36h'}</span>
          </div>
          <span className="text-[11px] text-[#b45309] font-semibold block">
            {weather.rainfallMm >= 100 
              ? (language === 'or' ? 'ଅତ୍ୟଧିକ ବର୍ଷା' : language === 'hi' ? 'अत्यधिक भारी वर्षा' : 'Extreme Downpour')
              : weather.rainfallMm >= 50 
              ? (language === 'or' ? 'ପ୍ରବଳ ବର୍ଷା' : language === 'hi' ? 'भारी वर्षा' : 'Heavy Rain')
              : (language === 'or' ? 'ମଧ୍ୟମ ବର୍ଷା' : language === 'hi' ? 'मध्यम वर्षा' : 'Moderate')}
          </span>
        </div>

        {/* Wind Speed & Gusts */}
        <div className="bg-[#fdfbf7] p-5 rounded-3xl border border-[#e8e2d6] shadow-xs space-y-1">
          <div className="flex items-center justify-between text-[#736859]">
            <span className="text-xs font-bold uppercase tracking-wider">
              {language === 'or' ? 'ପବନର ବେଗ' : language === 'hi' ? 'पवन गति' : 'Wind & Gusts'}
            </span>
            <Wind className="w-4 h-4 text-[#1b3d2b]" />
          </div>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-3xl font-black text-[#29221b]">{formatNumber(weather.windSpeedKmh, language)}</span>
            <span className="text-xs font-bold text-[#736859]">{language === 'or' ? 'କି.ମି./ଘଣ୍ଟା' : language === 'hi' ? 'किमी/घंटा' : 'km/h'}</span>
          </div>
          <span className="text-[11px] text-[#736859] font-medium block truncate">
            {language === 'or' ? 'ଝଟକା ପବନ: ' : language === 'hi' ? 'झोंके: ' : 'Gusts: '}
            <strong className="text-[#b91c1c]">{formatUnit(weather.windGustKmh || 75, 'kmh', language)}</strong>
          </span>
        </div>

        {/* Temperature & Humidity */}
        <div className="bg-[#fdfbf7] p-5 rounded-3xl border border-[#e8e2d6] shadow-xs space-y-1">
          <div className="flex items-center justify-between text-[#736859]">
            <span className="text-xs font-bold uppercase tracking-wider">
              {language === 'or' ? 'ତାପମାତ୍ରା ଓ ଆର୍ଦ୍ରତା' : language === 'hi' ? 'तापमान व आर्द्रता' : 'Temp & Humidity'}
            </span>
            <Droplets className="w-4 h-4 text-[#204a33]" />
          </div>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-3xl font-black text-[#29221b]">
              {formatNumber(weather.temperatureC ?? 27, language)}
            </span>
            <span className="text-xs font-bold text-[#736859]">°{language === 'or' ? 'ସେ' : language === 'hi' ? 'से' : 'C'}</span>
          </div>
          <span className="text-[11px] text-[#736859] font-medium block">
            {language === 'or' ? 'ଆର୍ଦ୍ରତା: ' : language === 'hi' ? 'आर्द्रता: ' : 'Humidity: '}
            <strong>{formatUnit(weather.humidityPercent ?? 88, 'percent', language)}</strong>
          </span>
        </div>

        {/* Surface Pressure */}
        <div className="bg-[#fdfbf7] p-5 rounded-3xl border border-[#e8e2d6] shadow-xs space-y-1">
          <div className="flex items-center justify-between text-[#736859]">
            <span className="text-xs font-bold uppercase tracking-wider">
              {language === 'or' ? 'ବାୟୁମଣ୍ଡଳୀୟ ଚାପ' : language === 'hi' ? 'वायुमंडलीय दबाव' : 'Surface Pressure'}
            </span>
            <Gauge className="w-4 h-4 text-[#d97706]" />
          </div>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-3xl font-black text-[#29221b]">
              {formatNumber(weather.surfacePressureHpa ?? 994, language)}
            </span>
            <span className="text-xs font-bold text-[#736859]">{language === 'or' ? 'ହେ.ପା.' : language === 'hi' ? 'हे.पा.' : 'hPa'}</span>
          </div>
          <span className="text-[11px] font-semibold text-[#b91c1c] block">
            {(weather.surfacePressureHpa ?? 994) < 990 
              ? (language === 'or' ? 'ଗଭୀର ଅବପାତ' : language === 'hi' ? 'गहरा अवदाब' : 'Deep Depression') 
              : (language === 'or' ? 'ଲଘୁଚାପ କ୍ଷେତ୍ର' : language === 'hi' ? 'निम्न दबाव क्षेत्र' : 'Low Pressure System')}
          </span>
        </div>
      </div>

      {/* Hourly Rainfall & Wind Speed Progression Chart */}
      <div className="bg-[#fdfbf7] rounded-3xl p-6 sm:p-7 border border-[#e8e2d6] shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#ebdcca] pb-3">
          <div>
            <h3 className="font-bold text-base sm:text-lg text-[#29221b] flex items-center gap-2">
              <span>📊</span>
              <span>
                {language === 'or'
                  ? 'ଘଣ୍ଟାପ୍ରତି ବର୍ଷା ଓ ଝଡ଼ ପବନ ଗତି (Hourly Forecast Progression)'
                  : language === 'hi'
                  ? 'प्रति घंटा वर्षा एवं तेज हवा का पूर्वानुमान'
                  : 'Hourly Rainfall & Wind Gust Forecast'}
              </span>
            </h3>
            <p className="text-xs text-[#736859]">
              Live numerical prediction for {farmer.district} coastal delta belt
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs font-bold">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-md bg-[#1e6f9f]" />
              <span className="text-[#42392d]">Rainfall (mm)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-md bg-[#ea580c]" />
              <span className="text-[#42392d]">Wind Gust (km/h)</span>
            </div>
          </div>
        </div>

        <div className="h-64 sm:h-72 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={timelineData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e8e0d1" />
              <XAxis dataKey="time" stroke="#736859" fontSize={11} tickLine={false} />
              <YAxis stroke="#736859" fontSize={11} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fbf9f5',
                  borderColor: '#e8e2d6',
                  borderRadius: '16px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                  fontSize: '12px',
                  fontWeight: 'bold'
                }}
              />
              <Bar dataKey="rainfall" fill="#1e6f9f" radius={[6, 6, 0, 0]} name="Rainfall (mm)" />
              <Line type="monotone" dataKey="windGust" stroke="#ea580c" strokeWidth={3} dot={{ r: 4 }} name="Wind Gust (km/h)" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
