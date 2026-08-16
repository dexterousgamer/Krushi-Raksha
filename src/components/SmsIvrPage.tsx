import React, { useState, useEffect } from 'react';
import {
  Phone,
  PhoneOff,
  CheckCheck,
  Volume2,
  VolumeX,
  Radio
} from 'lucide-react';
import { FarmerProfile, WeatherData, RiskBreakdown, AppLanguage } from '../types';
import { NavTab } from './Sidebar';
import { speechService } from '../utils/audioSpeech';

interface SmsIvrPageProps {
  farmer: FarmerProfile;
  weather: WeatherData;
  riskBreakdown: RiskBreakdown;
  onNavigate: (tab: NavTab) => void;
  language: AppLanguage;
}

export const SmsIvrPage: React.FC<SmsIvrPageProps> = ({
  farmer,
  weather,
  language
}) => {
  const [activeChannel, setActiveChannel] = useState<'sms' | 'ivr'>('sms');
  const [smsSending, setSmsSending] = useState(false);
  const [smsLanguage, setSmsLanguage] = useState<AppLanguage>(language);

  // IVR State
  const [callState, setCallState] = useState<'idle' | 'calling' | 'connected' | 'ended'>('idle');
  const [callDuration, setCallDuration] = useState(0);
  const [activeIvrKey, setActiveIvrKey] = useState<number | null>(null);
  const [ivrAudioLang, setIvrAudioLang] = useState<AppLanguage>(language);

  useEffect(() => {
    setSmsLanguage(language);
    setIvrAudioLang(language);
  }, [language]);

  useEffect(() => {
    let interval: any = null;
    if (callState === 'connected') {
      interval = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    } else {
      setCallDuration(0);
    }
    return () => clearInterval(interval);
  }, [callState]);

  const handleStartIvr = (selectedLang?: AppLanguage) => {
    const langToUse = selectedLang || ivrAudioLang;
    setCallState('calling');
    setActiveIvrKey(null);
    speechService.playAlertBeep('siren');

    setTimeout(() => {
      setCallState('connected');
      let introText = '';
      let introTitle = '';
      if (langToUse === 'or') {
        introTitle = `କୃଷିରକ୍ଷା IVR ଭଏସ୍ କଲ୍ - ${farmer.name}`;
        introText = `ନମସ୍କାର ଚାଷୀ ଭାଇ ${farmer.name}। ବାଲେଶ୍ୱର ପାଇଁ କୃଷିରକ୍ଷା ବାତ୍ୟା ଜରୁରୀ ସତର୍କତା। ଧାନ ଫସଲ ସୁରକ୍ଷା ପାଇଁ ଏକ ଦବାନ୍ତୁ। ସୁରକ୍ଷିତ ଆଶ୍ରୟ ପାଇଁ ଦୁଇ ଦବାନ୍ତୁ। ଫସଲ ବୀମା କ୍ଷତିପୂରଣ ପାଇଁ ତିନି ଦବାନ୍ତୁ।`;
      } else if (langToUse === 'hi') {
        introTitle = `कृषि रक्षा IVR वॉयस कॉल - ${farmer.name}`;
        introText = `नमस्ते किसान भाई ${farmer.name} जी। बालेश्वर के लिए कृषि रक्षा चक्रवात आपातकालीन चेतावनी। धान फसल सुरक्षा सलाह हेतु एक दबाएं। सुरक्षित आश्रय हेतु दो दबाएं। फसल बीमा व मुआवजे हेतु तीन दबाएं।`;
      } else {
        introTitle = `KrushiRaksha IVR Voice Call - ${farmer.name}`;
        introText = `Hello farmer ${farmer.name}. KrushiRaksha cyclone emergency warning for Balasore. Press 1 for crop harvesting advice. Press 2 for farmer safety advice. Press 3 for post-disaster insurance advice.`;
      }

      speechService.speak({
        language: langToUse,
        text: introText,
        title: introTitle
      });
    }, 1400);
  };

  const handleEndCall = () => {
    speechService.stop();
    setCallState('ended');
    setTimeout(() => {
      setCallState('idle');
    }, 1000);
  };

  const handlePressKeypad = (digit: number) => {
    setActiveIvrKey(digit);
    speechService.playAlertBeep('keypad');

    let responseText = '';
    let responseTitle = '';
    if (digit === 1) {
      if (ivrAudioLang === 'or') {
        responseTitle = 'ବିକଳ୍ପ ୧: ଧାନ ଫସଲ ସୁରକ୍ଷା';
        responseText = 'ବିକଳ୍ପ ଏକ: ପାଚିଲା ଧାନ ତୁରନ୍ତ କାଟି ଘୋଡ଼ାନ୍ତୁ ଏବଂ ଜମିର ଚାରିପାଖେ ନାଳି ଖୋଳି ପାଣି ବାହାର କରନ୍ତୁ।';
      } else if (ivrAudioLang === 'hi') {
        responseTitle = 'विकल्प 1: धान फसल सुरक्षा';
        responseText = 'विकल्प एक: पकी धान की तुरंत कटाई करें और खेत के चारों ओर जल निकासी नाली बनाएं।';
      } else {
        responseTitle = 'Option 1: Paddy Protection';
        responseText = 'Option 1: Harvest mature paddy immediately and open drainage trenches in the field.';
      }
    } else if (digit === 2) {
      if (ivrAudioLang === 'or') {
        responseTitle = 'ବିକଳ୍ପ ୨: ଆଶ୍ରୟ ଓ ସୁରକ୍ଷା';
        responseText = 'ବିକଳ୍ପ ଦୁଇ: ବାତ୍ୟା ସମୟରେ ପକ୍କା ଘରେ ରୁହନ୍ତୁ ଏବଂ ଗାଈଗୋରୁଙ୍କୁ ଉଚ୍ଚ ବାତ୍ୟା ଆଶ୍ରୟସ୍ଥଳକୁ ନିଅନ୍ତୁ।';
      } else if (ivrAudioLang === 'hi') {
        responseTitle = 'विकल्प 2: आश्रय व सुरक्षा';
        responseText = 'विकल्प दो: तूफान के दौरान पक्के घर में रहें और मवेशियों को ऊंचे चक्रवात आश्रय में पहुंचाएं।';
      } else {
        responseTitle = 'Option 2: Safety & Shelter';
        responseText = 'Option 2: Stay indoors safely and move livestock to high ground cyclone shelters.';
      }
    } else if (digit === 3) {
      if (ivrAudioLang === 'or') {
        responseTitle = 'ବିକଳ୍ପ ୩: ବୀମା ଓ କ୍ଷତିପୂରଣ';
        responseText = 'ବିକଳ୍ପ ତିନି: ୩୬ ଘଣ୍ଟା ମଧ୍ୟରେ ବିଲରୁ ପାଣି ବାହାର କରନ୍ତୁ ଏବଂ ୭୨ ଘଣ୍ଟା ମଧ୍ୟରେ ଫସଲ ବୀମା କ୍ଷତିପୂରଣ ପାଇଁ ୧୫୫୧ ରେ ଜଣାନ୍ତୁ।';
      } else if (ivrAudioLang === 'hi') {
        responseTitle = 'विकल्प 3: बीमा व मुआवजा';
        responseText = 'विकल्प तीन: 36 घंटे में खेत से पानी निकालें और 72 घंटे के अंदर फसल बीमा का दावा दर्ज करें।';
      } else {
        responseTitle = 'Option 3: Crop Insurance';
        responseText = 'Option 3: Drain stagnant flood water in 36 hours and report crop loss for PMFBY within 72 hours.';
      }
    }

    setTimeout(() => {
      speechService.speak({
        language: ivrAudioLang,
        text: responseText,
        title: responseTitle
      });
    }, 200);
  };

  const handleResendSms = () => {
    setSmsSending(true);
    speechService.playAlertBeep('chime');
    setTimeout(() => {
      setSmsSending(false);
    }, 600);
  };

  const getSmsText = () => {
    if (smsLanguage === 'or') {
      return `[ସରକାରୀ କୃଷି ସତର୍କତା]\nପ୍ରିୟ ${farmer.name},\nବାଲେଶ୍ୱର ପାଇଁ ବାତ୍ୟା ରେଡ୍ ଆଲର୍ଟ! ଆପଣଙ୍କ ପାଚିଲା ଧାନ ତୁରନ୍ତ କାଟନ୍ତୁ ଓ ପାଣି ନିଷ୍କାସନ ନାଳି ଖୋଳନ୍ତୁ। କ୍ଷତିପୂରଣ ସହାୟତା ପାଇଁ ୧୫୫୧ ରେ କଲ୍ କରନ୍ତୁ।\n- କୃଷି ବିଭାଗ, ଓଡ଼ିଶା ସରକାର`;
    }
    if (smsLanguage === 'hi') {
      return `[सरकारी कृषि चेतावनी]\nप्रिय ${farmer.name},\nबालेश्वर हेतु चक्रवात रेड अलर्ट! अपने पके हुए धान की तुरंत कटाई करें और खेत से जल निकासी नाली बनाएं। आपातकालीन सलाह हेतु 1551 पर कॉल करें।\n- कृषि निदेशालय, ओडिशा`;
    }
    return `[Govt Agro Alert]\nDear ${farmer.name},\nCyclone Red Alert for Balasore! Harvest ripe paddy immediately & dig drainage trenches. Call toll-free 1551 for assistance.\n- Dept of Agriculture, Govt of Odisha`;
  };

  return (
    <div id="sms-ivr-view" className="space-y-6 max-w-3xl mx-auto">
      {/* Top Header Card */}
      <div className="bg-[#fdfbf7] rounded-3xl p-6 border border-[#e8e2d6] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">📞</span>
            <h2 className="text-xl sm:text-2xl font-black text-[#29221b]">
              {language === 'or'
                ? 'ମୋବାଇଲ୍ ବାର୍ତ୍ତା ଓ ଭଏସ୍ କଲ୍'
                : language === 'hi'
                ? 'मोबाइल संदेश एवं स्वचालित वॉइस कॉल'
                : 'Mobile SMS & Automated Voice Call'}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#736859] mt-1">
            {farmer.name} ({farmer.phone}) • {farmer.village}, {farmer.district}
          </p>
        </div>

        {/* Channel Selector */}
        <div className="flex bg-[#f0eade] p-1.5 rounded-2xl border border-[#e4dccd]">
          <button
            onClick={() => setActiveChannel('sms')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeChannel === 'sms'
                ? 'bg-[#1b3d2b] text-white shadow-xs'
                : 'text-[#5a4f40] hover:text-[#29221b]'
            }`}
          >
            💬 SMS Message
          </button>
          <button
            onClick={() => setActiveChannel('ivr')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeChannel === 'ivr'
                ? 'bg-[#1b3d2b] text-white shadow-xs'
                : 'text-[#5a4f40] hover:text-[#29221b]'
            }`}
          >
            📞 Voice Call (IVR)
          </button>
        </div>
      </div>

      {/* 1. SMS Channel View */}
      {activeChannel === 'sms' && (
        <div className="bg-[#fdfbf7] rounded-3xl p-6 sm:p-8 border border-[#e8e2d6] shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#ebdcca] pb-4">
            <div>
              <h3 className="font-bold text-[#29221b] text-base sm:text-lg flex items-center gap-2">
                <span>📱</span>
                <span>
                  {language === 'or'
                    ? 'ଚାଷୀଙ୍କ ମୋବାଇଲ୍ ରେ SMS ବାର୍ତ୍ତା'
                    : language === 'hi'
                    ? 'किसान के मोबाइल पर SMS संदेश'
                    : 'Dispatched SMS Alert'}
                </span>
              </h3>
              <p className="text-xs text-[#736859]">
                {language === 'or'
                  ? '୨ଜି ମୋବାଇଲ୍ ଫୋନ୍ ରେ ମଧ୍ୟ ବିନା ଇଣ୍ଟରନେଟ୍ ରେ ପହଞ୍ଚିଥାଏ'
                  : language === 'hi'
                  ? 'सामान्य 2G फीचर फोन पर बिना इंटरनेट तत्काल प्राप्त होता है'
                  : 'Works on all 2G basic feature phones without internet'}
              </p>
            </div>

            {/* Language toggle for SMS */}
            <div className="flex items-center bg-[#f0eade] p-1 rounded-xl border border-[#e4dccd]">
              <button
                onClick={() => setSmsLanguage('en')}
                className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                  smsLanguage === 'en' ? 'bg-[#1b3d2b] text-white' : 'text-[#5a4f40]'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setSmsLanguage('or')}
                className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                  smsLanguage === 'or' ? 'bg-[#1b3d2b] text-white' : 'text-[#5a4f40]'
                }`}
              >
                ଓଡ଼ିଆ
              </button>
              <button
                onClick={() => setSmsLanguage('hi')}
                className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                  smsLanguage === 'hi' ? 'bg-[#1b3d2b] text-white' : 'text-[#5a4f40]'
                }`}
              >
                हिंदी
              </button>
            </div>
          </div>

          {/* Realistic Phone Bubble */}
          <div className="max-w-md mx-auto bg-[#1b3d2b] rounded-3xl p-4 sm:p-5 text-[#fbf9f5] shadow-lg">
            <div className="flex items-center justify-between text-xs text-[#b8d9c5] border-b border-[#2d553f] pb-2 mb-3">
              <span className="font-bold">OD-KRUSHI</span>
              <span className="font-mono">Just Now</span>
            </div>

            <p className="text-sm font-medium leading-relaxed whitespace-pre-line text-white">
              {getSmsText()}
            </p>

            <div className="mt-3 flex items-center justify-end gap-1 text-[11px] text-[#c4decb]">
              <CheckCheck className="w-3.5 h-3.5 text-amber-300" />
              <span>Delivered</span>
            </div>
          </div>

          {/* Resend Button */}
          <div className="flex items-center justify-center">
            <button
              onClick={handleResendSms}
              disabled={smsSending}
              className="bg-[#1b3d2b] hover:bg-[#122b1e] text-white text-xs sm:text-sm font-bold px-6 py-3 rounded-2xl transition-all cursor-pointer disabled:opacity-75 shadow-xs"
            >
              {smsSending
                ? language === 'or'
                  ? 'ପଠାଯାଉଛି...'
                  : language === 'hi'
                  ? 'भेजा जा रहा है...'
                  : 'Sending SMS...'
                : language === 'or'
                ? 'ପୁଣି ପଠାନ୍ତୁ (Resend SMS)'
                : language === 'hi'
                ? 'पुनः SMS भेजें (Resend)'
                : 'Resend SMS Alert'}
            </button>
          </div>
        </div>
      )}

      {/* 2. Interactive Voice IVR Call View */}
      {activeChannel === 'ivr' && (
        <div className="bg-[#fdfbf7] rounded-3xl p-6 sm:p-8 border border-[#e8e2d6] shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#ebdcca] pb-4">
            <div>
              <h3 className="font-bold text-[#29221b] text-base sm:text-lg flex items-center gap-2">
                <span>🎙️</span>
                <span>
                  {language === 'or'
                    ? 'ସ୍ୱୟଂଚାଳିତ ଭଏସ୍ କଲ୍ (Interactive IVR)'
                    : language === 'hi'
                    ? 'स्वचालित वॉइस कॉल (Interactive IVR)'
                    : 'Interactive Voice Call Simulator'}
                </span>
              </h3>
              <p className="text-xs text-[#736859]">
                {language === 'or'
                  ? 'କଲ୍ ଚାଲୁ କରି କିପ୍ୟାଡ୍ ର ୧, ୨, ବା ୩ ଦବାନ୍ତୁ'
                  : language === 'hi'
                  ? 'कॉल शुरू करें और कीपैड से 1, 2, या 3 दबाकर सलाह सुनें'
                  : 'Start call and press keypad digits 1, 2, or 3 for voice advice'}
              </p>
            </div>

            {/* IVR Voice Language Selector */}
            <div className="flex items-center gap-1 bg-[#f0eade] p-1 rounded-xl border border-[#e4dccd]">
              <span className="text-[10px] font-bold text-[#736859] px-2">Voice:</span>
              <button
                onClick={() => setIvrAudioLang('or')}
                className={`px-2 py-0.5 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                  ivrAudioLang === 'or' ? 'bg-[#1b3d2b] text-white' : 'text-[#5a4f40]'
                }`}
              >
                ଓଡ଼ିଆ
              </button>
              <button
                onClick={() => setIvrAudioLang('hi')}
                className={`px-2 py-0.5 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                  ivrAudioLang === 'hi' ? 'bg-[#1b3d2b] text-white' : 'text-[#5a4f40]'
                }`}
              >
                हिंदी
              </button>
              <button
                onClick={() => setIvrAudioLang('en')}
                className={`px-2 py-0.5 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                  ivrAudioLang === 'en' ? 'bg-[#1b3d2b] text-white' : 'text-[#5a4f40]'
                }`}
              >
                EN
              </button>
            </div>
          </div>

          {/* Interactive Phone Screen */}
          <div className="max-w-sm mx-auto bg-[#193223] text-white rounded-3xl p-6 shadow-xl border border-[#2a553c] text-center space-y-5">
            {/* Call State Display */}
            <div className="space-y-1">
              <span className="text-xs uppercase tracking-widest text-[#a8d3b8] font-bold block">
                {callState === 'idle'
                  ? 'INCOMING AGRO CALL'
                  : callState === 'calling'
                  ? 'CONNECTING...'
                  : callState === 'connected'
                  ? `LIVE CALL (${callDuration}s)`
                  : 'CALL ENDED'}
              </span>
              <h4 className="text-lg sm:text-xl font-black text-white">
                KrushiRaksha IVR
              </h4>
              <p className="text-xs text-[#c4decb]">
                1551 • Odisha Agro Disaster Helpline
              </p>
            </div>

            {/* Action buttons (Call / Hang up) */}
            <div className="flex justify-center gap-4">
              {callState === 'idle' && (
                <button
                  id="start-ivr-call-btn"
                  onClick={() => handleStartIvr()}
                  className="flex items-center gap-2 bg-[#2e7d32] hover:bg-[#1b5e20] text-white px-6 py-3 rounded-2xl font-bold text-sm shadow-md transition-transform hover:scale-105 cursor-pointer"
                >
                  <Phone className="w-5 h-5" />
                  <span>
                    {ivrAudioLang === 'or'
                      ? 'କଲ୍ ଆରମ୍ଭ କରନ୍ତୁ'
                      : ivrAudioLang === 'hi'
                      ? 'कॉल शुरू करें'
                      : 'Start Voice Call'}
                  </span>
                </button>
              )}

              {callState === 'connected' && (
                <button
                  id="end-ivr-call-btn"
                  onClick={handleEndCall}
                  className="flex items-center gap-2 bg-[#b91c1c] hover:bg-[#991b1b] text-white px-6 py-3 rounded-2xl font-bold text-sm shadow-md transition-transform hover:scale-105 cursor-pointer"
                >
                  <PhoneOff className="w-5 h-5" />
                  <span>End Call</span>
                </button>
              )}
            </div>

            {/* Keypad Digits */}
            {callState === 'connected' && (
              <div className="space-y-3 pt-2 border-t border-[#2d553f]">
                <p className="text-xs text-[#a8d3b8] font-bold">
                  {ivrAudioLang === 'or'
                    ? 'କିପ୍ୟାଡ୍ ଦବାନ୍ତୁ (ଶୁଣିବା ପାଇଁ):'
                    : ivrAudioLang === 'hi'
                    ? 'कीपैड दबाकर ऑडियो सलाह सुनें:'
                    : 'Press Keypad for Audio Advice:'}
                </p>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    {
                      num: 1,
                      label: ivrAudioLang === 'or' ? 'ଧାନ ଅମଳ' : ivrAudioLang === 'hi' ? 'धान कटाई' : 'Harvest'
                    },
                    {
                      num: 2,
                      label: ivrAudioLang === 'or' ? 'ନିରାପତ୍ତା' : ivrAudioLang === 'hi' ? 'सुरक्षित आश्रय' : 'Safety'
                    },
                    {
                      num: 3,
                      label: ivrAudioLang === 'or' ? 'ଫସଲ ବୀମା' : ivrAudioLang === 'hi' ? 'फसल बीमा' : 'Insurance'
                    }
                  ].map((btn) => (
                    <button
                      key={btn.num}
                      onClick={() => handlePressKeypad(btn.num)}
                      className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                        activeIvrKey === btn.num
                          ? 'bg-amber-400 text-[#1b3d2b] border-amber-300 font-black ring-2 ring-white scale-105'
                          : 'bg-[#224531] hover:bg-[#2b563e] text-white border-[#34664a]'
                      }`}
                    >
                      <span className="text-xl font-black block">{btn.num}</span>
                      <span className="text-[10px] block opacity-90">{btn.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
