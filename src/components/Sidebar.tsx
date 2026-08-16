import React from 'react';
import { RiskBreakdown, AppLanguage } from '../types';
import { TRANSLATIONS } from '../data/translations';

export type NavTab = 'dashboard' | 'inputs' | 'advisory' | 'weather' | 'comms' | 'sensors' | 'recovery' | 'officer';

interface SidebarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  riskBreakdown: RiskBreakdown;
  sensorCritical: boolean;
  language?: AppLanguage;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  riskBreakdown,
  sensorCritical,
  language = 'or' as AppLanguage
}) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const tNav = t.nav;

  const navItems: { id: NavTab; label: string; icon: string; badge?: string }[] = [
    {
      id: 'dashboard',
      label: tNav.dashboard,
      icon: '🌾'
    },
    {
      id: 'inputs',
      label: tNav.inputs,
      icon: '📝',
      badge: language === 'or' ? 'ଇନପୁଟ୍' : language === 'hi' ? 'इनपुट' : 'Custom'
    },
    {
      id: 'advisory',
      label: tNav.advisory,
      icon: '💡',
      badge: language === 'or' ? 'ମୁଖ୍ୟ' : language === 'hi' ? 'जरूरी' : 'Must Do'
    },
    {
      id: 'weather',
      label: tNav.weather,
      icon: '⛈️',
      badge: riskBreakdown.totalRiskScore >= 70 ? (language === 'or' ? 'ସତର୍କତା' : language === 'hi' ? 'चेतावनी' : 'Warning') : undefined
    },
    {
      id: 'comms',
      label: tNav.comms,
      icon: '📞'
    },
    {
      id: 'sensors',
      label: tNav.sensors,
      icon: '💧',
      badge: sensorCritical ? (language === 'or' ? 'ପାଣି ବଢୁଛି' : language === 'hi' ? 'बाढ़ खतरा' : 'Rising') : undefined
    },
    {
      id: 'recovery',
      label: tNav.recovery,
      icon: '🌱'
    },
    {
      id: 'officer',
      label: tNav.officer,
      icon: '🏛️'
    }
  ];

  return (
    <aside id="krushi-sidebar" className="w-full lg:w-64 bg-[#fbf9f5] border-r border-[#e8e2d6] shrink-0 flex flex-col justify-between p-3 lg:p-4 shadow-xs">
      <div className="space-y-2">
        <div className="px-3 py-1 hidden lg:block">
          <p className="text-[11px] font-bold text-[#8c7e6c] uppercase tracking-wider">
            {tNav.quickMenu}
          </p>
        </div>

        {/* Navigation list */}
        <nav className="flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0 scrollbar-none">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            // Clean display label
            const displayLabel = item.label.replace(/^.*? /, '');

            return (
              <button
                key={item.id}
                id={`sidebar-nav-${item.id}`}
                onClick={() => onSelectTab(item.id)}
                className={`flex items-center justify-between px-3.5 py-3 rounded-2xl text-sm font-semibold transition-all text-left whitespace-nowrap shrink-0 lg:shrink cursor-pointer ${
                  isActive
                    ? 'bg-[#1b3d2b] text-[#fbf9f5] shadow-md ring-1 ring-[#1b3d2b]/20'
                    : 'text-[#42392d] hover:bg-[#f2ece1] hover:text-[#1b3d2b] bg-[#f5efe3]/60 border border-[#e8e0d1] lg:border-none'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-base">{item.icon}</span>
                  <span className="text-xs sm:text-sm font-bold">{displayLabel}</span>
                </div>

                {item.badge && (
                  <span
                    className={`ml-2 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-white/20 text-amber-200'
                        : item.badge === 'Warning' || item.badge === 'Rising' || item.badge === 'ସତର୍କତା' || item.badge === 'ପାଣି ବଢୁଛି' || item.badge === 'चेतावनी' || item.badge === 'बाढ़ खतरा'
                        ? 'bg-rose-100 text-rose-800 font-bold border border-rose-200'
                        : 'bg-amber-100 text-amber-900 border border-amber-200'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Emergency Kisan Helpline Card */}
      <div className="hidden lg:block mt-6 pt-4 border-t border-[#e8e2d6]">
        <div className="p-3.5 rounded-2xl bg-[#f0f6ee] border border-[#cbe1ce]">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-base">📞</span>
            <span className="text-xs font-bold text-[#1b3d2b]">
              {tNav.helpline}
            </span>
          </div>
          <p className="text-[11px] text-[#3e6b4e] mb-2 leading-relaxed">
            {tNav.helplineSub}
          </p>
          <a
            href="tel:1551"
            className="block text-center w-full bg-[#204a33] hover:bg-[#183a27] text-white font-bold text-xs py-2 rounded-xl shadow-xs transition-colors cursor-pointer"
          >
            {tNav.callNow}
          </a>
        </div>
      </div>
    </aside>
  );
};
