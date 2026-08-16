import React, { useState } from 'react';
import {
  CheckCircle2,
  FileCheck2,
  Camera,
  Upload,
  ArrowRight,
  Volume2,
  VolumeX
} from 'lucide-react';
import { FarmerProfile, WeatherScenarioKey, AppLanguage } from '../types';
import { NavTab } from './Sidebar';
import { speechService } from '../utils/audioSpeech';
import { formatNumber, formatUnit } from '../utils/localization';

interface RecoveryPageProps {
  farmer: FarmerProfile;
  scenario: WeatherScenarioKey;
  onNavigate: (tab: NavTab) => void;
  language: AppLanguage;
}

export const RecoveryPage: React.FC<RecoveryPageProps> = ({
  farmer,
  language
}) => {
  const [claimSubmitted, setClaimSubmitted] = useState(false);
  const [lossPercent, setLossPercent] = useState('60');
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleSpeakRecovery = () => {
    if (isSpeaking) {
      speechService.stop();
      setIsSpeaking(false);
      return;
    }

    let text = '';
    let title = '';
    if (language === 'or') {
      title = 'ଫସଲ ଉଦ୍ଧାର ଓ ବୀମା ପରାମର୍ଶ';
      text = `ବାତ୍ୟା ପରବର୍ତ୍ତୀ ଫସଲ ଉଦ୍ଧାର ପରାମର୍ଶ: ପ୍ରଥମେ ୩୬ ଘଣ୍ଟା ମଧ୍ୟରେ ବିଲରୁ ଜମା ପାଣି ବାହାର କରନ୍ତୁ। ଦ୍ୱିତୀୟରେ ଧାନ ଗଜା ନହେବା ପାଇଁ ୫ ପ୍ରତିଶତ ଲୁଣ ପାଣି ସ୍ପ୍ରେ କରନ୍ତୁ। ତୃତୀୟରେ ୭୨ ଘଣ୍ଟା ଭିତରେ ପ୍ରଧାନମନ୍ତ୍ରୀ ଫସଲ ବୀମା ଯୋଜନାରେ କ୍ଷତିପୂରଣ ଆବେଦନ କରନ୍ତୁ।`;
    } else if (language === 'hi') {
      title = 'फसल बचाव व बीमा परामर्श';
      text = `बाढ़ एवं चक्रवात के बाद फसल बचाव उपाय: पहला, 36 घंटे में खेत से जमा पानी बाहर निकालें। दूसरा, भीगी धान में अंकुरण रोकने के लिए 5% नमक के पानी का छिड़काव करें। तीसरा, 72 घंटे के भीतर प्रधानमंत्री फसल बीमा योजना में मुआवजा दावा दर्ज करें।`;
    } else {
      title = 'Post-Disaster Recovery & Insurance';
      text = `Post-disaster crop recovery steps: First, drain standing floodwater within 36 hours. Second, spray 5 percent salt solution to prevent field sprouting of wet panicles. Third, file your crop insurance claim within 72 hours for fast-track settlement.`;
    }

    speechService.speak({
      language,
      text,
      title,
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false)
    });
  };

  const recoveryChecklist = [
    {
      id: 1,
      title:
        language === 'or'
          ? '୧. ୩୬ ଘଣ୍ଟା ମଧ୍ୟରେ ଜମିରୁ ପାଣି ବାହାର କରନ୍ତୁ'
          : language === 'hi'
          ? '1. 36 घंटे के भीतर खेत से पानी बाहर निकालें'
          : '1. Drain Stagnant Water in 36h',
      desc:
        language === 'or'
          ? 'ଧାନ ଗଛ ପାଣିରେ ବୁଡ଼ି ରହିଲେ ଚେର ପଚିଯାଏ। ତୁରନ୍ତ ନାଳି ସଫା କରନ୍ତୁ।'
          : language === 'hi'
          ? 'पानी में डूबी फसल की जड़ें सड़ जाती हैं। तुरंत जल निकासी नाली साफ करें।'
          : 'Drain water immediately to prevent root rotting and fungus on submerged crop.',
      icon: '🌊'
    },
    {
      id: 2,
      title:
        language === 'or'
          ? '୨. ୫% ଲୁଣ ପାଣି ସ୍ପ୍ରେ କରନ୍ତୁ (ଗଜା ବନ୍ଦ କରିବାକୁ)'
          : language === 'hi'
          ? '2. 5% नमक के घोल का छिड़काव करें (अंकुरण रोकने हेतु)'
          : '2. Spray 5% Salt (NaCl) Solution',
      desc:
        language === 'or'
          ? '୧୦୦ ଲିଟର ପାଣିରେ ୫ କେଜି ଲୁଣ ମିଶାଇ ସ୍ପ୍ରେ କଲେ ପାଚିଲା ଧାନ ଗଜା ହୁଏନାହିଁ।'
          : language === 'hi'
          ? '100 लीटर पानी में 5 किलो नमक मिलाकर छिड़कें ताकि गीली पकी फसल में अंकुरण न हो।'
          : 'Spray salt solution on damp mature panicles to prevent field sprouting.',
      icon: '🧂'
    },
    {
      id: 3,
      title:
        language === 'or'
          ? '୩. ୧% ୟୁରିଆ + ୧% ପଟାସ ସ୍ପ୍ରେ କରନ୍ତୁ'
          : language === 'hi'
          ? '3. 1% यूरिया + 1% पोटाश का पर्णीय छिड़काव करें'
          : '3. Spray 1% Urea + Potash Foliar Feed',
      desc:
        language === 'or'
          ? 'ପାଣି ଛାଡ଼ିବା ପରେ ଗଛର ସତେଜତା ଫେରାଇ ଆଣିବା ପାଇଁ ସ୍ପ୍ରେ କରନ୍ତୁ।'
          : language === 'hi'
          ? 'जल निकासी के बाद पौधों में नई जान फूंकने के लिए पोषक घोल का छिड़काव करें।'
          : 'Nutrient foliar feed to speed up vegetative recovery after dewatering.',
      icon: '🌿'
    }
  ];

  return (
    <div id="recovery-view" className="space-y-6 max-w-4xl mx-auto">
      {/* Top Header */}
      <div className="bg-[#fdfbf7] rounded-3xl p-6 border border-[#e8e2d6] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">🌱</span>
            <h2 className="text-xl sm:text-2xl font-black text-[#29221b]">
              {language === 'or'
                ? 'ବାତ୍ୟା ପରବର୍ତ୍ତୀ ସହାୟତା ଓ ବୀମା କ୍ଷତିପୂରଣ'
                : language === 'hi'
                ? 'आपदा पश्चात फसल बचाव एवं बीमा दावा'
                : 'Post-Disaster Recovery & PMFBY Claim'}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#736859] mt-1">
            {farmer.name} • {farmer.village}, {farmer.district} • {language === 'or' ? 'ପଲିସି ନମ୍ବର: ' : language === 'hi' ? 'पॉलिसी संख्या: ' : 'PMFBY Policy: '}#{farmer.state?.substring(0, 2).toUpperCase() || 'OR'}-{formatNumber(2026, language)}-{farmer.district?.substring(0, 3).toUpperCase() || 'BLS'}-{formatNumber(8924, language)}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleSpeakRecovery}
            className="flex items-center gap-1.5 bg-[#204a33] hover:bg-[#183a27] text-white text-xs font-bold px-3.5 py-2 rounded-2xl shadow-xs transition-all cursor-pointer"
          >
            {isSpeaking ? <VolumeX className="w-4 h-4 text-rose-300" /> : <Volume2 className="w-4 h-4 text-amber-300" />}
            <span>
              {isSpeaking
                ? language === 'or' ? 'ବନ୍ଦ' : language === 'hi' ? 'रोकें' : 'Stop'
                : language === 'or' ? '🔊 ପରାମର୍ଶ ଶୁଣନ୍ତୁ' : language === 'hi' ? '🔊 सलाह सुनें' : '🔊 Listen Recovery Advice'}
            </span>
          </button>

          <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-[#eef5ee] text-[#1b3d2b] border border-[#cbe1ce]">
            {formatNumber(72, language)} {language === 'or' ? 'ଘଣ୍ଟା ସକ୍ରିୟ' : language === 'hi' ? 'घंटे सक्रिय' : 'h Active'}
          </span>
        </div>
      </div>

      {/* 1. Recovery Step List */}
      <div className="bg-[#fdfbf7] rounded-3xl p-6 border border-[#e8e2d6] shadow-xs space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-[#29221b] border-b border-[#ebdcca] pb-3">
          {language === 'or'
            ? 'ବାତ୍ୟା ପରେ ତୁରନ୍ତ କ\'ଣ କରିବେ?'
            : language === 'hi'
            ? 'तूफान थमने के बाद तुरंत क्या करें?'
            : 'Immediate Agronomic Recovery Steps'}
        </h3>

        <div className="space-y-3">
          {recoveryChecklist.map((item) => (
            <div key={item.id} className="p-4 rounded-2xl bg-[#f8f4ec] border border-[#e6dfd1] flex items-start gap-3.5">
              <span className="text-2xl shrink-0 mt-0.5">{item.icon}</span>
              <div>
                <h4 className="font-bold text-sm sm:text-base text-[#29221b]">{item.title}</h4>
                <p className="text-xs sm:text-sm text-[#5a4f40] mt-1">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. PMFBY Crop Insurance Fast Claim Filing */}
      <div className="bg-[#fdfbf7] rounded-3xl p-6 border border-[#e8e2d6] shadow-xs">
        <div className="flex items-center justify-between border-b border-[#ebdcca] pb-3 mb-4">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-[#29221b] flex items-center gap-2">
              <span>📝</span>
              <span>
                {language === 'or'
                  ? 'ଫସଲ ବୀମା (PMFBY) କ୍ଷତିପୂରଣ ଦାଖଲ'
                  : language === 'hi'
                  ? 'प्रधानमंत्री फसल बीमा (PMFBY) त्वरित दावा दर्ज करें'
                  : 'PMFBY Crop Insurance Fast Claim'}
              </span>
            </h3>
            <p className="text-xs text-[#736859]">
              {language === 'or'
                ? '୭୨ ଘଣ୍ଟା ମଧ୍ୟରେ ଫଟୋ ଅପଲୋଡ୍ କରି ଦାଖଲ କରନ୍ତୁ'
                : language === 'hi'
                ? '72 घंटे के अंदर फोटो अपलोड करके त्वरित स्वीकृति प्राप्त करें'
                : 'Report within 72 hours for automated fast-track settlement'}
            </p>
          </div>
        </div>

        {claimSubmitted ? (
          <div className="p-6 rounded-2xl bg-[#edf5ee] border border-[#b4dcb4] text-center space-y-2">
            <CheckCircle2 className="w-12 h-12 text-[#204a33] mx-auto" />
            <h4 className="text-lg font-bold text-[#1b3d2b]">
              {language === 'or'
                ? 'ଆପଣଙ୍କ କ୍ଷତିପୂରଣ ଦରଖାସ୍ତ ସଫଳତାର ସହ ଦାଖଲ ହୋଇଛି!'
                : language === 'hi'
                ? 'आपका फसल बीमा दावा सफलतापूर्वक दर्ज हो गया है!'
                : 'Claim Submitted Successfully!'}
            </h4>
            <p className="text-xs sm:text-sm text-[#3e6b4e]">
              {language === 'or' ? 'ଦାବି ସନ୍ଦର୍ଭ କ୍ରମାଙ୍କ: ' : language === 'hi' ? 'दावा संदर्भ संख्या: ' : 'Claim Reference: '}
              <span className="font-mono font-bold">#PMFBY-{farmer.state?.substring(0, 2).toUpperCase() || 'OD'}-{formatNumber(2026, language)}-{formatNumber(9812, language)}</span>
              {' • '}
              {language === 'or' ? 'ଅନୁମାନିତ କ୍ଷତିପୂରଣ ରାଶି: ' : language === 'hi' ? 'अनुमानित मुआवजा राशि: ' : 'Estimated Payout: '}
              <span className="font-bold">{formatUnit(42000, 'rs', language)}</span>
            </p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setClaimSubmitted(true);
            }}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#5a4f40] mb-1">
                  {language === 'or' ? 'ଅନୁମାନିତ କ୍ଷତି ଶତକଡ଼ା (%)' : language === 'hi' ? 'अनुमानित फसल क्षति (%)' : 'Estimated Loss (%)'}
                </label>
                <select
                  value={lossPercent}
                  onChange={(e) => setLossPercent(e.target.value)}
                  className="w-full bg-[#f8f4ec] border border-[#d9cebe] rounded-xl px-3 py-2 text-sm text-[#29221b] font-bold"
                >
                  <option value="30">{formatNumber(30, language)}% ({language === 'or' ? 'ଆଂଶିକ ଜଳମଗ୍ନ' : language === 'hi' ? 'आंशिक जलभराव' : 'Partial Submergence'})</option>
                  <option value="60">{formatNumber(60, language)}% ({language === 'or' ? 'ଅଧିକ ଫସଲ ନଷ୍ଟ' : language === 'hi' ? 'गंभीर जलभराव / फसल क्षति' : 'Severe Lodging / Waterlogging'})</option>
                  <option value="85">{formatNumber(85, language)}% ({language === 'or' ? 'ସମ୍ପୂର୍ଣ୍ଣ ଜଳମଗ୍ନ' : language === 'hi' ? 'पूर्ण जलमग्न' : 'Complete Inundation'})</option>
                  <option value="100">{formatNumber(100, language)}% ({language === 'or' ? 'ସମ୍ପୂର୍ଣ୍ଣ ଫସଲ ନଷ୍ଟ' : language === 'hi' ? 'कुल फसल नष्ट' : 'Total Crop Loss'})</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#5a4f40] mb-1">
                  {language === 'or' ? 'କ୍ଷତିଗ୍ରସ୍ତ ଜମିର ଫଟୋ (Geo-Tagged Photo)' : language === 'hi' ? 'खेत का फोटो (Geo-tagged Photo)' : 'Upload Geo-Tagged Photo'}
                </label>
                <div className="border-2 border-dashed border-[#c8beaf] rounded-xl p-3 bg-[#f8f4ec] flex items-center justify-center gap-2 text-xs text-[#5a4f40] cursor-pointer hover:bg-[#f0eade]">
                  <Camera className="w-4 h-4 text-[#1b3d2b]" />
                  <span>
                    {language === 'or'
                      ? `କ୍ଷେତ୍ର_ଫଟୋ_ଧାନ.jpg (ଭୌଗୋଳିକ: ${formatNumber(farmer.coordinates.lat, language)}°N, ${formatNumber(farmer.coordinates.lng, language)}°E)`
                      : language === 'hi'
                      ? `खेत_क्षति_फोटो_धान.jpg (स्थान: ${formatNumber(farmer.coordinates.lat, language)}°N, ${formatNumber(farmer.coordinates.lng, language)}°E)`
                      : `field_damage_paddy_water.jpg (Geo: ${farmer.coordinates.lat}°N, ${farmer.coordinates.lng}°E)`}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#1b3d2b] hover:bg-[#122b1e] text-white font-bold text-sm py-3 rounded-2xl shadow-xs transition-colors cursor-pointer"
            >
              {language === 'or'
                ? 'ଦରଖାସ୍ତ ଦାଖଲ କରନ୍ତୁ (Submit Claim)'
                : language === 'hi'
                ? 'बीमा दावा जमा करें (Submit PMFBY Claim)'
                : 'Submit Fast-Track Claim'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
