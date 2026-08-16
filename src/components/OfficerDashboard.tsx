import React, { useState } from 'react';
import {
  Building,
  Send,
  CheckCircle2,
  MapPin,
  Search
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { ODISHA_DISTRICTS_DATA, OFFICER_FARMER_RECORDS } from '../data/mockData';
import { OfficerFarmerRecord, AppLanguage } from '../types';
import { formatNumber, getLocalizedCrop, getLocalizedStage, getLocalizedRiskLevel } from '../utils/localization';

interface OfficerDashboardProps {
  language: AppLanguage;
}

export const OfficerDashboard: React.FC<OfficerDashboardProps> = ({ language }) => {
  const [selectedDistrict, setSelectedDistrict] = useState<string>('balasore');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [filterRisk, setFilterRisk] = useState<string>('all');
  const [isBroadcasting, setIsBroadcasting] = useState(false);
  const [broadcastDone, setBroadcastDone] = useState(false);
  const [farmerRecords, setFarmerRecords] = useState<OfficerFarmerRecord[]>(OFFICER_FARMER_RECORDS);

  const activeDistrictData = ODISHA_DISTRICTS_DATA.find((d) => d.id === selectedDistrict) || ODISHA_DISTRICTS_DATA[0];

  const filteredFarmers = farmerRecords.filter((farmer) => {
    const matchesSearch =
      farmer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      farmer.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      farmer.crop.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRisk = filterRisk === 'all' || farmer.risk.toLowerCase() === filterRisk.toLowerCase();
    const matchesDistrict = selectedDistrict === 'all' || farmer.district.toLowerCase() === activeDistrictData.districtName.toLowerCase();
    return matchesSearch && matchesRisk && matchesDistrict;
  });

  const handleBroadcastDistrict = () => {
    setIsBroadcasting(true);
    setTimeout(() => {
      setIsBroadcasting(false);
      setBroadcastDone(true);
      setFarmerRecords((prev) =>
        prev.map((r) =>
          r.district.toLowerCase() === activeDistrictData.districtName.toLowerCase()
            ? { ...r, status: 'Advisory Sent' }
            : r
        )
      );
      setTimeout(() => setBroadcastDone(false), 4000);
    }, 1200);
  };

  const riskDistributionData = [
    { level: 'Low (🟢)', count: 210, fill: '#1b3d2b' },
    { level: 'Moderate (🟡)', count: 645, fill: '#d97706' },
    { level: 'High (🟠)', count: 342, fill: '#ea580c' },
    { level: 'Critical (🔴)', count: 87, fill: '#b91c1c' },
  ];

  return (
    <div id="officer-dashboard-view" className="space-y-6 max-w-5xl mx-auto">
      {/* Top Header */}
      <div className="bg-[#fdfbf7] rounded-3xl p-6 border border-[#e8e2d6] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">🏛️</span>
            <h2 className="text-xl sm:text-2xl font-black text-[#29221b]">
              {language === 'or'
                ? 'ଜିଲ୍ଲା କୃଷି ଅଧିକାରୀ (DAO) କମାଣ୍ଡ ସେଣ୍ଟର'
                : language === 'hi'
                ? 'जिला कृषि अधिकारी (DAO) नियंत्रण कक्ष'
                : 'District Agriculture Officer (DAO) Command Center'}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#736859] mt-1">
            {language === 'or'
              ? 'ଓଡ଼ିଶା ଉପକୂଳ ଜିଲ୍ଲା ସମୂହର ଚାଷୀ ଡାଟାବେସ୍ ଓ ବହୁଳ ବାର୍ତ୍ତା ପ୍ରସାରଣ'
              : language === 'hi'
              ? 'ओडिशा के तटीय जिलों के किसानों का डेटाबेस व त्वरित SMS/IVR प्रसारण'
              : 'Real-time disaster risk monitoring and bulk advisory broadcast for coastal Odisha'}
          </p>
        </div>

        {/* District Selector */}
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-[#1b3d2b]" />
          <select
            value={selectedDistrict}
            onChange={(e) => setSelectedDistrict(e.target.value)}
            className="bg-[#f8f4ec] border border-[#d9cebe] rounded-2xl px-3 py-2 text-xs sm:text-sm font-bold text-[#29221b] cursor-pointer"
          >
            {ODISHA_DISTRICTS_DATA.map((d) => (
              <option key={d.id} value={d.id}>
                {d.districtName} {language === 'or' ? 'ଜିଲ୍ଲା' : language === 'hi' ? 'ज़िला' : 'District'} ({getLocalizedRiskLevel(d.riskLevel, language)})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* District KPI Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-[#fdfbf7] p-4 rounded-3xl border border-[#e8e2d6] text-center shadow-xs">
          <span className="text-xs text-[#736859] font-medium block">
            {language === 'or' ? 'ପଞ୍ଜୀକୃତ ଚାଷୀ' : language === 'hi' ? 'पंजीकृत किसान' : 'Registered Farmers'}
          </span>
          <span className="text-xl sm:text-2xl font-black text-[#1b3d2b] mt-0.5 block">
            {formatNumber(activeDistrictData.registeredFarmers.toLocaleString(), language)}
          </span>
        </div>

        <div className="bg-[#fdfbf7] p-4 rounded-3xl border border-[#e8e2d6] text-center shadow-xs">
          <span className="text-xs text-[#736859] font-medium block">
            {language === 'or' ? 'ଅତି ବିପଦପୂର୍ଣ୍ଣ ଚାଷୀ' : language === 'hi' ? 'अति संवेदनशील किसान' : 'High Risk Farmers'}
          </span>
          <span className="text-xl sm:text-2xl font-black text-[#b91c1c] mt-0.5 block">
            {formatNumber(activeDistrictData.highRiskFarms.toLocaleString(), language)}
          </span>
        </div>

        <div className="bg-[#fdfbf7] p-4 rounded-3xl border border-[#e8e2d6] text-center shadow-xs">
          <span className="text-xs text-[#736859] font-medium block">
            {language === 'or' ? 'ଗୁରୁତର ଜମି ସଂଖ୍ୟା' : language === 'hi' ? 'गंभीर प्रभावित क्षेत्र' : 'Critical Farms'}
          </span>
          <span className="text-xl sm:text-2xl font-black text-[#d97706] mt-0.5 block">
            {formatNumber(activeDistrictData.criticalFarms.toLocaleString(), language)}
          </span>
        </div>

        <div className="bg-[#fdfbf7] p-4 rounded-3xl border border-[#e8e2d6] text-center shadow-xs">
          <span className="text-xs text-[#736859] font-medium block">
            {language === 'or' ? 'ବାତ୍ୟା ଚେତାବନୀ' : language === 'hi' ? 'चेतावनी स्तर' : 'IMD Alert'}
          </span>
          <span className="text-sm sm:text-base font-black text-[#b91c1c] mt-1 block">
            {getLocalizedRiskLevel(activeDistrictData.riskLevel, language)} {language === 'or' ? 'ସତର୍କତା' : language === 'hi' ? 'अलर्ट' : 'Alert'}
          </span>
        </div>
      </div>

      {/* Bulk Broadcast Action Banner */}
      <div className="bg-[#1b3d2b] rounded-3xl p-6 text-white shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase font-bold text-amber-200 tracking-wider">
            {language === 'or' ? 'ତୁରନ୍ତ ବାର୍ତ୍ତା ପ୍ରସାରଣ' : language === 'hi' ? 'त्वरित सलाह प्रसारण' : 'HYPERLOCAL DISPATCH ENGINE'}
          </span>
          <h3 className="text-lg sm:text-xl font-bold mt-0.5">
            {language === 'or'
              ? `${activeDistrictData.districtName} ର ସମସ୍ତ ଚାଷୀଙ୍କୁ SMS ଓ IVR ଭଏସ୍ କଲ୍ ପଠାନ୍ତୁ`
              : language === 'hi'
              ? `${activeDistrictData.districtName} के सभी किसानों को SMS व वॉइस कॉल भेजें`
              : `Broadcast Automated Advice to all ${activeDistrictData.districtName} Farmers`}
          </h3>
          <p className="text-xs sm:text-sm text-[#b8d9c5] mt-1">
            {language === 'or'
              ? 'ଓଡ଼ିଆ ଓ ହିନ୍ଦୀ ଭାଷାରେ ଚାଷୀଙ୍କ ଫସଲ ଓ ସ୍ଥାନ ଅନୁସାରେ ସ୍ୱତନ୍ତ୍ର ପରାମର୍ଶ ପହଞ୍ଚିବ।'
              : language === 'hi'
              ? 'ओड़िया व हिंदी में किसानों की फसल और स्थान के अनुसार सटीक सलाह भेजी जाएगी।'
              : 'Targeted based on crop stage, flood zone vulnerability, and preferred language.'}
          </p>
        </div>

        <button
          onClick={handleBroadcastDistrict}
          disabled={isBroadcasting}
          className="flex items-center justify-center gap-2 bg-[#d97706] hover:bg-[#b45309] text-white px-6 py-3.5 rounded-2xl font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer disabled:opacity-75 shrink-0"
        >
          {isBroadcasting ? (
            <span>{language === 'or' ? 'ବାର୍ତ୍ତା ପ୍ରେରଣ ଚାଲିଛି...' : language === 'hi' ? 'प्रसारण जारी है...' : 'Broadcasting...'}</span>
          ) : broadcastDone ? (
            <>
              <CheckCircle2 className="w-5 h-5" />
              <span>{language === 'or' ? 'ବାର୍ତ୍ତା ସଫଳତାର ସହ ପଠାଗଲା!' : language === 'hi' ? 'संदेश सफलतापूर्वक भेजा गया!' : 'Broadcast Sent!'}</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>
                {language === 'or'
                  ? 'ଏବେ ବାର୍ତ୍ତା ପଠାନ୍ତୁ (Broadcast)'
                  : language === 'hi'
                  ? 'अभी संदेश भेजें (Broadcast)'
                  : 'Dispatch Advisory Now'}
              </span>
            </>
          )}
        </button>
      </div>

      {/* Farmer Registry Table */}
      <div className="bg-[#fdfbf7] rounded-3xl p-6 border border-[#e8e2d6] shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#ebdcca] pb-3">
          <h3 className="text-base sm:text-lg font-bold text-[#29221b]">
            {language === 'or' ? 'କ୍ଷେତ୍ରସ୍ତରୀୟ ଚାଷୀ ତାଲିକା' : language === 'hi' ? 'क्षेत्रीय किसान सूची' : 'District Farmer Registry'}
          </h3>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="w-4 h-4 text-[#736859] absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder={language === 'or' ? 'ଚାଷୀ ବା ଫସଲ ଖୋଜନ୍ତୁ...' : language === 'hi' ? 'किसान या फसल खोजें...' : 'Search farmer or crop...'}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-[#f8f4ec] border border-[#d9cebe] rounded-xl pl-9 pr-3 py-1.5 text-xs text-[#29221b] focus:outline-none"
              />
            </div>

            <select
              value={filterRisk}
              onChange={(e) => setFilterRisk(e.target.value)}
              className="bg-[#f8f4ec] border border-[#d9cebe] rounded-xl px-2.5 py-1.5 text-xs font-bold text-[#29221b]"
            >
              <option value="all">{language === 'or' ? 'ସମସ୍ତ ବିପଦ ସ୍ତର' : language === 'hi' ? 'सभी जोखिम स्तर' : 'All Risks'}</option>
              <option value="critical">{language === 'or' ? 'ଅତ୍ୟନ୍ତ ଗୁରୁତର' : language === 'hi' ? 'अति गंभीर' : 'Critical'}</option>
              <option value="high">{language === 'or' ? 'ଉଚ୍ଚ' : language === 'hi' ? 'उच्च' : 'High'}</option>
              <option value="moderate">{language === 'or' ? 'ମଧ୍ୟମ' : language === 'hi' ? 'मध्यम' : 'Moderate'}</option>
              <option value="low">{language === 'or' ? 'ନିମ୍ନ / ସୁରକ୍ଷିତ' : language === 'hi' ? 'सुरक्षित' : 'Low'}</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-[#42392d]">
            <thead className="bg-[#f0eade] text-[#29221b] font-bold">
              <tr>
                <th className="p-3 rounded-l-xl">{language === 'or' ? 'ଚାଷୀଙ୍କ ନାମ' : language === 'hi' ? 'किसान का नाम' : 'Farmer Name'}</th>
                <th className="p-3">{language === 'or' ? 'ଗ୍ରାମ / ବ୍ଲକ' : language === 'hi' ? 'गाँव / ब्लॉक' : 'Village / Block'}</th>
                <th className="p-3">{language === 'or' ? 'ଫସଲ ଓ ଅବସ୍ଥା' : language === 'hi' ? 'फसल एवं अवस्था' : 'Crop & Stage'}</th>
                <th className="p-3">{language === 'or' ? 'ବିପଦ ସ୍ତର' : language === 'hi' ? 'जोखिम स्तर' : 'Risk Level'}</th>
                <th className="p-3 rounded-r-xl">{language === 'or' ? 'ପ୍ରେରଣ ସ୍ଥିତି' : language === 'hi' ? 'स्थिति' : 'Dispatch Status'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ebdcca]">
              {filteredFarmers.map((f) => (
                <tr key={f.id} className="hover:bg-[#f8f4ec]">
                  <td className="p-3 font-bold text-[#29221b]">{f.name}</td>
                  <td className="p-3 text-[#736859]">{f.location}</td>
                  <td className="p-3">{getLocalizedCrop(f.crop, language)} ({getLocalizedStage(f.stage, language)})</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
                      f.risk === 'Critical'
                        ? 'bg-rose-100 text-rose-800 border border-rose-200'
                        : f.risk === 'High'
                        ? 'bg-orange-100 text-orange-800 border border-orange-200'
                        : f.risk === 'Moderate'
                        ? 'bg-amber-100 text-amber-800 border border-amber-200'
                        : 'bg-[#eef5ee] text-[#1b3d2b] border border-[#cbe1ce]'
                    }`}>
                      {getLocalizedRiskLevel(f.risk, language)}
                    </span>
                  </td>
                  <td className="p-3">
                    <span className="font-semibold text-[#1b3d2b] flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#204a33]" />
                      <span>
                        {f.status === 'Advisory Sent'
                          ? language === 'or' ? 'ପରାମର୍ଶ ପଠାଗଲା' : language === 'hi' ? 'सलाह भेजी गई' : 'Advisory Sent'
                          : language === 'or' ? 'ପ୍ରେରଣ ଅପେକ୍ଷା' : language === 'hi' ? 'प्रतीक्षारत' : f.status}
                      </span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
