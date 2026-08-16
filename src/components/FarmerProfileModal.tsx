import React from 'react';
import { FarmerProfile, AppLanguage } from '../types';
import { FarmInputsPanel } from './FarmInputsPanel';
import {
  DistrictOption,
  PAN_INDIA_DISTRICTS,
  PAN_INDIA_PRESET_FARMERS,
  getDistrictLabel as getPanDistrictLabel,
  getStateLabel,
  getDistrictsByState,
  INDIAN_STATES,
  findStateByDistrictId
} from '../data/indiaGeodata';

export type { DistrictOption };
export const ODISHA_DISTRICT_OPTIONS = PAN_INDIA_DISTRICTS.filter(d => d.stateId === 'odisha');
export const PRESET_FARMERS = PAN_INDIA_PRESET_FARMERS;
export const getDistrictLabel = getPanDistrictLabel;

interface FarmerProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  farmer: FarmerProfile;
  onSaveFarmer: (updated: FarmerProfile) => void;
  language: AppLanguage;
}

export const FarmerProfileModal: React.FC<FarmerProfileModalProps> = ({
  isOpen,
  onClose,
  farmer,
  onSaveFarmer,
  language
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 z-50 animate-in fade-in duration-200">
      <div className="bg-[#fdfbf7] rounded-3xl max-w-3xl w-full max-h-[94vh] overflow-y-auto p-4 sm:p-6 shadow-2xl border border-[#e8e2d6] relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#f0eade] hover:bg-[#e4dccd] text-[#5a4f40] flex items-center justify-center text-sm font-bold transition-colors cursor-pointer z-10"
        >
          ✕
        </button>

        <FarmInputsPanel
          farmer={farmer}
          onSaveFarmer={onSaveFarmer}
          language={language}
        />
      </div>
    </div>
  );
};

