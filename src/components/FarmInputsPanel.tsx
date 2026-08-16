import React, { useState, useEffect, useMemo } from 'react';
import {
  User,
  Phone,
  MapPin,
  Sprout,
  Layers,
  Calendar,
  Save,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Sparkles,
  Globe2
} from 'lucide-react';
import { FarmerProfile, CropType, CropGrowthStage, FieldVulnerability, FarmType, AppLanguage } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { DEFAULT_FARMER } from '../data/mockData';
import {
  INDIAN_STATES,
  PAN_INDIA_DISTRICTS,
  PAN_INDIA_PRESET_FARMERS,
  getDistrictsByState,
  getStateById,
  getDistrictById,
  getStateLabel,
  getDistrictLabel,
  findStateByDistrictId,
  DistrictOption
} from '../data/indiaGeodata';

interface FarmInputsPanelProps {
  farmer: FarmerProfile;
  onSaveFarmer: (updated: FarmerProfile) => void;
  language: AppLanguage;
  isCardOnly?: boolean;
}

export const FarmInputsPanel: React.FC<FarmInputsPanelProps> = ({
  farmer,
  onSaveFarmer,
  language,
  isCardOnly = false
}) => {
  const [formData, setFormData] = useState<FarmerProfile>(farmer);
  const [showSavedToast, setShowSavedToast] = useState(false);

  // Sync state whenever farmer prop changes
  useEffect(() => {
    setFormData(farmer);
  }, [farmer]);

  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const tInputs = t.inputsForm;

  // Determine current active stateId
  const activeStateId = useMemo(() => {
    if (formData.stateId) return formData.stateId;
    const fromDistrict = findStateByDistrictId(formData.districtKey || formData.district);
    if (fromDistrict) return fromDistrict.id;
    const matchState = INDIAN_STATES.find(s => s.nameEn.toLowerCase() === (formData.state || '').toLowerCase());
    return matchState ? matchState.id : 'odisha';
  }, [formData.stateId, formData.districtKey, formData.district, formData.state]);

  // Districts available for current active state
  const availableDistricts = useMemo(() => {
    return getDistrictsByState(activeStateId);
  }, [activeStateId]);

  const handleStateChange = (newStateId: string) => {
    const stateObj = getStateById(newStateId);
    if (!stateObj) return;

    const districtsForState = getDistrictsByState(newStateId);
    const firstDistrict = districtsForState[0] || PAN_INDIA_DISTRICTS[0];

    const updated: FarmerProfile = {
      ...formData,
      state: stateObj.nameEn,
      stateId: stateObj.id,
      district: firstDistrict.nameEn,
      districtKey: firstDistrict.id,
      coordinates: { lat: firstDistrict.lat, lng: firstDistrict.lng }
    };

    setFormData(updated);
    onSaveFarmer(updated);
    triggerToast();
  };

  const handleDistrictChange = (districtId: string) => {
    const matched = getDistrictById(districtId);
    if (matched) {
      const stateObj = getStateById(matched.stateId);
      const updated: FarmerProfile = {
        ...formData,
        state: stateObj ? stateObj.nameEn : formData.state,
        stateId: matched.stateId,
        district: matched.nameEn,
        districtKey: matched.id,
        coordinates: { lat: matched.lat, lng: matched.lng }
      };
      setFormData(updated);
      onSaveFarmer(updated);
      triggerToast();
    }
  };

  const handleFieldChange = <K extends keyof FarmerProfile>(key: K, value: FarmerProfile[K]) => {
    const updated: FarmerProfile = {
      ...formData,
      [key]: value
    };
    setFormData(updated);
    onSaveFarmer(updated);
    triggerToast();
  };

  const handleApplyPreset = (presetProfile: Partial<FarmerProfile>) => {
    const updated: FarmerProfile = {
      ...formData,
      ...presetProfile
    };
    setFormData(updated);
    onSaveFarmer(updated);
    triggerToast();
  };

  const handleResetDefault = () => {
    const resetProfile: FarmerProfile = {
      ...DEFAULT_FARMER,
      state: 'Odisha',
      stateId: 'odisha',
      district: 'Balasore',
      districtKey: 'balasore',
      soilType: 'Clay Loam'
    };
    setFormData(resetProfile);
    onSaveFarmer(resetProfile);
    triggerToast();
  };

  const triggerToast = () => {
    setShowSavedToast(true);
    setTimeout(() => {
      setShowSavedToast(false);
    }, 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveFarmer(formData);
    triggerToast();
  };

  return (
    <div id="farm-inputs-panel" className="bg-[#fdfbf7] rounded-3xl p-5 sm:p-7 border border-[#e8e2d6] shadow-sm space-y-6">
      
      {/* Header with Live Status & Toast */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#ebdcca] pb-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[#1b3d2b] text-amber-300 flex items-center justify-center text-xl shadow-xs">
            📝
          </div>
          <div>
            <h3 className="font-black text-lg sm:text-xl text-[#29221b] flex items-center gap-2">
              <span>{tInputs.title}</span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold border border-emerald-300 hidden sm:inline-block">
                🇮🇳 Pan-India
              </span>
            </h3>
            <p className="text-xs text-[#736859]">
              {tInputs.subtitle}
            </p>
          </div>
        </div>

        {/* Live Saved Badge */}
        <div className="flex items-center gap-2">
          {showSavedToast && (
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-300 animate-in fade-in duration-150">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>{tInputs.savedToast}</span>
            </span>
          )}
          <button
            type="button"
            onClick={handleResetDefault}
            className="flex items-center gap-1 text-xs font-bold text-[#8c7e6c] hover:text-[#29221b] bg-[#f0eade] hover:bg-[#e4dccd] px-3 py-1.5 rounded-xl border border-[#d9cebe] transition-colors cursor-pointer"
            title="Reset to default settings"
          >
            <RotateCcw className="w-3 h-3" />
            <span>{tInputs.resetBtn}</span>
          </button>
        </div>
      </div>

      {/* 1-Click Quick Presets for Multi-State Demo / Testing */}
      <div className="bg-[#f4eee2] p-4 rounded-2xl border border-[#e5dcce]">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#736859]">
              {tInputs.quickPresets}
            </span>
          </div>
          <span className="text-[11px] text-[#8c7e6c] font-medium hidden sm:inline-block">
            {language === 'or' ? 'ବିଭିନ୍ନ ରାଜ୍ୟର ଚାଷୀ ମଡେଲ୍' : language === 'hi' ? 'विभिन्न राज्यों के किसान मॉडल' : 'Multi-state representative farmer profiles'}
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 max-h-48 sm:max-h-none overflow-y-auto pr-1">
          {PAN_INDIA_PRESET_FARMERS.map((preset, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleApplyPreset(preset.profile)}
              className={`text-left p-3 rounded-xl border transition-all cursor-pointer group shadow-xs ${
                (formData.districtKey === preset.districtId || formData.district.toLowerCase() === preset.districtId?.toLowerCase())
                  ? 'bg-[#1b3d2b] text-white border-[#1b3d2b]'
                  : 'bg-[#fdfbf7] hover:bg-[#1b3d2b] hover:text-white border-[#e4dccd]'
              }`}
            >
              <span className={`font-bold text-xs block truncate ${
                (formData.districtKey === preset.districtId || formData.district.toLowerCase() === preset.districtId?.toLowerCase())
                  ? 'text-amber-300'
                  : 'text-[#1b3d2b] group-hover:text-amber-300'
              }`}>
                {preset.title}
              </span>
              <span className={`text-[11px] block truncate mt-0.5 ${
                (formData.districtKey === preset.districtId || formData.district.toLowerCase() === preset.districtId?.toLowerCase())
                  ? 'text-[#c4decb]'
                  : 'text-[#736859] group-hover:text-[#c4decb]'
              }`}>
                {preset.subtitle}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Interactive Input Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        
        {/* Section A: Farmer Identity & Contact */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-[#42392d] mb-1.5">
              {tInputs.farmerName} *
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-[#8c7e6c] absolute left-3 top-3" />
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => handleFieldChange('name', e.target.value)}
                placeholder="e.g. Ramesh Kumar Jena"
                className="w-full bg-[#f8f4ec] border border-[#d9cebe] rounded-xl pl-9 pr-3 py-2.5 text-sm text-[#29221b] font-semibold focus:outline-none focus:ring-2 focus:ring-[#1b3d2b]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#42392d] mb-1.5">
              {tInputs.mobileNumber} *
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-[#8c7e6c] absolute left-3 top-3" />
              <input
                type="text"
                required
                value={formData.phone}
                onChange={(e) => handleFieldChange('phone', e.target.value)}
                placeholder="+91 94372 88412"
                className="w-full bg-[#f8f4ec] border border-[#d9cebe] rounded-xl pl-9 pr-3 py-2.5 text-sm text-[#29221b] font-semibold focus:outline-none focus:ring-2 focus:ring-[#1b3d2b]"
              />
            </div>
          </div>
        </div>

        {/* Section B: Hierarchical Geography (State -> District -> Block -> Village) */}
        <div className="p-4 bg-[#fbf8f2] rounded-2xl border border-[#ebdcca] space-y-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#8c7e6c] flex items-center gap-1.5">
              <Globe2 className="w-3.5 h-3.5 text-emerald-700" />
              <span>{language === 'or' ? 'ରାଜ୍ୟ ଓ ଜିଲ୍ଲା ଅବସ୍ଥିତି (Pan-India State & District)' : language === 'hi' ? 'राज्य एवं ज़िला चयन (Pan-India Location)' : 'Administrative Location (State & District)'}</span>
            </span>
            <span className="text-[11px] text-[#736859] font-medium">
              {availableDistricts.length} {language === 'or' ? 'ଜିଲ୍ଲା ଉପଲବ୍ଧ' : language === 'hi' ? 'ज़िले उपलब्ध' : 'districts available'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {/* 1. State Selector */}
            <div>
              <label className="block text-xs font-bold text-[#42392d] mb-1">
                {tInputs.state} *
              </label>
              <select
                value={activeStateId}
                onChange={(e) => handleStateChange(e.target.value)}
                className="w-full bg-[#f8f4ec] border border-[#d9cebe] rounded-xl px-3 py-2.5 text-sm text-[#29221b] font-bold focus:outline-none focus:ring-2 focus:ring-[#1b3d2b]"
              >
                {INDIAN_STATES.map((st) => (
                  <option key={st.id} value={st.id}>
                    {getStateLabel(st, language)} ({st.region})
                  </option>
                ))}
              </select>
            </div>

            {/* 2. District Selector (Filtered dynamically by chosen state) */}
            <div>
              <label className="block text-xs font-bold text-[#42392d] mb-1">
                {tInputs.district} *
              </label>
              <select
                value={formData.districtKey || formData.district.toLowerCase()}
                onChange={(e) => handleDistrictChange(e.target.value)}
                className="w-full bg-[#f8f4ec] border border-[#d9cebe] rounded-xl px-3 py-2.5 text-sm text-[#29221b] font-bold focus:outline-none focus:ring-2 focus:ring-[#1b3d2b]"
              >
                {availableDistricts.map((d) => (
                  <option key={d.id} value={d.id}>
                    {getDistrictLabel(d, language)}
                  </option>
                ))}
              </select>
            </div>

            {/* 3. Block / Tehsil */}
            <div>
              <label className="block text-xs font-bold text-[#42392d] mb-1">
                {tInputs.block}
              </label>
              <input
                type="text"
                value={formData.block || ''}
                onChange={(e) => handleFieldChange('block', e.target.value)}
                placeholder="e.g. Block / Tehsil"
                className="w-full bg-[#f8f4ec] border border-[#d9cebe] rounded-xl px-3 py-2.5 text-sm text-[#29221b] font-medium focus:outline-none focus:ring-2 focus:ring-[#1b3d2b]"
              />
            </div>

            {/* 4. Village */}
            <div>
              <label className="block text-xs font-bold text-[#42392d] mb-1">
                {tInputs.village}
              </label>
              <input
                type="text"
                value={formData.village || ''}
                onChange={(e) => handleFieldChange('village', e.target.value)}
                placeholder="e.g. Local Village"
                className="w-full bg-[#f8f4ec] border border-[#d9cebe] rounded-xl px-3 py-2.5 text-sm text-[#29221b] font-medium focus:outline-none focus:ring-2 focus:ring-[#1b3d2b]"
              />
            </div>
          </div>
        </div>

        {/* Section C: Crop Attributes & Cultivation Stage */}
        <div className="p-4 bg-[#fbf8f2] rounded-2xl border border-[#ebdcca] space-y-3">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#8c7e6c] block">
            🌾 {language === 'or' ? 'ଫସଲ ଓ ବୃଦ୍ଧି ସ୍ଥିତି (Crop & Growth Stage)' : language === 'hi' ? 'फसल एवं वृद्धि अवस्था' : 'Crop Details & Phenological Stage'}
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div>
              <label className="block text-xs font-bold text-[#42392d] mb-1">
                {tInputs.cropType} *
              </label>
              <select
                value={formData.crop}
                onChange={(e) => handleFieldChange('crop', e.target.value as CropType)}
                className="w-full bg-[#f8f4ec] border border-[#d9cebe] rounded-xl px-3 py-2 text-sm text-[#29221b] font-bold focus:outline-none focus:ring-2 focus:ring-[#1b3d2b]"
              >
                <option value="Paddy">{tInputs.paddy}</option>
                <option value="Vegetables">{tInputs.vegetables}</option>
                <option value="Pulses">{tInputs.pulses}</option>
                <option value="Mustard">{tInputs.mustard}</option>
                <option value="Groundnut">{tInputs.groundnut}</option>
                <option value="Sugarcane">{tInputs.sugarcane}</option>
                <option value="Jute">{tInputs.jute}</option>
                <option value="Betel Vine">{tInputs.betelVine}</option>
                <option value="Millets">{tInputs.millets}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#42392d] mb-1">
                {tInputs.cropVariety}
              </label>
              <input
                type="text"
                value={formData.cropVariety || ''}
                onChange={(e) => handleFieldChange('cropVariety', e.target.value)}
                placeholder="e.g. Swarna (MTU 7029) / Hybrid"
                className="w-full bg-[#f8f4ec] border border-[#d9cebe] rounded-xl px-3 py-2 text-sm text-[#29221b] font-medium focus:outline-none focus:ring-2 focus:ring-[#1b3d2b]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#42392d] mb-1">
                {tInputs.growthStage} *
              </label>
              <select
                value={formData.cropStage}
                onChange={(e) => handleFieldChange('cropStage', e.target.value as CropGrowthStage)}
                className="w-full bg-[#f8f4ec] border border-[#d9cebe] rounded-xl px-3 py-2 text-sm text-[#29221b] font-bold focus:outline-none focus:ring-2 focus:ring-[#1b3d2b]"
              >
                <option value="Seedling">{tInputs.seedling}</option>
                <option value="Vegetative">{tInputs.vegetative}</option>
                <option value="Flowering">{tInputs.flowering}</option>
                <option value="Mature">{tInputs.mature}</option>
                <option value="Harvested">{tInputs.harvested}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section D: Field Topography, Area & Soil Properties */}
        <div className="p-4 bg-[#fbf8f2] rounded-2xl border border-[#ebdcca] space-y-3">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#8c7e6c] block">
            📐 {language === 'or' ? 'ଜମିର ଢାଞ୍ଚା ଓ ପରିମାଣ (Topography & Area)' : language === 'hi' ? 'भूमि स्थलाकृति व रकबा' : 'Land Topography & Area'}
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3.5">
            <div>
              <label className="block text-xs font-bold text-[#42392d] mb-1">
                {tInputs.landArea} *
              </label>
              <input
                type="number"
                step="0.1"
                min="0.1"
                max="100"
                required
                value={formData.acres}
                onChange={(e) => handleFieldChange('acres', parseFloat(e.target.value) || 1)}
                className="w-full bg-[#f8f4ec] border border-[#d9cebe] rounded-xl px-3 py-2 text-sm text-[#29221b] font-bold focus:outline-none focus:ring-2 focus:ring-[#1b3d2b]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#42392d] mb-1">
                {tInputs.topography} *
              </label>
              <select
                value={formData.farmType}
                onChange={(e) => handleFieldChange('farmType', e.target.value as FarmType)}
                className="w-full bg-[#f8f4ec] border border-[#d9cebe] rounded-xl px-3 py-2 text-sm text-[#29221b] font-bold focus:outline-none focus:ring-2 focus:ring-[#1b3d2b]"
              >
                <option value="Low-lying">{tInputs.lowLying}</option>
                <option value="Medium Land">{tInputs.mediumLand}</option>
                <option value="Upland">{tInputs.upland}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#42392d] mb-1">
                {tInputs.vulnerabilityLevel} *
              </label>
              <select
                value={formData.fieldVulnerability}
                onChange={(e) => handleFieldChange('fieldVulnerability', e.target.value as FieldVulnerability)}
                className="w-full bg-[#f8f4ec] border border-[#d9cebe] rounded-xl px-3 py-2 text-sm text-[#29221b] font-bold focus:outline-none focus:ring-2 focus:ring-[#1b3d2b]"
              >
                <option value="High">{tInputs.highRisk}</option>
                <option value="Medium">{tInputs.mediumRisk}</option>
                <option value="Low">{tInputs.lowRisk}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#42392d] mb-1">
                {tInputs.soilType}
              </label>
              <select
                value={formData.soilType || 'Clay Loam'}
                onChange={(e) => handleFieldChange('soilType', e.target.value)}
                className="w-full bg-[#f8f4ec] border border-[#d9cebe] rounded-xl px-3 py-2 text-sm text-[#29221b] font-semibold focus:outline-none focus:ring-2 focus:ring-[#1b3d2b]"
              >
                <option value="Clay Loam">
                  {language === 'or' ? 'ଚିକିଟା ଦୋରସା (Clay Loam)' : language === 'hi' ? 'चिकनी दोमट मिट्टी (Clay Loam)' : 'Clay Loam'}
                </option>
                <option value="Heavy Clay">
                  {language === 'or' ? 'ଭାରୀ ଚିକିଟା ମାଟି (Heavy Clay)' : language === 'hi' ? 'भारी चिकनी मिट्टी (Heavy Clay)' : 'Heavy Clay'}
                </option>
                <option value="Alluvial Loam">
                  {language === 'or' ? 'ପଟୁ ମାଟି (Alluvial Loam)' : language === 'hi' ? 'जलोढ़ दोमट मिट्टी (Alluvial Loam)' : 'Alluvial Loam'}
                </option>
                <option value="Sandy Loam">
                  {language === 'or' ? 'ବାଲିଆ ଦୋରସା (Sandy Loam)' : language === 'hi' ? 'बलुई दोमट मिट्टी (Sandy Loam)' : 'Sandy Loam'}
                </option>
                <option value="Red Laterite">
                  {language === 'or' ? 'ଲାଲ୍ କଙ୍କରିଟ୍ (Red Laterite)' : language === 'hi' ? 'लाल लेटराइट मिट्टी (Red Laterite)' : 'Red Laterite'}
                </option>
                <option value="Black Cotton Soil">
                  {language === 'or' ? 'କଳା କପା ମାଟି (Black Cotton)' : language === 'hi' ? 'काली कपास मिट्टी (Black Soil)' : 'Black Cotton Soil'}
                </option>
              </select>
            </div>
          </div>
        </div>

        {/* Submit & Recalculate Button */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#736859] flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-emerald-600" />
            <span>{language === 'or' ? 'ପ୍ରତ୍ୟେକ ପରିବର୍ତ୍ତନ ସହିତ ତୁରନ୍ତ ରିସ୍କ ଓ ପରାମର୍ଶ ରିକାଲକୁଲେଟ୍ ହେଉଛି' : language === 'hi' ? 'प्रत्येक इनपुट बदलाव पर जोखिम स्कोर तुरंत स्वतः अपडेट होता है' : 'Risk assessment recalculates automatically on every field change'}</span>
          </p>

          <button
            type="submit"
            className="w-full sm:w-auto bg-[#1b3d2b] hover:bg-[#132c1f] text-white font-black text-sm px-6 py-3 rounded-2xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 hover:scale-[1.02]"
          >
            <Save className="w-4 h-4 text-amber-300" />
            <span>{tInputs.saveBtn}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
