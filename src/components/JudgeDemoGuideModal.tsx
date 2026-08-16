import React, { useState } from 'react';
import {
  HelpCircle,
  ArrowRight,
  Shield,
  Home,
  CloudLightning,
  Sparkles,
  MessageSquare,
  Radio,
  MapPin,
  Sprout,
  FileText,
  Download,
  BookOpen,
  Code,
  Globe2,
  Cpu,
  Layers,
  CheckCircle2
} from 'lucide-react';
import { NavTab } from './Sidebar';
import { WeatherScenarioKey, AppLanguage } from '../types';
import { downloadWordDocument } from '../utils/documentGenerator';
import { formatNumber } from '../utils/localization';

interface JudgeDemoGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateTab: (tab: NavTab) => void;
  onSelectScenario: (scenario: WeatherScenarioKey) => void;
  language?: AppLanguage;
}

type GuideTab = 'demo' | 'kid_guide' | 'data_sources' | 'source_code';

export const JudgeDemoGuideModal: React.FC<JudgeDemoGuideModalProps> = ({
  isOpen,
  onClose,
  onNavigateTab,
  onSelectScenario,
  language = 'en'
}) => {
  const [activeGuideTab, setActiveGuideTab] = useState<GuideTab>('demo');
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  if (!isOpen) return null;

  const handleDownloadDoc = () => {
    downloadWordDocument('KrushiRaksha_Codebase_Explained_For_10_Year_Old.doc');
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  const demoSteps = [
    {
      step: 1,
      title: 'Farmer Hyperlocal Context & Risk',
      tab: 'dashboard' as NavTab,
      scenario: 'cyclone_warning' as WeatherScenarioKey,
      description: 'Observe farmer Ramesh Kumar in Balasore (Paddy, Mature, Low-lying). Notice the high risk status and clear action points.',
      actionText: 'Farmer Dashboard'
    },
    {
      step: 2,
      title: 'Personalized Action Guide',
      tab: 'advisory' as NavTab,
      scenario: 'cyclone_warning' as WeatherScenarioKey,
      description: 'Check Before, During, and After disaster protocols with interactive voice readout.',
      actionText: 'Action Guide'
    },
    {
      step: 3,
      title: 'Weather & Cyclone Alert',
      tab: 'weather' as NavTab,
      scenario: 'cyclone_warning' as WeatherScenarioKey,
      description: 'Review IMD Red Alert, storm timeline chart, rainfall, and wind speeds.',
      actionText: 'Weather Alerts'
    },
    {
      step: 4,
      title: 'SMS & IVR Voice Delivery',
      tab: 'comms' as NavTab,
      scenario: 'cyclone_warning' as WeatherScenarioKey,
      description: 'View plain Odia/English SMS alerts and test the interactive voice keypad call.',
      actionText: 'SMS & Voice'
    },
    {
      step: 5,
      title: 'Field Water Gauge & Slider',
      tab: 'sensors' as NavTab,
      scenario: 'cyclone_warning' as WeatherScenarioKey,
      description: 'Drag the water slider past 20cm to simulate dynamic flood escalation.',
      actionText: 'Field Sensors'
    },
    {
      step: 6,
      title: 'Post-Disaster Recovery & Insurance',
      tab: 'recovery' as NavTab,
      scenario: 'post_flood' as WeatherScenarioKey,
      description: 'Follow 3-step agronomic recovery and file a 72-hour PMFBY crop insurance claim.',
      actionText: 'Recovery & Claim'
    },
    {
      step: 7,
      title: 'District Agriculture Officer Portal',
      tab: 'officer' as NavTab,
      scenario: 'cyclone_warning' as WeatherScenarioKey,
      description: 'View coastal district heatmap, monitored farmers, and trigger bulk SMS broadcasts.',
      actionText: 'Officer Portal'
    }
  ];

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 z-50 animate-in fade-in duration-200">
      <div className="bg-[#fdfbf7] rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-5 sm:p-7 shadow-2xl border border-[#e8e2d6] flex flex-col justify-between">
        
        {/* Top Header */}
        <div>
          <div className="flex items-center justify-between border-b border-[#ebdcca] pb-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#1b3d2b] text-amber-300 flex items-center justify-center text-2xl shadow-xs">
                📖
              </div>
              <div>
                <h3 className="font-black text-[#29221b] text-lg sm:text-xl">
                  KrushiRaksha AI: Complete System Guide & Explanation
                </h3>
                <p className="text-xs text-[#736859]">
                  Line-by-line breakdown, data sources, code viewer & Word document export.
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-[#f0eade] hover:bg-[#e4dccd] text-[#5a4f40] flex items-center justify-center text-sm font-bold transition-colors cursor-pointer"
            >
              ✕
            </button>
          </div>

          {/* Navigation Sub-Tabs */}
          <div className="flex flex-wrap gap-2 p-1.5 bg-[#f4eee2] rounded-2xl border border-[#e5dcce] mb-5">
            <button
              onClick={() => setActiveGuideTab('demo')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeGuideTab === 'demo'
                  ? 'bg-[#1b3d2b] text-white shadow-xs'
                  : 'text-[#5a4f40] hover:bg-[#e8dfcf]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>1. Demo Tour</span>
            </button>

            <button
              onClick={() => setActiveGuideTab('kid_guide')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeGuideTab === 'kid_guide'
                  ? 'bg-[#1b3d2b] text-white shadow-xs'
                  : 'text-[#5a4f40] hover:bg-[#e8dfcf]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 text-amber-300" />
              <span>2. 10-Year-Old Explanation</span>
            </button>

            <button
              onClick={() => setActiveGuideTab('data_sources')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeGuideTab === 'data_sources'
                  ? 'bg-[#1b3d2b] text-white shadow-xs'
                  : 'text-[#5a4f40] hover:bg-[#e8dfcf]'
              }`}
            >
              <Globe2 className="w-3.5 h-3.5 text-amber-300" />
              <span>3. Data Sources & Weather Engine</span>
            </button>

            <button
              onClick={() => setActiveGuideTab('source_code')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeGuideTab === 'source_code'
                  ? 'bg-[#1b3d2b] text-white shadow-xs'
                  : 'text-[#5a4f40] hover:bg-[#e8dfcf]'
              }`}
            >
              <Code className="w-3.5 h-3.5 text-amber-300" />
              <span>4. Source Code & Word Doc Export</span>
            </button>
          </div>

          {/* TAB 1: DEMO TOUR */}
          {activeGuideTab === 'demo' && (
            <div className="space-y-3">
              <div className="bg-[#eef5ee] p-3.5 rounded-2xl border border-[#cbe1ce] text-xs text-[#1b3d2b]">
                💡 <strong>Judge Walkthrough:</strong> Follow these 7 sequential steps to experience the complete end-to-end disaster warning and recovery workflow.
              </div>
              <div className="space-y-2.5 max-h-[55vh] overflow-y-auto pr-1">
                {demoSteps.map((item) => (
                  <div
                    key={item.step}
                    className="p-3.5 rounded-2xl bg-[#f8f4ec] hover:bg-[#f3ede1] border border-[#e6dfd1] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-xl bg-[#eef5ee] text-[#1b3d2b] font-bold flex items-center justify-center shrink-0 text-xs mt-0.5 border border-[#cbe1ce]">
                        {item.step}
                      </div>
                      <div>
                        <h4 className="font-bold text-[#29221b] text-xs sm:text-sm">
                          {item.title}
                        </h4>
                        <p className="text-xs text-[#5a4f40] mt-0.5 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        onSelectScenario(item.scenario);
                        onNavigateTab(item.tab);
                        onClose();
                      }}
                      className="shrink-0 bg-[#1b3d2b] hover:bg-[#122b1e] text-white text-xs font-bold px-3 py-1.5 rounded-xl transition-colors flex items-center justify-center gap-1 self-end sm:self-center cursor-pointer"
                    >
                      <span>{item.actionText}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: 10-YEAR-OLD LINE-BY-LINE EXPLANATION */}
          {activeGuideTab === 'kid_guide' && (
            <div className="space-y-4 max-h-[55vh] overflow-y-auto pr-1 text-xs text-[#42392d]">
              <div className="bg-[#f4eee2] p-4 rounded-2xl border border-[#d9cebe] space-y-2">
                <h4 className="font-black text-sm text-[#1b3d2b] flex items-center gap-1.5">
                  <span>👶</span>
                  <span>How This App Works (Like You are 10 Years Old!)</span>
                </h4>
                <p className="leading-relaxed">
                  Imagine your uncle is a farmer growing tasty golden rice. A monster rainstorm is coming in from the ocean. If nobody warns him, all his rice gets drowned in muddy floodwater.
                </p>
                <p className="leading-relaxed">
                  <strong>KrushiRaksha AI</strong> is like a super-smart robot guardian with satellite eyes. It looks at space clouds, counts the raindrops, tests the wet dirt with thermometers, and rings your uncle's phone shouting in Hindi or Odia: <em>"Uncle Ramesh! Grab your sickle! Cut the ripe rice and dig water trenches before the storm hits!"</em>
                </p>
              </div>

              <div className="space-y-3">
                <div className="p-3.5 bg-[#fbf8f2] rounded-2xl border border-[#ebdcca]">
                  <h5 className="font-bold text-[#1b3d2b] text-xs mb-1">
                    🧠 1. The Detective Math Formula (<code>riskCalculator.ts</code>)
                  </h5>
                  <p className="text-[11px] text-[#5a4f40] leading-relaxed">
                    How do we calculate danger from 0 to 100? We mix 4 clues like a recipe:
                    <br />• <strong>40% Weather Strength:</strong> Is it a tiny drizzle or a giant cyclone?
                    <br />• <strong>20% Flood Probability:</strong> Are rivers and dams overflowing nearby?
                    <br />• <strong>20% Farm Shape:</strong> Is the field in a ditch (drowns fast) or on a hill (safe)?
                    <br />• <strong>20% Crop Age:</strong> Is it baby seedlings or heavy golden mature rice ready to be ruined?
                  </p>
                </div>

                <div className="p-3.5 bg-[#fbf8f2] rounded-2xl border border-[#ebdcca]">
                  <h5 className="font-bold text-[#1b3d2b] text-xs mb-1">
                    🌐 2. The Universal Number & Language Transformer (<code>localization.ts</code>)
                  </h5>
                  <p className="text-[11px] text-[#5a4f40] leading-relaxed">
                    When you switch to <strong>हिंदी</strong> or <strong>ଓଡ଼ିଆ</strong>, our computer swaps EVERY single number and word. <code>5</code> becomes <code>५</code> or <code>୫</code>, <code>Acres</code> becomes <code>एकड़</code> or <code>ଏକର</code>, and <code>mm</code> becomes <code>मिमी</code> or <code>ମି.ମି.</code>. No English is left behind so any grandfather or grandmother in any village can understand!
                  </p>
                </div>

                <div className="p-3.5 bg-[#fbf8f2] rounded-2xl border border-[#ebdcca]">
                  <h5 className="font-bold text-[#1b3d2b] text-xs mb-1">
                    🔊 3. The Loudspeaker Voice Box (<code>audioSpeech.ts</code>)
                  </h5>
                  <p className="text-[11px] text-[#5a4f40] leading-relaxed">
                    Many village elders prefer listening over reading small phone letters. The browser uses Web Speech Synthesis to turn our action guide into real spoken Odia, Hindi, or English broadcasts with pause and play buttons.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: DATA SOURCES & WEATHER PREDICTION ENGINE */}
          {activeGuideTab === 'data_sources' && (
            <div className="space-y-4 max-h-[55vh] overflow-y-auto pr-1 text-xs text-[#42392d]">
              <div className="bg-[#eef5ee] p-4 rounded-2xl border border-[#cbe1ce] space-y-1.5">
                <h4 className="font-black text-sm text-[#1b3d2b] flex items-center gap-1.5">
                  <span>🛰️</span>
                  <span>Real Data Sources & Prediction Methodology</span>
                </h4>
                <p className="leading-relaxed text-[11px]">
                  KrushiRaksha AI operates on a multi-tier meteorological ingestion and physics-based agro-climatic vulnerability pipeline:
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 bg-[#f8f4ec] rounded-2xl border border-[#e6dfd1] space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8c7e6c] block">
                    Source 1: Numerical Weather Models
                  </span>
                  <h5 className="font-bold text-xs text-[#29221b]">
                    Open-Meteo API (ECMWF, GFS, DWD)
                  </h5>
                  <p className="text-[11px] text-[#5a4f40] leading-relaxed">
                    Fetches live precipitation (mm), sustained wind speed (km/h), gust speeds, relative humidity (%), surface atmospheric pressure (hPa), and 24h hourly progression for coordinates across all 20 Indian states.
                  </p>
                </div>

                <div className="p-3.5 bg-[#f8f4ec] rounded-2xl border border-[#e6dfd1] space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8c7e6c] block">
                    Source 2: Warning Protocols
                  </span>
                  <h5 className="font-bold text-xs text-[#29221b]">
                    IMD Color Coding Matrix
                  </h5>
                  <p className="text-[11px] text-[#5a4f40] leading-relaxed">
                    Implements standard India Meteorological Department thresholds: Green (&lt;15mm), Yellow (15-64mm), Orange (65-115mm &amp; winds &gt;50km/h), and Red (&gt;115mm extreme downpour or cyclonic landfall).
                  </p>
                </div>

                <div className="p-3.5 bg-[#f8f4ec] rounded-2xl border border-[#e6dfd1] space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8c7e6c] block">
                    Source 3: Micro-Climatic IoT
                  </span>
                  <h5 className="font-bold text-xs text-[#29221b]">
                    Field Sensor Telemetry
                  </h5>
                  <p className="text-[11px] text-[#5a4f40] leading-relaxed">
                    Live ultrasonic water-level transducers (cm) and capacitive soil moisture probes (%) that trigger instant flash-flood alerts when field water exceeds 20cm above root crown.
                  </p>
                </div>

                <div className="p-3.5 bg-[#f8f4ec] rounded-2xl border border-[#e6dfd1] space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8c7e6c] block">
                    Source 4: Agronomic Vulnerability
                  </span>
                  <h5 className="font-bold text-xs text-[#29221b]">
                    ICAR Crop Phenology Data
                  </h5>
                  <p className="text-[11px] text-[#5a4f40] leading-relaxed">
                    Crop loss matrices for Paddy, Vegetables, Pulses, Mustard, and Groundnut across 5 developmental stages (Seedling, Vegetative, Flowering, Mature, Harvested).
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: SOURCE CODE & WORD EXPORT */}
          {activeGuideTab === 'source_code' && (
            <div className="space-y-4 max-h-[55vh] overflow-y-auto pr-1 text-xs text-[#42392d]">
              <div className="bg-[#fdfbf7] p-4 rounded-2xl border border-[#ebdcca] flex flex-col sm:flex-row items-center justify-between gap-3">
                <div>
                  <h4 className="font-black text-sm text-[#1b3d2b] flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-amber-600" />
                    <span>Download Complete Word Document (.doc)</span>
                  </h4>
                  <p className="text-[11px] text-[#5a4f40] mt-0.5">
                    Formatted document with full 10-year-old line-by-line explanation, math formulas, and architecture diagrams.
                  </p>
                </div>

                <button
                  onClick={handleDownloadDoc}
                  className="bg-[#1b3d2b] hover:bg-[#132c1f] text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-xs transition-all cursor-pointer flex items-center gap-2 hover:scale-105 shrink-0"
                >
                  <Download className="w-4 h-4 text-amber-300" />
                  <span>Download Word Guide (.doc)</span>
                </button>
              </div>

              {downloadSuccess && (
                <div className="p-3 bg-emerald-100 border border-emerald-300 text-emerald-800 rounded-xl flex items-center gap-2 font-bold text-xs animate-in fade-in">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Word document downloaded successfully! Open it in Microsoft Word or Google Docs.</span>
                </div>
              )}

              {/* Source Code Files Architecture Map */}
              <div className="p-4 bg-[#29221b] text-[#fdfbf7] rounded-2xl font-mono text-[11px] space-y-1.5 overflow-x-auto">
                <div className="text-amber-300 font-bold mb-1">📁 KrushiRaksha Project Architecture Map:</div>
                <div>├── <strong>server.ts</strong> (Express Backend, Open-Meteo & IMD Live Ingestion)</div>
                <div>├── <strong>src/App.tsx</strong> (Root Component, Pan-India State & District Syncer)</div>
                <div>├── <strong>src/utils/riskCalculator.ts</strong> (4-Part Weighted Risk Formulation Brain)</div>
                <div>├── <strong>src/utils/localization.ts</strong> (Devanagari/Odia Numeral & Unit Transformer)</div>
                <div>├── <strong>src/utils/audioSpeech.ts</strong> (Web Speech Multilingual Synthesizer)</div>
                <div>├── <strong>src/data/indiaGeodata.ts</strong> (20 States, Districts, Coordinates & Profiles)</div>
                <div>├── <strong>src/data/translations.ts</strong> (Complete English, Hindi, Odia Lexicons)</div>
                <div>├── <strong>src/components/FarmerDashboard.tsx</strong> (Main Hyperlocal Farm Risk Cockpit)</div>
                <div>├── <strong>src/components/WeatherAlertPage.tsx</strong> (Hourly Weather Radar & IMD Warnings)</div>
                <div>├── <strong>src/components/AiAdvisoryPage.tsx</strong> (3-Stage Before/During/After Action Plans)</div>
                <div>├── <strong>src/components/FieldSensorsPage.tsx</strong> (Ultrasonic IoT & Soil Moisture Gauge)</div>
                <div>├── <strong>src/components/RecoveryPage.tsx</strong> (72h PMFBY Insurance & Post-Flood Guides)</div>
                <div>└── <strong>src/components/OfficerDashboard.tsx</strong> (Heatmaps & District Bulk SMS Broadcast)</div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-5 pt-4 border-t border-[#ebdcca] flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-[#736859]">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Pan-India Hyperlocal Disaster Intelligence System</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadDoc}
              className="bg-[#f0eade] hover:bg-[#e4dccd] text-[#1b3d2b] font-bold text-xs px-3.5 py-2 rounded-xl border border-[#d9cebe] transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5 text-[#1b3d2b]" />
              <span>Word Doc (.doc)</span>
            </button>

            <button
              onClick={onClose}
              className="bg-[#1b3d2b] hover:bg-[#122b1e] text-white text-xs font-bold px-5 py-2 rounded-xl transition-all cursor-pointer shadow-xs"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
