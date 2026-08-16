import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX, RotateCcw, Sparkles, Gauge, Radio } from 'lucide-react';
import { speechService } from '../utils/audioSpeech';
import { AppLanguage } from '../types';

interface AudioPlayerBarProps {
  appLanguage: AppLanguage;
}

export const AudioPlayerBar: React.FC<AudioPlayerBarProps> = ({ appLanguage }) => {
  const [speechState, setSpeechState] = useState({
    isSpeaking: false,
    currentText: '',
    currentTitle: '',
    language: 'or' as AppLanguage,
    speed: 0.82
  });

  useEffect(() => {
    const unsubscribe = speechService.subscribe((state) => {
      setSpeechState(state);
    });
    return () => unsubscribe();
  }, []);

  if (!speechState.isSpeaking && !speechState.currentText) {
    return null;
  }

  const isOdia = speechState.language === 'or';
  const isHindi = speechState.language === 'hi';

  const handleToggleSpeed = (targetSpeed: number) => {
    speechService.setSpeed(targetSpeed);
  };

  return (
    <aside aria-label="Live Audio Broadcast Player" className="fixed bottom-3 left-3 right-3 sm:left-6 sm:right-6 md:left-auto md:right-8 md:max-w-xl z-50 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="bg-[#1c2d20] text-white p-4 rounded-2xl shadow-2xl border-2 border-emerald-500/40 backdrop-blur-md">
        {/* Header with Radio Waveform */}
        <div className="flex items-center justify-between gap-2 border-b border-emerald-800/60 pb-2.5 mb-2.5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center relative">
              <Volume2 className="w-4 h-4" />
              {speechState.isSpeaking && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping" />
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black uppercase tracking-wider text-emerald-400 flex items-center gap-1">
                  <Radio className="w-3 h-3 animate-pulse" />
                  {isOdia ? 'ସ୍ପଷ୍ଟ ଧ୍ୱନି ପ୍ରସାରଣ' : isHindi ? 'स्पष्ट ध्वनि प्रसारण' : 'Clear Audio Broadcast'}
                </span>
                <span className="text-[10px] bg-emerald-900/80 text-emerald-200 px-2 py-0.5 rounded-full font-medium border border-emerald-700/50">
                  {isOdia ? 'ଓଡ଼ିଆ ଭାଷା' : isHindi ? 'हिंदी' : 'English'}
                </span>
              </div>
              <h4 className="text-sm font-bold text-white truncate max-w-[240px] sm:max-w-xs">
                {speechState.currentTitle || (isOdia ? 'କୃଷିରକ୍ଷା ଅଡ଼ିଓ ପରାମର୍ଶ' : isHindi ? 'कृषि रक्षा ऑडियो सलाह' : 'Audio Advisory')}
              </h4>
            </div>
          </div>

          {/* Controls: Replay & Stop */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => speechService.replay()}
              title={isOdia ? 'ପୁଣି ଶୁଣନ୍ତୁ' : isHindi ? 'पुनः सुनें' : 'Replay Audio'}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-emerald-200 transition-colors text-xs font-semibold flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isOdia ? 'ପୁଣି ଶୁଣନ୍ତୁ' : isHindi ? 'दोबारा' : 'Replay'}</span>
            </button>
            <button
              onClick={() => speechService.stop()}
              title={isOdia ? 'ବନ୍ଦ କରନ୍ତୁ' : isHindi ? 'बंद करें' : 'Stop Audio'}
              className="p-2 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-300 transition-colors text-xs font-bold flex items-center gap-1 border border-red-500/30"
            >
              <VolumeX className="w-3.5 h-3.5" />
              <span>{isOdia ? 'ବନ୍ଦ' : isHindi ? 'रोकें' : 'Stop'}</span>
            </button>
          </div>
        </div>

        {/* Live Spoken Subtitle Text (Large bold clear font for farmers) */}
        <div className="bg-black/30 rounded-xl p-3 border border-emerald-800/40 mb-2.5">
          <p className="text-sm sm:text-base font-semibold text-emerald-50 leading-relaxed max-h-24 overflow-y-auto">
            {speechState.currentText}
          </p>
        </div>

        {/* Speed Adjustment: Slow vs Normal for local understanding */}
        <div className="flex items-center justify-between text-xs text-emerald-300/80">
          <div className="flex items-center gap-1.5">
            <Gauge className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-[11px] font-medium">
              {isOdia ? 'ଧ୍ୱନି ଗତି (ସ୍ପଷ୍ଟତା):' : isHindi ? 'आवाज गति:' : 'Voice Speed:'}
            </span>
          </div>
          <div className="flex items-center gap-1.5 bg-black/40 p-0.5 rounded-lg border border-emerald-800/60">
            <button
              onClick={() => handleToggleSpeed(0.75)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-all ${
                speechState.speed <= 0.78
                  ? 'bg-emerald-500 text-black shadow-xs'
                  : 'text-emerald-300 hover:text-white'
              }`}
            >
              🐢 {isOdia ? 'ଧୀର ଓ ସ୍ପଷ୍ଟ (୦.୭୫x)' : isHindi ? 'धीमी व स्पष्ट (०.७५x)' : 'Slow & Clear (0.75x)'}
            </button>
            <button
              onClick={() => handleToggleSpeed(0.85)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-all ${
                speechState.speed > 0.78
                  ? 'bg-emerald-500 text-black shadow-xs'
                  : 'text-emerald-300 hover:text-white'
              }`}
            >
              🐇 {isOdia ? 'ସାଧାରଣ (୦.୮୫x)' : isHindi ? 'सामान्य (०.८५x)' : 'Normal (0.85x)'}
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};
