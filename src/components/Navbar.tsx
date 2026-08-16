import React, { useMemo } from 'react';
import {
  ShieldAlert,
  Globe,
  Radio,
  MapPin,
  RefreshCw,
  Edit3,
  Sparkles,
  Sliders,
  Globe2
} from 'lucide-react';
import { WeatherData, FarmerProfile, AppLanguage } from '../types';
import { TRANSLATIONS } from '../data/translations';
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

interface NavbarProps {
  weather: WeatherData;
  farmer: FarmerProfile;
  language: AppLanguage;
  onSelectLanguage: (lang: AppLanguage) => void;
  onOpenFarmerModal: () => void;
  onSelectState?: (stateId: string) => void;
  onSelectDistrict: (districtKey: string) => void;
  onRefreshWeather: () => void;
  isWeatherLoading: boolean;
  onOpenGuide: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  weather,
  farmer,
  language,
  onSelectLanguage,
  onOpenFarmerModal,
  onSelectState,
  onSelectDistrict,
  onRefreshWeather,
  isWeatherLoading,
  onOpenGuide
}) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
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

  const getDistrictNameDisplay = () => {
    return weather.district || farmer.district || 'Balasore';
  };

  return (
    <header id="krushi-navbar" className="bg-[#1b3d2b] text-[#fbf9f5] border-b border-[#2d553f] sticky top-0 z-40 shadow-md">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-2 sm:gap-4">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-amber-400 text-[#1b3d2b] flex items-center justify-center text-xl shadow-xs font-black ring-2 ring-white/20">
              🌾
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-lg sm:text-2xl tracking-tight text-white flex items-center gap-1.5">
                  <span>{t.appName}</span>
                  <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-amber-400 text-[#1b3d2b] px-2 py-0.5 rounded-full">
                    {t.common.panIndia}
                  </span>
                </span>
              </div>
              <p className="text-[10px] sm:text-xs text-[#a3c9b1] font-medium hidden sm:block">
                {t.appSubtitle}
              </p>
            </div>
          </div>

          {/* Center: Live Automated Pan-India Weather Status + State & District Switcher */}
          <div className="hidden md:flex items-center gap-2 bg-[#224834] p-1.5 rounded-2xl border border-[#2d5a41] shadow-inner">
            {/* Live indicator */}
            <div className="flex items-center gap-1.5 px-2 py-1">
              <span className="relative flex h-2.5 w-2.5">
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                  isRedAlert ? 'bg-rose-400' : isOrangeAlert ? 'bg-amber-400' : 'bg-emerald-400'
                }`}></span>
                <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                  isRedAlert ? 'bg-rose-500' : isOrangeAlert ? 'bg-amber-500' : 'bg-emerald-500'
                }`}></span>
              </span>
              <span className="text-[11px] font-bold tracking-wider text-[#b8d9c5] uppercase flex items-center gap-1">
                <Radio className="w-3 h-3 text-amber-300 animate-pulse" />
                <span className="hidden lg:inline">{t.dashboard.liveSync}</span>
              </span>
            </div>

            {/* State Selector */}
            <div className="flex items-center gap-1 bg-[#183424] px-2 py-1 rounded-xl border border-[#264e37]">
              <Globe2 className="w-3.5 h-3.5 text-emerald-400" />
              <select
                value={currentStateId}
                onChange={(e) => handleStateChange(e.target.value)}
                className="bg-transparent text-xs font-bold text-white focus:outline-none cursor-pointer max-w-[110px]"
                title="Select Indian State"
              >
                {INDIAN_STATES.map((s) => (
                  <option key={s.id} value={s.id} className="bg-[#1b3d2b] text-white">
                    {s.nameEn}
                  </option>
                ))}
              </select>
            </div>

            {/* District Selector */}
            <div className="flex items-center gap-1 bg-[#183424] px-2.5 py-1 rounded-xl border border-[#264e37]">
              <MapPin className="w-3.5 h-3.5 text-amber-300" />
              <select
                value={farmer.districtKey || farmer.district.toLowerCase()}
                onChange={(e) => onSelectDistrict(e.target.value)}
                className="bg-transparent text-xs font-bold text-white focus:outline-none cursor-pointer max-w-[130px]"
                title="Select District for Live Weather"
              >
                {availableDistricts.map((d) => (
                  <option key={d.id} value={d.id} className="bg-[#1b3d2b] text-white">
                    {getDistrictLabel(d, language)}
                  </option>
                ))}
              </select>
            </div>

            {/* Live Warning Level Pill */}
            <div className={`px-2 py-1 rounded-xl text-xs font-bold flex items-center gap-1.5 ${
              isRedAlert
                ? 'bg-rose-500/20 text-rose-200 border border-rose-400/40'
                : isOrangeAlert
                ? 'bg-amber-500/20 text-amber-200 border border-amber-400/40'
                : 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/40'
            }`}>
              <ShieldAlert className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">{weather.warningLevel.split('(')[0]}</span>
            </div>

            {/* Refresh Weather Button */}
            <button
              onClick={onRefreshWeather}
              disabled={isWeatherLoading}
              title={t.weather.refreshBtn}
              className="p-1.5 rounded-xl hover:bg-white/10 text-[#a3c9b1] hover:text-white transition-colors cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isWeatherLoading ? 'animate-spin text-amber-300' : ''}`} />
            </button>
          </div>

          {/* Right Actions: User Farm Input Button + Language Switcher + Demo Guide */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            
            {/* User Farm Profile Input Button */}
            <button
              id="open-farmer-inputs-btn"
              onClick={onOpenFarmerModal}
              className="flex items-center gap-1.5 bg-[#2a563d] hover:bg-[#346b4c] text-white px-2.5 sm:px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-bold border border-[#3e7d58] transition-all shadow-xs cursor-pointer group"
              title="Edit Farm Profile & Input Data"
            >
              <Edit3 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-300 group-hover:scale-110 transition-transform" />
              <div className="text-left leading-tight hidden xs:block">
                <span className="block text-[10px] text-[#b8d9c5] font-semibold">
                  {language === 'or' ? 'ମୋ ଫସଲ ତଥ୍ୟ' : language === 'hi' ? 'खेत इनपुट' : 'Farm Inputs'}
                </span>
                <span className="block text-xs font-black text-amber-200 truncate max-w-[90px] sm:max-w-[120px]">
                  {farmer.name.split(' ')[0]} • {farmer.district}
                </span>
              </div>
              <span className="xs:hidden text-xs font-bold">Inputs</span>
            </button>

            {/* Language Switcher Buttons with high visual contrast */}
            <div className="flex items-center bg-[#224834] p-1 rounded-2xl border border-[#2d5a41]">
              <button
                type="button"
                onClick={() => onSelectLanguage('or')}
                className={`px-2 py-1 text-[11px] sm:text-xs font-black rounded-xl transition-all cursor-pointer ${
                  language === 'or'
                    ? 'bg-amber-400 text-[#1b3d2b] shadow-sm scale-105 ring-1 ring-white/30'
                    : 'text-[#a3c9b1] hover:text-white'
                }`}
                title="Odia (ଓଡ଼ିଆ)"
              >
                ଓଡ଼ିଆ
              </button>
              <button
                type="button"
                onClick={() => onSelectLanguage('hi')}
                className={`px-2 py-1 text-[11px] sm:text-xs font-black rounded-xl transition-all cursor-pointer ${
                  language === 'hi'
                    ? 'bg-amber-400 text-[#1b3d2b] shadow-sm scale-105 ring-1 ring-white/30'
                    : 'text-[#a3c9b1] hover:text-white'
                }`}
                title="Hindi (हिंदी)"
              >
                हिंदी
              </button>
              <button
                type="button"
                onClick={() => onSelectLanguage('en')}
                className={`px-2.5 py-1 text-[11px] sm:text-xs font-black rounded-xl transition-all cursor-pointer ${
                  language === 'en'
                    ? 'bg-amber-400 text-[#1b3d2b] shadow-sm scale-105 ring-1 ring-white/30 font-bold'
                    : 'text-[#a3c9b1] hover:text-white'
                }`}
                title="English"
              >
                English
              </button>
            </div>

            {/* Guide Button */}
            <button
              onClick={onOpenGuide}
              className="p-2 sm:px-3 sm:py-2 rounded-2xl bg-white/10 hover:bg-white/20 text-amber-200 hover:text-white text-xs font-bold transition-all border border-white/10 flex items-center gap-1 cursor-pointer"
              title="Platform Guide"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span className="hidden lg:inline">Guide</span>
            </button>
          </div>
        </div>

        {/* Mobile secondary bar for live district and refresh */}
        <div className="flex md:hidden items-center justify-between py-2 border-t border-[#264e37] text-xs gap-2">
          <div className="flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full ${isRedAlert ? 'bg-rose-400 animate-ping' : 'bg-emerald-400'}`} />
            <span className="text-[11px] text-[#b8d9c5] font-bold truncate max-w-[90px]">
              {getDistrictNameDisplay()}:
            </span>
            <span className={`font-bold text-[11px] ${isRedAlert ? 'text-rose-300' : 'text-emerald-300'}`}>
              {weather.warningLevel.split('(')[0]}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <select
              value={currentStateId}
              onChange={(e) => handleStateChange(e.target.value)}
              className="bg-[#224834] text-white text-[11px] font-bold px-1.5 py-1 rounded-xl border border-[#2d5a41] max-w-[85px]"
            >
              {INDIAN_STATES.map((s) => (
                <option key={s.id} value={s.id} className="bg-[#1b3d2b]">
                  {s.nameEn}
                </option>
              ))}
            </select>
            <select
              value={farmer.districtKey || farmer.district.toLowerCase()}
              onChange={(e) => onSelectDistrict(e.target.value)}
              className="bg-[#224834] text-white text-[11px] font-bold px-1.5 py-1 rounded-xl border border-[#2d5a41] max-w-[95px]"
            >
              {availableDistricts.map((d) => (
                <option key={d.id} value={d.id} className="bg-[#1b3d2b]">
                  {getDistrictLabel(d, language)}
                </option>
              ))}
            </select>
            <button
              onClick={onRefreshWeather}
              disabled={isWeatherLoading}
              className="p-1 rounded-lg bg-[#224834] text-amber-300"
            >
              <RefreshCw className={`w-3 h-3 ${isWeatherLoading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

