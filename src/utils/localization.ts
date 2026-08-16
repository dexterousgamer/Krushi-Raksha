import { AppLanguage } from '../types';

// Map of standard ASCII digits to Devanagari (Hindi) and Odia digits
const DEVANAGARI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
const ODIA_DIGITS = ['୦', '୧', '୨', '୩', '୪', '୫', '୬', '୭', '୮', '୯'];

/**
 * Converts any number or string containing numbers into the target script (Hindi Devanagari, Odia, or English)
 */
export function formatNumber(val: number | string | undefined | null, lang: AppLanguage): string {
  if (val === undefined || val === null) return '';
  const str = String(val);

  if (lang === 'en') {
    return str;
  }

  if (lang === 'hi') {
    return str.replace(/\d/g, (d) => DEVANAGARI_DIGITS[parseInt(d, 10)]);
  }

  if (lang === 'or') {
    return str.replace(/\d/g, (d) => ODIA_DIGITS[parseInt(d, 10)]);
  }

  return str;
}

/**
 * Formats a metric value with its localized unit and script
 */
export function formatUnit(
  val: number | string | undefined | null,
  unit: 'mm' | 'kmh' | 'celsius' | 'acres' | 'percent' | 'hours' | 'cm' | 'hpa' | 'rs' | 'ratio' | 'none',
  lang: AppLanguage
): string {
  const formattedVal = formatNumber(val, lang);
  if (unit === 'none') return formattedVal;

  switch (unit) {
    case 'mm':
      if (lang === 'hi') return `${formattedVal} मिमी (mm)`;
      if (lang === 'or') return `${formattedVal} ମି.ମି.`;
      return `${formattedVal} mm`;

    case 'kmh':
      if (lang === 'hi') return `${formattedVal} किमी/घंटा`;
      if (lang === 'or') return `${formattedVal} କି.ମି./ଘଣ୍ଟା`;
      return `${formattedVal} km/h`;

    case 'celsius':
      if (lang === 'hi') return `${formattedVal}°से`;
      if (lang === 'or') return `${formattedVal}°ସେ`;
      return `${formattedVal}°C`;

    case 'acres':
      if (lang === 'hi') return `${formattedVal} एकड़`;
      if (lang === 'or') return `${formattedVal} ଏକର`;
      return `${formattedVal} Acres`;

    case 'percent':
      return `${formattedVal}%`;

    case 'hours':
      if (lang === 'hi') return `${formattedVal} घंटे`;
      if (lang === 'or') return `${formattedVal} ଘଣ୍ଟା`;
      return `${formattedVal} hrs`;

    case 'cm':
      if (lang === 'hi') return `${formattedVal} सेमी`;
      if (lang === 'or') return `${formattedVal} ସେ.ମି.`;
      return `${formattedVal} cm`;

    case 'hpa':
      if (lang === 'hi') return `${formattedVal} हे.पा.`;
      if (lang === 'or') return `${formattedVal} ହେ.ପା.`;
      return `${formattedVal} hPa`;

    case 'rs':
      if (lang === 'hi') return `₹${formattedVal}`;
      if (lang === 'or') return `₹${formattedVal}`;
      return `₹${formattedVal}`;

    default:
      return formattedVal;
  }
}

/**
 * Localized crop name lookup
 */
export function getLocalizedCrop(crop: string | undefined | null, lang: AppLanguage): string {
  if (!crop) return '';
  const lower = String(crop).toLowerCase();
  if (lang === 'hi') {
    if (lower.includes('paddy') || lower.includes('rice') || lower.includes('धान')) return 'धान (Paddy)';
    if (lower.includes('veg') || lower.includes('सब्जी')) return 'सब्जियां (Vegetables)';
    if (lower.includes('pulse') || lower.includes('दाल')) return 'दलहन (Pulses)';
    if (lower.includes('mustard') || lower.includes('सरसों')) return 'सरसों (Mustard)';
    if (lower.includes('groundnut') || lower.includes('मूंगफली')) return 'मूंगफली (Groundnut)';
    if (lower.includes('sugarcane') || lower.includes('गन्ना')) return 'गन्ना (Sugarcane)';
    if (lower.includes('jute') || lower.includes('पटसन')) return 'पटसन (Jute)';
    if (lower.includes('betel') || lower.includes('पान')) return 'पान (Betel Vine)';
    if (lower.includes('millet') || lower.includes('बाजरा') || lower.includes('मोटा अनाज')) return 'मोटा अनाज (Millets)';
    return crop;
  }
  if (lang === 'or') {
    if (lower.includes('paddy') || lower.includes('rice') || lower.includes('ଧାନ')) return 'ଧାନ (Paddy)';
    if (lower.includes('veg') || lower.includes('ପନିପରିବା')) return 'ପନିପରିବା (Vegetables)';
    if (lower.includes('pulse') || lower.includes('ଡାଲି')) return 'ଡାଲି ଜାତୀୟ (Pulses)';
    if (lower.includes('mustard') || lower.includes('ସୋରିଷ')) return 'ସୋରିଷ (Mustard)';
    if (lower.includes('groundnut') || lower.includes('ଚିନାବାଦାମ')) return 'ଚିନାବାଦାମ (Groundnut)';
    if (lower.includes('sugarcane') || lower.includes('ଆଖୁ')) return 'ଆଖୁ (Sugarcane)';
    if (lower.includes('jute') || lower.includes('ଛଣପଟ')) return 'ଛଣପଟ (Jute)';
    if (lower.includes('betel') || lower.includes('ପାନ')) return 'ପାନ ବରଜ (Betel Vine)';
    if (lower.includes('millet') || lower.includes('ମାଣ୍ଡିଆ')) return 'ମାଣ୍ଡିଆ / ମିଲେଟ୍ (Millets)';
    return crop;
  }
  return crop;
}

/**
 * Localized Growth Stage lookup
 */
export function getLocalizedStage(stage: string | undefined | null, lang: AppLanguage): string {
  if (!stage) return '';
  const lower = String(stage).toLowerCase();
  if (lang === 'hi') {
    if (lower.includes('seedling') || lower.includes('अंकुरण')) return 'अंकुरण / बिचड़ा (Seedling)';
    if (lower.includes('veg') || lower.includes('वानस्पतिक') || lower.includes('बढ़वार')) return 'वानस्पतिक बढ़वार (Vegetative)';
    if (lower.includes('flower') || lower.includes('फूल') || lower.includes('बाली')) return 'फूल व बाली आने की अवस्था (Flowering)';
    if (lower.includes('mature') || lower.includes('पक्वता') || lower.includes('पकने')) return 'पकने की अवस्था (Mature)';
    if (lower.includes('harvest') || lower.includes('कटाई')) return 'कटाई हेतु तैयार (Harvest Ready)';
    return stage;
  }
  if (lang === 'or') {
    if (lower.includes('seedling') || lower.includes('ତଳି')) return 'ତଳି / ରୁଆ ଅବସ୍ଥା (Seedling)';
    if (lower.includes('veg') || lower.includes('ବୃଦ୍ଧି')) return 'ଗଛ ବୃଦ୍ଧି ଅବସ୍ଥା (Vegetative)';
    if (lower.includes('flower') || lower.includes('ଫୁଲ') || lower.includes('ଥୋଡ଼')) return 'ଫୁଲ ଓ ଥୋଡ଼ ଅବସ୍ଥା (Flowering)';
    if (lower.includes('mature') || lower.includes('ପାଚିବା')) return 'ଧାନ ପାଚିବା ଅବସ୍ଥା (Mature)';
    if (lower.includes('harvest') || lower.includes('ଅମଳ')) return 'ଅମଳ ଅବସ୍ଥା (Harvested)';
    return stage;
  }
  return stage;
}

/**
 * Localized Farm Topography lookup
 */
export function getLocalizedFarmType(type: string | undefined | null, lang: AppLanguage): string {
  if (!type) return '';
  const lower = String(type).toLowerCase();
  if (lang === 'hi') {
    if (lower.includes('low') || lower.includes('निचली')) return 'निचली जमीन / जलमग्न क्षेत्र (Low-lying)';
    if (lower.includes('medium') || lower.includes('मध्यम')) return 'मध्यम भूमि (Medium Land)';
    if (lower.includes('up') || lower.includes('ऊपरी')) return 'ऊपरी ढलान वाली भूमि (Upland)';
    return type;
  }
  if (lang === 'or') {
    if (lower.includes('low') || lower.includes('ଖାଲ')) return 'ଖାଲ ଜମି / ବନ୍ୟା ପ୍ରବଣ (Low-lying)';
    if (lower.includes('medium') || lower.includes('ମାଝି')) return 'ମାଝି ଜମି (Medium Land)';
    if (lower.includes('up') || lower.includes('ଡିହ')) return 'ଡିହ / ଉଚ୍ଚ ଜମି (Upland)';
    return type;
  }
  return type;
}

/**
 * Localized Risk Level lookup
 */
export function getLocalizedRiskLevel(level: string | undefined | null, lang: AppLanguage): string {
  if (!level) return '';
  const lower = String(level).toLowerCase();
  if (lang === 'hi') {
    if (lower.includes('crit') || lower.includes('अति गंभीर')) return 'अति गंभीर जोखिम (CRITICAL)';
    if (lower.includes('high') || lower.includes('उच्च')) return 'उच्च जोखिम (HIGH RISK)';
    if (lower.includes('mod') || lower.includes('मध्यम')) return 'मध्यम जोखिम (MODERATE)';
    if (lower.includes('low') || lower.includes('कम') || lower.includes('सुरक्षित')) return 'कम / सुरक्षित (LOW RISK)';
    return level;
  }
  if (lang === 'or') {
    if (lower.includes('crit') || lower.includes('ଅତ୍ୟଧିକ')) return 'ଅତ୍ୟନ୍ତ ଗୁରୁତର ବିପଦ (CRITICAL)';
    if (lower.includes('high') || lower.includes('ଉଚ୍ଚ')) return 'ଉଚ୍ଚ ବିପଦ (HIGH RISK)';
    if (lower.includes('mod') || lower.includes('ମଧ୍ୟମ')) return 'ମଧ୍ୟମ ବିପଦ (MODERATE)';
    if (lower.includes('low') || lower.includes('କମ')) return 'କମ ବିପଦ (LOW RISK)';
    return level;
  }
  return level;
}
