import React, { useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Volume2,
  VolumeX,
  RefreshCw,
  Clock,
  Droplets,
  Shield,
  Sprout,
  ArrowRight,
  Info,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { FarmerProfile, WeatherData, RiskBreakdown, AppLanguage } from '../types';
import { speechService } from '../utils/audioSpeech';

interface AiAdvisoryPageProps {
  farmer: FarmerProfile;
  weather: WeatherData;
  riskBreakdown: RiskBreakdown;
  onOpenFarmerModal: () => void;
  language: AppLanguage;
}

export const AiAdvisoryPage: React.FC<AiAdvisoryPageProps> = ({
  farmer,
  weather,
  riskBreakdown,
  onOpenFarmerModal,
  language
}) => {
  const [activeStage, setActiveStage] = useState<'before' | 'during' | 'after'>('before');
  const [completedItems, setCompletedItems] = useState<number[]>([]);
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [aiCustomAdvice, setAiCustomAdvice] = useState<any>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const toggleComplete = (id: number) => {
    setCompletedItems((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleGenerateAiAdvisory = async () => {
    setIsGeneratingAi(true);
    try {
      const res = await fetch('/api/advisory/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          farmer,
          weather,
          language
        })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.advisory) {
          setAiCustomAdvice(data.advisory);
        }
      }
    } catch (err) {
      console.warn('Failed to fetch AI advisory:', err);
    } finally {
      setIsGeneratingAi(false);
    }
  };

  // Structured action checklist adapted to user's inputs (crop, stage, land type)
  const getActionChecklist = () => {
    const isPaddy = farmer.crop === 'Paddy';
    const isMature = farmer.cropStage === 'Mature';
    const isVegetables = farmer.crop === 'Vegetables';

    if (activeStage === 'before') {
      return [
        {
          id: 1,
          title: isMature
            ? (language === 'or'
                ? '୮୦-୮୫% ପାଚିଥିବା ଫସଲ ତୁରନ୍ତ କାଟନ୍ତୁ (Emergency Harvest)'
                : language === 'hi'
                ? '80-85% पकी धान फसल की तुरंत कटाई करें'
                : 'Emergency Harvesting of Mature Crop')
            : (language === 'or'
                ? 'କ୍ଷେତ୍ର ନାଳି ସଫା କରି ପାଣି ନିଷ୍କାସନ ବ୍ୟବସ୍ଥା କରନ୍ତୁ'
                : language === 'hi'
                ? 'खेत की मेड़ व जल निकासी नाली साफ करें'
                : 'Open & Clear Field Drainage Trenches'),
          desc: isMature
            ? (language === 'or'
                ? 'ବାତ୍ୟା ଆସିବା ପୂର୍ବରୁ ପାଚିଲା ଧାନ କାଟି ସୁରକ୍ଷିତ ସ୍ଥାନରେ ପଲିଥିନ୍ ଘୋଡ଼ାଇ ରଖନ୍ତୁ।'
                : language === 'hi'
                ? 'आंधी-तूफान से फसल जमीन पर बिछने (Lodging) से पहले कटाई कर तिरपाल से ढकें।'
                : `Harvest ready ${farmer.crop} immediately to avoid 100% lodging and submergence loss. Store on elevated plinth under tarpaulin.`)
            : (language === 'or'
                ? '୨୫-୩୦ ସେଣ୍ଟିମିଟର ଗଭୀର ନାଳି ଖୋଳନ୍ତୁ ଯାହାଦ୍ୱାରା ଅଧିକ ବର୍ଷା ପାଣି ଜମିରେ ଅଟକିବ ନାହିଁ।'
                : language === 'hi'
                ? '25-30 सेमी गहरी नाली बनाएं ताकि तेज बारिश का पानी तुरंत बाहर निकल सके।'
                : 'Dig 25-30cm peripheral trenches so intense rainfall flows immediately into main village canals.'),
          tag: 'Urgent (0-12h)',
          priority: 'Critical'
        },
        {
          id: 2,
          title: language === 'or'
            ? 'ସମସ୍ତ ରାସାୟନିକ ସାର ଓ କୀଟନାଶକ ପ୍ରୟୋଗ ବନ୍ଦ ରଖନ୍ତୁ'
            : language === 'hi'
            ? 'उर्वरक एवं कीटनाशक का छिड़काव तुरंत स्थगित करें'
            : 'Postpone Fertilizer & Pesticide Applications',
          desc: language === 'or'
            ? 'ପ୍ରବଳ ବର୍ଷାରେ ସାର ଧୋଇ ହୋଇ ନଷ୍ଟ ହୋଇଯିବ। ପାଣିପାଗ ସ୍ୱାଭାବିକ ହେବା ପର୍ଯ୍ୟନ୍ତ ଅପେକ୍ଷା କରନ୍ତୁ।'
            : language === 'hi'
            ? 'भारी बारिश में यूरिया या स्प्रे धुल जाएगा। मौसम साफ होने तक कोई रसायन न डालें।'
            : 'Heavy rain will wash away costly chemical inputs and cause run-off toxicity. Delay until sunny weather returns.',
          tag: 'Cost Saver',
          priority: 'High'
        },
        {
          id: 3,
          title: language === 'or'
            ? 'ଗାଈଗୋରୁ ଓ କୃଷି ଯନ୍ତ୍ରପାତି ଉଚ୍ଚ ଆଶ୍ରୟସ୍ଥଳକୁ ସ୍ଥାନାନ୍ତର କରନ୍ତୁ'
            : language === 'hi'
            ? 'पशुओं व कृषि उपकरणों को ऊंचे सुरक्षित स्थान पर पहुंचाएं'
            : 'Secure Livestock, Tractors & Seed Stores on High Ground',
          desc: language === 'or'
            ? 'ଖାଲୁଆ ଗୁହାଳରୁ ଗୋରୁଙ୍କୁ ବାତ୍ୟା ଆଶ୍ରୟସ୍ଥଳକୁ ନିଅନ୍ତୁ ଏବଂ ଶୁଖିଲା ନଡ଼ା ସାଇତି ରଖନ୍ତୁ।'
            : language === 'hi'
            ? 'निचले क्षेत्रों से मवेशियों को ऊंचे पक्के आश्रय में ले जाएं और सूखा चारा सुरक्षित करें।'
            : 'Move cattle, power tillers, and stored grain bags to verified flood-safe cyclone shelters.',
          tag: 'Safety & Asset',
          priority: 'Critical'
        }
      ];
    }

    if (activeStage === 'during') {
      return [
        {
          id: 4,
          title: language === 'or'
            ? 'ବିଜୁଳି ଓ ଝଡ଼ ସମୟରେ ବିଲକୁ ଯାଆନ୍ତୁ ନାହିଁ'
            : language === 'hi'
            ? 'आकाशीय बिजली व तेज हवा के दौरान खेत में कतई न जाएं'
            : 'Stay Indoors — Avoid Waterlogged Open Fields During Lightning',
          desc: language === 'or'
            ? 'ଜୀବନ ସୁରକ୍ଷା ପ୍ରଥମ। ପକ୍କା ଘରେ ବା ବାତ୍ୟା ଆଶ୍ରୟସ୍ଥଳରେ ରୁହନ୍ତୁ।'
            : language === 'hi'
            ? 'बिजली गिरने का खतरा रहता है। पक्के मकान या चक्रवात आश्रय में सुरक्षित रहें।'
            : 'Severe lightning danger across open coastal lowlands. Never seek shelter under isolated trees.',
          tag: 'Life Safety',
          priority: 'Critical'
        },
        {
          id: 5,
          title: language === 'or'
            ? 'ରେଡିଓ ବା ମୋବାଇଲ୍ ରେ ସରକାରୀ ବାର୍ତ୍ତା ଉପରେ ନଜର ରଖନ୍ତୁ'
            : language === 'hi'
            ? 'रेडियो/मोबाइल पर मौसम व प्रशासनिक घोषणाएं सुनते रहें'
            : 'Monitor Emergency Weather Bulletins on Radio/Mobile',
          desc: language === 'or'
            ? 'ଜରୁରୀ ସୂଚନା ପାଇଁ କିସାନ କଲ୍ ସେଣ୍ଟର ୧୫୫୧ ରେ ଯୋଗାଯୋଗ କରନ୍ତୁ।'
            : language === 'hi'
            ? 'आपात स्थिति में किसान हेल्पलाइन 1551 पर कॉल करें।'
            : 'Keep battery-powered radio tuned to All India Radio or check KrushiRaksha SMS.',
          tag: 'Information',
          priority: 'High'
        }
      ];
    }

    return [
      {
        id: 6,
        title: language === 'or'
          ? '୩୬ ଘଣ୍ଟା ମଧ୍ୟରେ ବିଲରୁ ଜମା ପାଣି ସମ୍ପୂର୍ଣ୍ଣ ବାହାର କରନ୍ତୁ'
          : language === 'hi'
          ? '36 घंटे के भीतर खेत से भरा पानी निकालें'
          : 'Drain Standing Floodwater Within 36 Hours',
        desc: language === 'or'
          ? 'ଚେରରେ ଅମ୍ଳଜାନ ଅଭାବରୁ ଗଛ ପଚିବା ରୋକିବା ପାଇଁ ହିଡ଼ କାଟି ପାଣି ବାହାର କରନ୍ତୁ।'
          : language === 'hi'
          ? 'डूबी फसल की जड़ें सड़ने से बचाने के लिए मेड़ काटकर त्वरित निकास करें।'
          : 'Submerged paddy roots die of anoxia after 48h. Open dykes to rapidly recede water depth below 5cm.',
        tag: 'Dewatering',
        priority: 'Critical'
      },
      {
        id: 7,
        title: isPaddy
          ? (language === 'or'
              ? '୫% ଲୁଣ ପାଣି ସ୍ପ୍ରେ କରନ୍ତୁ (ଓଦା ଧାନ ଗଜା ବନ୍ଦ କରିବାକୁ)'
              : language === 'hi'
              ? '5% नमक के घोल का छिड़काव करें (अंकुरण रोकने हेतु)'
              : 'Spray 5% Salt (NaCl) Solution to Inhibit Field Sprouting')
          : (language === 'or'
              ? 'ଫିମ୍ପି ନଷ୍ଟ ପାଇଁ ତୁରନ୍ତ ଫଙ୍ଗିସାଇଡ୍ ସ୍ପ୍ରେ କରନ୍ତୁ'
              : language === 'hi'
              ? 'फफूंदनाशक का छिड़काव करें'
              : 'Apply Systemic Fungicide to Halt Soil-Borne Blight'),
        desc: isPaddy
          ? (language === 'or'
              ? '୧୦୦ ଲିଟର ପାଣିରେ ୫ କେଜି ଲୁଣ ମିଶାଇ ସ୍ପ୍ରେ କଲେ ପାଚିଲା ଓଦା ଧାନ ବିଲରେ ଗଜା ହୁଏନାହିଁ।'
              : language === 'hi'
              ? '100 लीटर पानी में 5 किलो साधारण नमक मिलाकर छिड़कने से भीगे दानों में अंकुरण रुकता है।'
              : 'Foliar spray of 5% NaCl on lodged wet panicles stops premature seed viviparous sprouting.')
          : (language === 'or'
              ? 'ଜଳବନ୍ଦୀ ପରେ ଗଛ ମୂଳ ପଚା ରୋକିବାକୁ ସ୍ପ୍ରେ କରନ୍ତୁ।'
              : language === 'hi'
              ? 'जलभराव के बाद जड़ गलन रोकने हेतु संस्तुत कवकनाशी छिड़कें।'
              : 'Carbendazim + Mancozeb (2g/L) spray after dewatering to rescue submerged horticultural plants.'),
        tag: 'Agronomic Rescue',
        priority: 'Critical'
      },
      {
        id: 8,
        title: language === 'or'
          ? '୭୨ ଘଣ୍ଟା ଭିତରେ ଫସଲ ବୀମା (PMFBY) କ୍ଷତିପୂରଣ ଆବେଦନ କରନ୍ତୁ'
          : language === 'hi'
          ? '72 घंटे के अंदर फसल बीमा (PMFBY) दावा दर्ज करें'
          : 'File PMFBY Crop Loss Insurance Claim Within 72 Hours',
        desc: language === 'or'
          ? 'କ୍ଷତିଗ୍ରସ୍ତ ଜମିର ଫଟୋ ଉଠାଇ ୧୫୫୧ ରେ ବା କୃଷି ଅଧିକାରୀଙ୍କ ନିକଟରେ ଦାଖଲ କରନ୍ତୁ।'
          : language === 'hi'
          ? 'खेत का फोटो लेकर 72 घंटे में बीमा पोर्टल या 1551 पर शिकायत दर्ज कराएं।'
          : 'Mandatory 72-hour window under PMFBY guidelines for fast-track local loss assessment and payout.',
        tag: 'Compensation',
        priority: 'Critical'
      }
    ];
  };

  const checklist = getActionChecklist();

  const handleSpeakActiveStage = () => {
    if (isSpeaking) {
      speechService.stop();
      setIsSpeaking(false);
      return;
    }

    const stageTitle = activeStage === 'before'
      ? (language === 'or' ? 'ବାତ୍ୟା ପୂର୍ବ କାର୍ଯ୍ୟାନୁଷ୍ଠାନ' : language === 'hi' ? 'आपदा पूर्व कार्रवाई' : 'Pre-Disaster Actions')
      : activeStage === 'during'
      ? (language === 'or' ? 'ବାତ୍ୟା ସମୟରେ ସୁରକ୍ଷା' : language === 'hi' ? 'आपदा के दौरान सुरक्षा' : 'During Disaster Safety')
      : (language === 'or' ? 'ବାତ୍ୟା ପରବର୍ତ୍ତୀ ଫସଲ ଉଦ୍ଧାର' : language === 'hi' ? 'आपदा पश्चात फसल बचाव' : 'Post-Disaster Recovery');

    const instructions = checklist.map(c => `${c.title}. ${c.desc}`).join(' ');

    speechService.speak({
      language,
      text: instructions,
      title: `${stageTitle} - ${farmer.name}`,
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false)
    });
  };

  return (
    <div id="ai-advisory-view" className="space-y-6 max-w-5xl mx-auto">
      
      {/* Header Banner */}
      <div className="bg-[#fdfbf7] rounded-3xl p-6 border border-[#e8e2d6] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">💡</span>
            <h2 className="text-xl sm:text-2xl font-black text-[#29221b]">
              {language === 'or'
                ? 'କ\'ଣ କରିବେ? (Action Guide)'
                : language === 'hi'
                ? 'कार्रवाई गाइड (Action Guide)'
                : 'Personalized Agro Action Guide'}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#736859] mt-1">
            Tailored specifically for <strong>{farmer.name}</strong> • {farmer.crop} ({farmer.cropStage}) • {farmer.acres} Acres ({farmer.farmType}) • {farmer.district}, {farmer.state || 'India'}
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Audio read button */}
          <button
            onClick={handleSpeakActiveStage}
            className="flex items-center gap-1.5 bg-[#204a33] hover:bg-[#183a27] text-white text-xs sm:text-sm font-bold px-3.5 py-2.5 rounded-2xl shadow-xs transition-all cursor-pointer"
          >
            {isSpeaking ? (
              <VolumeX className="w-4 h-4 text-rose-300" />
            ) : (
              <Volume2 className="w-4 h-4 text-amber-300" />
            )}
            <span>
              {isSpeaking
                ? language === 'or' ? 'ବନ୍ଦ' : language === 'hi' ? 'रोकें' : 'Stop'
                : language === 'or' ? '🔊 ପରାମର୍ଶ ଶୁଣନ୍ତୁ' : language === 'hi' ? '🔊 सलाह सुनें' : '🔊 Listen Action Steps'}
            </span>
          </button>

          {/* AI Regenerate button */}
          <button
            onClick={handleGenerateAiAdvisory}
            disabled={isGeneratingAi}
            className="flex items-center gap-1.5 bg-[#1b3d2b] hover:bg-[#122b1e] text-amber-300 hover:text-white text-xs sm:text-sm font-bold px-3.5 py-2.5 rounded-2xl border border-amber-400/30 transition-all cursor-pointer disabled:opacity-50"
          >
            <Sparkles className={`w-4 h-4 text-amber-300 ${isGeneratingAi ? 'animate-spin' : ''}`} />
            <span>
              {isGeneratingAi
                ? 'Synthesizing AI Advice...'
                : language === 'or'
                ? '✨ AI ପରାମର୍ଶ ରିଫ୍ରେଶ୍'
                : language === 'hi'
                ? '✨ AI सलाह अपडेट करें'
                : '✨ Gemini AI Agro Advice'}
            </span>
          </button>
        </div>
      </div>

      {/* 3-Stage Timeline Switcher Tabs */}
      <div className="flex bg-[#f0eade] p-1.5 rounded-2xl border border-[#e4dccd] max-w-lg mx-auto">
        <button
          onClick={() => setActiveStage('before')}
          className={`flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer text-center ${
            activeStage === 'before'
              ? 'bg-[#1b3d2b] text-white shadow-xs'
              : 'text-[#5a4f40] hover:text-[#29221b]'
          }`}
        >
          ⏱️ {language === 'or' ? 'ବାତ୍ୟା ପୂର୍ବରୁ (0-24h)' : language === 'hi' ? 'आपदा पूर्व (0-24h)' : 'Before Storm (0-24h)'}
        </button>

        <button
          onClick={() => setActiveStage('during')}
          className={`flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer text-center ${
            activeStage === 'during'
              ? 'bg-[#1b3d2b] text-white shadow-xs'
              : 'text-[#5a4f40] hover:text-[#29221b]'
          }`}
        >
          ⛈️ {language === 'or' ? 'ବାତ୍ୟା ସମୟରେ' : language === 'hi' ? 'आपदा के दौरान' : 'During Storm'}
        </button>

        <button
          onClick={() => setActiveStage('after')}
          className={`flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer text-center ${
            activeStage === 'after'
              ? 'bg-[#1b3d2b] text-white shadow-xs'
              : 'text-[#5a4f40] hover:text-[#29221b]'
          }`}
        >
          🌱 {language === 'or' ? 'ବାତ୍ୟା ପରେ (36-72h)' : language === 'hi' ? 'आपदा पश्चात (36-72h)' : 'After Storm (36-72h)'}
        </button>
      </div>

      {/* Action Checklist Items */}
      <div className="space-y-3.5">
        {checklist.map((item) => {
          const isDone = completedItems.includes(item.id);

          return (
            <div
              key={item.id}
              onClick={() => toggleComplete(item.id)}
              className={`p-5 rounded-3xl border transition-all cursor-pointer shadow-xs flex items-start gap-4 ${
                isDone
                  ? 'bg-[#f0f6ee] border-[#b4dcb4] opacity-80'
                  : 'bg-[#fdfbf7] hover:bg-[#f8f4ec] border-[#e8e2d6]'
              }`}
            >
              {/* Checkbox Icon */}
              <button
                type="button"
                className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                  isDone ? 'bg-[#204a33] text-white' : 'border-2 border-[#8c7e6c] text-transparent hover:border-[#1b3d2b]'
                }`}
              >
                <CheckCircle2 className="w-5 h-5" />
              </button>

              <div className="space-y-1 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      item.priority === 'Critical'
                        ? 'bg-rose-100 text-rose-800 border border-rose-200'
                        : 'bg-amber-100 text-amber-900 border border-amber-200'
                    }`}
                  >
                    {item.tag}
                  </span>
                  {isDone && (
                    <span className="text-[10px] font-bold text-[#204a33]">
                      ✓ Completed
                    </span>
                  )}
                </div>

                <h4
                  className={`text-base sm:text-lg font-bold ${
                    isDone ? 'line-through text-[#736859]' : 'text-[#29221b]'
                  }`}
                >
                  {item.title}
                </h4>

                <p className="text-xs sm:text-sm text-[#5a4f40] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* AI Dynamic Summary Card (if generated) */}
      {aiCustomAdvice && (
        <div className="bg-[#1b3d2b] text-white rounded-3xl p-6 sm:p-7 border border-[#2d553f] shadow-lg space-y-3">
          <div className="flex items-center gap-2 text-amber-300">
            <Sparkles className="w-5 h-5" />
            <span className="text-xs font-bold uppercase tracking-wider">
              Gemini AI Custom Agro Synthesis
            </span>
          </div>

          <h3 className="text-lg font-bold">
            {aiCustomAdvice.summary || 'Tailored Field Mitigation Protocol'}
          </h3>

          {aiCustomAdvice.beforeStormActions && (
            <div className="space-y-2 pt-2 border-t border-[#2d553f]">
              <span className="text-xs font-bold text-[#b8d9c5] block">
                Immediate Field Measures:
              </span>
              <ul className="space-y-1.5 text-xs sm:text-sm text-[#fbf9f5]">
                {aiCustomAdvice.beforeStormActions.map((act: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-300 font-bold">•</span>
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Quick Link to Edit Farm Data */}
      <div className="bg-[#f4eee2] p-4 rounded-3xl border border-[#e5dcce] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Sprout className="w-5 h-5 text-[#1b3d2b]" />
          <span className="text-xs font-semibold text-[#42392d]">
            Need advice for a different crop or field condition?
          </span>
        </div>

        <button
          onClick={onOpenFarmerModal}
          className="bg-[#1b3d2b] hover:bg-[#122b1e] text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors cursor-pointer self-start sm:self-auto"
        >
          Change Farm Inputs
        </button>
      </div>
    </div>
  );
};
