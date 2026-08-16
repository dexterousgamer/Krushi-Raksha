import { AppLanguage } from '../types';

export interface Translations {
  appName: string;
  appSubtitle: string;
  common: {
    panIndia: string;
    standardCultivar: string;
    highRisk: string;
    moderateRisk: string;
    lowRisk: string;
    criticalRisk: string;
    active: string;
    verified: string;
    acres: string;
  };
  nav: {
    dashboard: string;
    inputs: string;
    advisory: string;
    weather: string;
    comms: string;
    sensors: string;
    recovery: string;
    officer: string;
    quickMenu: string;
    helpline: string;
    helplineSub: string;
    callNow: string;
  };
  dashboard: {
    liveSync: string;
    automatedForecastFor: string;
    listenVoiceSummary: string;
    stopVoice: string;
    farmDetails: string;
    editInputsBtn: string;
    cropVariety: string;
    growthStage: string;
    areaTopography: string;
    vulnerability: string;
    riskScoreTitle: string;
    weightedCalculation: string;
    weatherSeverityWeight: string;
    floodProbWeight: string;
    topographyWeight: string;
    cropSensitivityWeight: string;
    keyDrivers: string;
    actionGuideCard: string;
    actionGuideDesc: string;
    weatherRadarCard: string;
    weatherRadarDesc: string;
    commsCard: string;
    commsDesc: string;
    quickInputsTitle: string;
    quickInputsDesc: string;
  };
  inputsForm: {
    title: string;
    subtitle: string;
    quickPresets: string;
    farmerName: string;
    mobileNumber: string;
    state: string;
    district: string;
    block: string;
    village: string;
    landArea: string;
    cropType: string;
    cropVariety: string;
    growthStage: string;
    topography: string;
    soilType: string;
    vulnerabilityLevel: string;
    saveBtn: string;
    saving: string;
    savedToast: string;
    resetBtn: string;
    paddy: string;
    vegetables: string;
    pulses: string;
    mustard: string;
    groundnut: string;
    sugarcane: string;
    jute: string;
    betelVine: string;
    millets: string;
    seedling: string;
    vegetative: string;
    flowering: string;
    mature: string;
    harvested: string;
    lowLying: string;
    mediumLand: string;
    upland: string;
    highRisk: string;
    mediumRisk: string;
    lowRisk: string;
  };
  weather: {
    title: string;
    subtitle: string;
    selectState: string;
    selectDistrict: string;
    refreshBtn: string;
    rainfall24h: string;
    windSpeed: string;
    windGust: string;
    floodRisk: string;
    temperature: string;
    humidity: string;
    pressure: string;
    timelineTitle: string;
    radarTitle: string;
    advisoryWarning: string;
  };
  advisory: {
    title: string;
    subtitle: string;
    beforeDisaster: string;
    duringDisaster: string;
    afterDisaster: string;
    aiGenerateBtn: string;
    generating: string;
    listenAudio: string;
    stopAudio: string;
    completed: string;
    tasksDone: string;
  };
  comms: {
    title: string;
    subtitle: string;
    smsTab: string;
    ivrTab: string;
    smsSimulation: string;
    sendSmsBtn: string;
    startIvrBtn: string;
    endCallBtn: string;
    keypadTitle: string;
  };
  sensors: {
    title: string;
    subtitle: string;
    currentWaterLevel: string;
    threshold: string;
    sliderLabel: string;
    sluiceGate: string;
    openGate: string;
    closeGate: string;
  };
  recovery: {
    title: string;
    subtitle: string;
    pmfbyClaim: string;
    lossEstimator: string;
    submitClaim: string;
    surveyHelpline: string;
  };
  officer: {
    title: string;
    subtitle: string;
    districtVulnerability: string;
    sendAlertBlast: string;
    evacuationStatus: string;
  };
}

export const TRANSLATIONS: Record<AppLanguage, Translations> = {
  or: {
    appName: 'କୃଷିରକ୍ଷା',
    appSubtitle: 'ଓଡ଼ିଶା ଚାଷୀଙ୍କ ପାଇଁ ସ୍ୱୟଂଚାଳିତ ପାଣିପାଗ ସତର୍କତା ଓ କାର୍ଯ୍ୟାନୁଷ୍ଠାନ',
    common: {
      panIndia: 'ସମଗ୍ର ଭାରତ',
      standardCultivar: 'ପାରମ୍ପରିକ କିସମ',
      highRisk: 'ଅତି ଉଚ୍ଚ ବିପଦ',
      moderateRisk: 'ମଧ୍ୟମ ବିପଦ',
      lowRisk: 'ନିମ୍ନ / ସୁରକ୍ଷିତ',
      criticalRisk: 'ଅତ୍ୟନ୍ତ ଗୁରୁତର ବିପଦ',
      active: 'ସକ୍ରିୟ',
      verified: 'ଯାଞ୍ଚ ହୋଇଛି',
      acres: 'ଏକର'
    },
    nav: {
      dashboard: '🌾 ମୋ ଚାଷ ଜମି',
      inputs: '📝 ଫସଲ ଓ ଜମି ତଥ୍ୟ (Inputs)',
      advisory: '💡 କ\'ଣ କରିବେ? (Action Guide)',
      weather: '⛈️ ପାଣିପାଗ ସୂଚନା',
      comms: '📞 ଫୋନ୍ କଲ୍ ଓ ବାର୍ତ୍ତା (Voice/SMS)',
      sensors: '💧 ପାଣି ଓ ବର୍ଷା ସ୍ତର',
      recovery: '🌱 ଫସଲ ବୀମା ଓ ସହାୟତା',
      officer: '🏛️ କୃଷି ଅଧିକାରୀ ପୋର୍ଟାଲ୍',
      quickMenu: 'ମୁଖ୍ୟ ବିଭାଗ',
      helpline: 'କିସାନ ହେଲ୍ପଲାଇନ୍ ୧୫୫୧',
      helplineSub: '୨୪ ଘଣ୍ଟା ମାଗଣା ସହାୟତା ଓ ପରାମର୍ଶ ପାଇଁ କଲ୍ କରନ୍ତୁ',
      callNow: 'କଲ୍ କରନ୍ତୁ (୧୫୫୧)'
    },
    dashboard: {
      liveSync: 'ପାଣିପାଗ ସଂଯୋଗ (Live)',
      automatedForecastFor: 'ସ୍ୱୟଂଚାଳିତ ପୂର୍ବାନୁମାନ:',
      listenVoiceSummary: '🔊 ସାରାଂଶ ଶୁଣନ୍ତୁ',
      stopVoice: '⏹️ ବନ୍ଦ କରନ୍ତୁ',
      farmDetails: 'ଚାଷୀ ଓ ଜମି ବିବରଣୀ',
      editInputsBtn: '✏️ ଫସଲ ଓ ଜମି ତଥ୍ୟ ବଦଳାନ୍ତୁ (Edit)',
      cropVariety: 'ଫସଲ ଓ କିସମ',
      growthStage: 'ବୃଦ୍ଧି ସ୍ଥିତି',
      areaTopography: 'ଜମି ପରିମାଣ ଓ ପ୍ରକାର',
      vulnerability: 'ବନ୍ୟା ସମ୍ବେଦନଶୀଳତା',
      riskScoreTitle: 'ଜମିର ମୋଟ କ୍ଷତି ବିପଦ ସ୍କୋର',
      weightedCalculation: 'ବୈଜ୍ଞାନିକ ବିପଦ ମୂଲ୍ୟାଙ୍କନ',
      weatherSeverityWeight: 'ପାଣିପାଗ ତୀବ୍ରତା (୪୦% ଭାର):',
      floodProbWeight: 'ଆଞ୍ଚଳିକ ଜଳବନ୍ଦୀ ଓ ବନ୍ୟା ସମ୍ଭାବନା (୨୫% ଭାର):',
      topographyWeight: 'ଜମିର ଢାଞ୍ଚା ଓ ଉଚ୍ଚତା (୨୦% ଭାର):',
      cropSensitivityWeight: 'ଫସଲ ଅବସ୍ଥାର ସମ୍ବେଦନଶୀଳତା (୧୫% ଭାର):',
      keyDrivers: 'ବିପଦର ମୁଖ୍ୟ କାରଣ:',
      actionGuideCard: 'କ\'ଣ କରିବେ? (Action Guide)',
      actionGuideDesc: 'ଅମଳ, ନାଳି ଖୋଳା ଓ ଫସଲ ସୁରକ୍ଷା ପାଇଁ କ୍ରମାନ୍ୱୟ ନିର୍ଦ୍ଦେଶ।',
      weatherRadarCard: 'ପାଣିପାଗ ପୂର୍ବାନୁମାନ',
      weatherRadarDesc: '୨୪ ଘଣ୍ଟାର ବର୍ଷା ପରିମାଣ, ପବନର ବେଗ ଓ ଚାପ ସୂଚନା।',
      commsCard: 'ଭଏସ୍ କଲ୍ ଓ SMS',
      commsDesc: 'ସାଧାରଣ ଫୋନ୍ ପାଇଁ ଓଡ଼ିଆ SMS ଏବଂ IVR ଭଏସ୍ କଲ୍ ପରୀକ୍ଷଣ।',
      quickInputsTitle: 'ଚାଷୀ ଫସଲ ଇନପୁଟ୍ ପ୍ୟାନେଲ୍',
      quickInputsDesc: 'ନିଜର ଫସଲ, ଜମିର ପ୍ରକାର ଓ ବୃଦ୍ଧି ଅବସ୍ଥା ଏଠାରେ ବଦଳାଇ ସଠିକ୍ ପରାମର୍ଶ ପାଆନ୍ତୁ।'
    },
    inputsForm: {
      title: 'ଚାଷୀ ଓ ଜମି ତଥ୍ୟ (Farm Profile & Inputs)',
      subtitle: 'ଆପଣଙ୍କ ରାଜ୍ୟ, ଜିଲ୍ଲା, ଫସଲ ଓ ଜମିର ସ୍ଥିତି ଅନୁସାରେ ସ୍ୱତନ୍ତ୍ର ପରାମର୍ଶ ମିଳିବ',
      quickPresets: 'ଶୀଘ୍ର ଚୟନ କରନ୍ତୁ (Quick Presets):',
      farmerName: 'ଚାଷୀଙ୍କ ନାମ',
      mobileNumber: 'ମୋବାଇଲ୍ ନମ୍ବର (Alerts ପାଇଁ)',
      state: 'ରାଜ୍ୟ (State)',
      district: 'ଜିଲ୍ଲା (District)',
      block: 'ବ୍ଲକ',
      village: 'ଗ୍ରାମ',
      landArea: 'ଜମିର ପରିମାଣ (ଏକର)',
      cropType: 'ଫସଲ ପ୍ରକାର',
      cropVariety: 'ଫସଲ କିସମ (Variety)',
      growthStage: 'ଫସଲ ବୃଦ୍ଧି ସ୍ଥିତି',
      topography: 'ଜମିର ଉଚ୍ଚତା / ପ୍ରକାର',
      soilType: 'ମାଟିର ପ୍ରକାର',
      vulnerabilityLevel: 'ବନ୍ୟା / ଜଳବନ୍ଦୀ ବିପଦ',
      saveBtn: '✓ ତଥ୍ୟ ସଂରକ୍ଷଣ ଓ ପୁନଃ ମୂଲ୍ୟାଙ୍କନ କରନ୍ତୁ',
      saving: 'ସଂରକ୍ଷଣ ହେଉଛି...',
      savedToast: '✓ ଫସଲ ତଥ୍ୟ ସଫଳତାର ସହ ଅପଡେଟ୍ ହେଲା!',
      resetBtn: 'ପୁନଃ ସେଟ୍ କରନ୍ତୁ (Reset)',
      paddy: 'ଧାନ (Paddy)',
      vegetables: 'ପନିପରିବା (Vegetables)',
      pulses: 'ଡାଲି ଜାତୀୟ (Pulses)',
      mustard: 'ସୋରିଷ (Mustard)',
      groundnut: 'ଚିନାବାଦାମ (Groundnut)',
      sugarcane: 'ଆଖୁ (Sugarcane)',
      jute: 'ଝୋଟ (Jute)',
      betelVine: 'ପାନ ବରଜ (Betel Vine)',
      millets: 'ମାଣ୍ଡିଆ / ମିଲେଟ୍ସ (Millets)',
      seedling: 'ତଳି / ଚାରା ଅବସ୍ଥା (Seedling)',
      vegetative: 'ଗଛ ବୃଦ୍ଧି ଅବସ୍ଥା (Vegetative)',
      flowering: 'ଫୁଲ / ଥୋଡ଼ ଅବସ୍ଥା (Flowering)',
      mature: 'ପାଚିଲା / ଅମଳ ଉପଯୋଗୀ (Mature)',
      harvested: 'କଟା ସରିଛି (Harvested)',
      lowLying: 'ଖାଲୁଆ / ବନ୍ୟାପ୍ରବଣ (Low-lying)',
      mediumLand: 'ମଧ୍ୟମ ଜମି (Medium Land)',
      upland: 'ଡିହ / ଉଚ୍ଚ ଜମି (Upland)',
      highRisk: 'ଅତ୍ୟଧିକ ବିପଦ (High Risk)',
      mediumRisk: 'ମଧ୍ୟମ ବିପଦ (Medium Risk)',
      lowRisk: 'କମ୍ ବିପଦ (Low Risk)'
    },
    weather: {
      title: 'ଭାରତୀୟ ପାଣିପାଗ ଓ ବିପର୍ଯ୍ୟୟ ସତର୍କତା କେନ୍ଦ୍ର',
      subtitle: 'ଭାରତୀୟ ପାଣିପାଗ ବିଭାଗ (IMD) ଏବଂ ସ୍ୱୟଂଚାଳିତ ମଡେଲ୍ ଆଧାରିତ ଲାଇଭ୍ ତଥ୍ୟ',
      selectState: 'ରାଜ୍ୟ ଚୟନ କରନ୍ତୁ:',
      selectDistrict: 'ଜିଲ୍ଲା ଚୟନ କରନ୍ତୁ:',
      refreshBtn: 'ନୂତନ ତଥ୍ୟ ଆଣନ୍ତୁ',
      rainfall24h: '୨୪ ଘଣ୍ଟାର ବର୍ଷା',
      windSpeed: 'ପବନର ବେଗ',
      windGust: 'ପବନର ଝଟକା (Gust)',
      floodRisk: 'ଜଳବନ୍ଦୀ ସମ୍ଭାବନା',
      temperature: 'ତାପମାତ୍ରା',
      humidity: 'ଆର୍ଦ୍ରତା',
      pressure: 'ବାୟୁମଣ୍ଡଳୀୟ ଚାପ',
      timelineTitle: '୧୨ ଘଣ୍ଟାର ବର୍ଷା ଓ ପବନ ପୂର୍ବାନୁମାନ ଟାଇମଲାଇନ୍',
      radarTitle: 'ପାଣିପାଗ ରାଡାର ଓ ବାତ୍ୟା ଗତିପଥ',
      advisoryWarning: 'ଚାଷୀଙ୍କ ପାଇଁ ଜରୁରୀ ସତର୍କତା'
    },
    advisory: {
      title: 'ସ୍ମାର୍ଟ କୃଷି ପରାମର୍ଶ ଓ କାର୍ଯ୍ୟ ଯୋଜନା',
      subtitle: 'ଆପଣଙ୍କ ଫସଲ, ଜମି ଓ ପାଣିପାଗ ଅନୁଯାୟୀ କାର୍ଯ୍ୟାନୁଷ୍ଠାନ',
      beforeDisaster: 'ବାତ୍ୟା ପୂର୍ବରୁ (୦-୨୪ ଘଣ୍ଟା)',
      duringDisaster: 'ବାତ୍ୟା ସମୟରେ',
      afterDisaster: 'ବାତ୍ୟା ପରେ ପୁନରୁଦ୍ଧାର',
      aiGenerateBtn: '✨ AI ସ୍ୱତନ୍ତ୍ର ପରାମର୍ଶ ପ୍ରସ୍ତୁତ କରନ୍ତୁ',
      generating: 'AI ବିଶ୍ଳେଷଣ କରୁଛି...',
      listenAudio: '🔊 ସମ୍ପୂର୍ଣ୍ଣ ନିର୍ଦ୍ଦେଶ ଶୁଣନ୍ତୁ',
      stopAudio: '⏹️ ବନ୍ଦ କରନ୍ତୁ',
      completed: 'ସମ୍ପନ୍ନ',
      tasksDone: 'କାର୍ଯ୍ୟ ସମାପ୍ତ ହେଲା'
    },
    comms: {
      title: 'ସାଧାରଣ ଫୋନ୍ ଚାଷୀ ଯୋଗାଯୋଗ (SMS & IVR)',
      subtitle: 'ଇଣ୍ଟରନେଟ୍ ନଥିବା ସାଧାରଣ ଫୋନ୍ ପାଇଁ ସ୍ୱୟଂଚାଳିତ ଓଡ଼ିଆ ଭଏସ୍ କଲ୍ ଓ SMS',
      smsTab: '📱 ୨G ଓଡ଼ିଆ SMS ସିମୁଲେସନ୍',
      ivrTab: '📞 ଟୋଲ୍-ଫ୍ରି IVR ଭଏସ୍ କଲ୍',
      smsSimulation: 'ଫୋନ୍ ସ୍କ୍ରିନ୍ SMS ଦୃଶ୍ୟ',
      sendSmsBtn: 'ଚାଷୀଙ୍କୁ SMS ପଠାନ୍ତୁ',
      startIvrBtn: '📞 କଲ୍ ଆରମ୍ଭ କରନ୍ତୁ (Start Call)',
      endCallBtn: 'କଲ୍ କାଟନ୍ତୁ (End Call)',
      keypadTitle: 'କଲ୍ ବିକଳ୍ପ ଦବାନ୍ତୁ'
    },
    sensors: {
      title: 'ଜମିର ଜଳସ୍ତର ଓ IoT ସେନ୍ସର ଗେଜ୍',
      subtitle: 'ଖାଲୁଆ ଜମିରେ ପାଣି ବୃଦ୍ଧିର ଲାଇଭ୍ ଟେଲିମେଟ୍ରି ଓ ସ୍ଲୁଇସ୍ ଗେଟ୍ ନିୟନ୍ତ୍ରଣ',
      currentWaterLevel: 'ବର୍ତ୍ତମାନର ଜଳ ସ୍ତର',
      threshold: 'ବିପଦ ସୀମା (୨୦ ସେମି)',
      sliderLabel: 'ଜଳସ୍ତର ପରୀକ୍ଷଣ ସ୍ଲାଇଡର୍ (Simulate Water Level):',
      sluiceGate: 'ନିଷ୍କାସନ ସ୍ଲୁଇସ୍ ଗେଟ୍',
      openGate: 'ଗେଟ୍ ଖୋଲନ୍ତୁ (Open Sluice)',
      closeGate: 'ଗେଟ୍ ବନ୍ଦ କରନ୍ତୁ (Close Sluice)'
    },
    recovery: {
      title: 'ଫସଲ କ୍ଷତିପୂରଣ ଓ ପୁନରୁଦ୍ଧାର ପୋର୍ଟାଲ୍',
      subtitle: 'ପ୍ରଧାନମନ୍ତ୍ରୀ ଫସଲ ବୀମା ଯୋଜନା (PMFBY) ୭୨ ଘଣ୍ଟା ମଧ୍ୟରେ ଦାବି',
      pmfbyClaim: '୭୨ ଘଣ୍ଟା PMFBY କ୍ଷତି ସୂଚନା ଦାଖଲ',
      lossEstimator: 'ଆନୁମାନିକ କ୍ଷତି କାଲକୁଲେଟର୍',
      submitClaim: 'ଦାବି ପଞ୍ଜୀକରଣ କରନ୍ତୁ',
      surveyHelpline: 'କ୍ଷେତ୍ର ସର୍ଭେକ୍ଷଣ ହେଲ୍ପଲାଇନ୍: ୧୪୪୪୭'
    },
    officer: {
      title: 'ଓଡ଼ିଶା ଜିଲ୍ଲା କୃଷି ଅଧିକାରୀ କମାଣ୍ଡ ସେଣ୍ଟର',
      subtitle: 'ସମସ୍ତ ବ୍ଲକର ବିପଦ ସ୍ଥିତି, ଜନସମ୍ପର୍କ ଏବଂ ରିଲିଫ୍ ପରିଚାଳନା',
      districtVulnerability: 'ଜିଲ୍ଲାର ଫସଲ ସମ୍ବେଦନଶୀଳତା ହିଟମ୍ୟାପ୍',
      sendAlertBlast: 'ଜରୁରୀ ଗଣ ବାର୍ତ୍ତା ପଠାନ୍ତୁ (Broadcast)',
      evacuationStatus: 'ଆଶ୍ରୟସ୍ଥଳୀ ଓ ରିଲିଫ୍ ସ୍ଥିତି'
    }
  },
  hi: {
    appName: 'कृषि रक्षा',
    appSubtitle: 'ओडिशा किसानों हेतु स्वचालित मौसम चेतावनी एवं त्वरित कार्रवाई प्रणाली',
    common: {
      panIndia: 'अखिल भारतीय',
      standardCultivar: 'मानक पारंपरिक किस्म',
      highRisk: 'उच्च जोखिम',
      moderateRisk: 'मध्यम जोखिम',
      lowRisk: 'कम / सुरक्षित',
      criticalRisk: 'अति गंभीर जोखिम',
      active: 'सक्रिय',
      verified: 'सत्यापित',
      acres: 'एकड़'
    },
    nav: {
      dashboard: '🌾 मेरा खेत और फसल',
      inputs: '📝 खेत एवं फसल इनपुट (Inputs)',
      advisory: '💡 क्या करें? (Action Guide)',
      weather: '⛈️ मौसम एवं चक्रवात अलर्ट',
      comms: '📞 वॉइस कॉल व SMS संदेश',
      sensors: '💧 जल स्तर एवं सेंसर गेज',
      recovery: '🌱 फसल बीमा व राहत दावा',
      officer: '🏛️ कृषि अधिकारी पोर्टल',
      quickMenu: 'मुख्य मेनू',
      helpline: 'किसान हेल्पलाइन 1551',
      helplineSub: '24 घंटे निशुल्क किसान आपदा सलाह के लिए कॉल करें',
      callNow: 'कॉल करें (1551)'
    },
    dashboard: {
      liveSync: 'मौसम उपग्रह सिंक (Live)',
      automatedForecastFor: 'स्वचालित पूर्वानुमान:',
      listenVoiceSummary: '🔊 सारांश सुनें',
      stopVoice: '⏹️ रोकें',
      farmDetails: 'किसान एवं खेत विवरण',
      editInputsBtn: '✏️ खेत इनपुट बदलें (Edit)',
      cropVariety: 'फसल व किस्म',
      growthStage: 'वृद्धि अवस्था',
      areaTopography: 'रकबा व स्थलाकृति',
      vulnerability: 'बाढ़ संवेदनशीलता',
      riskScoreTitle: 'खेत का कुल आपदा जोखिम स्कोर',
      weightedCalculation: 'वैज्ञानिक जोखिम मूल्यांकन',
      weatherSeverityWeight: 'मौसम की तीव्रता (40% भार):',
      floodProbWeight: 'क्षेत्रीय जलभराव/बाढ़ संभावना (25% भार):',
      topographyWeight: 'भूमि की स्थलाकृति व ऊंचाई (20% भार):',
      cropSensitivityWeight: 'फसल अवस्था संवेदनशीलता (15% भार):',
      keyDrivers: 'जोखिम के मुख्य कारक:',
      actionGuideCard: 'तत्काल क्या करें? (Action Guide)',
      actionGuideDesc: 'कटाई, जल निकासी नाली और फसल सुरक्षा हेतु चरणबद्ध निर्देश।',
      weatherRadarCard: 'मौसम एवं रडार ग्राफ',
      weatherRadarDesc: '24 घंटे की वर्षा, हवा की गति और चक्रवात दबाव वक्र।',
      commsCard: 'वॉइस कॉल एवं SMS',
      commsDesc: 'सामान्य फीचर फोन हेतु हिंदी/ओड़िया SMS व IVR कॉल सिमुलेशन।',
      quickInputsTitle: 'किसान फसल इनपुट पैनल',
      quickInputsDesc: 'अपनी फसल, भूमि प्रकार व अवस्था को अपडेट कर तुरंत सटीक सलाह देखें।'
    },
    inputsForm: {
      title: 'किसान एवं खेत इनपुट विवरण (Farm Inputs)',
      subtitle: 'अपने राज्य, जिले, फसल एवं भूमि प्रकार के अनुसार सटीक स्वचालित सलाह प्राप्त करें',
      quickPresets: 'त्वरित चयन (Quick Presets):',
      farmerName: 'किसान का पूरा नाम',
      mobileNumber: 'मोबाइल नंबर (SMS/अलर्ट हेतु)',
      state: 'राज्य (State)',
      district: 'ज़िला (District)',
      block: 'ब्लॉक / प्रखण्ड',
      village: 'गांव का नाम',
      landArea: 'कुल भूमि रकबा (एकड़)',
      cropType: 'फसल का प्रकार',
      cropVariety: 'फसल की किस्म (Variety)',
      growthStage: 'फसल की वर्तमान अवस्था',
      topography: 'भूमि प्रकार / ऊंचाई',
      soilType: 'मिट्टी की बनावट',
      vulnerabilityLevel: 'बाढ़ / जलभराव जोखिम स्तर',
      saveBtn: '✓ विवरण सहेजें एवं जोखिम पुनः गणना करें',
      saving: 'सहेजा जा रहा है...',
      savedToast: '✓ फसल व खेत इनपुट सफलतापूर्वक अपडेट हुए!',
      resetBtn: 'रीसेट करें (Reset)',
      paddy: 'धान (Paddy)',
      vegetables: 'सब्जियां (Vegetables)',
      pulses: 'दलहन (Pulses)',
      mustard: 'सरसों (Mustard)',
      groundnut: 'मूंगफली (Groundnut)',
      sugarcane: 'गन्ना (Sugarcane)',
      jute: 'पटसन / जूट (Jute)',
      betelVine: 'पान बरेजा (Betel Vine)',
      millets: 'मडुआ / मिलेट्स (Millets)',
      seedling: 'अंकुरण / पौध अवस्था (Seedling)',
      vegetative: 'वानस्पतिक वृद्धि अवस्था (Vegetative)',
      flowering: 'फूल / बाली अवस्था (Flowering)',
      mature: 'परिपक्व / कटाई योग्य (Mature)',
      harvested: 'कटाई संपन्न (Harvested)',
      lowLying: 'निचली / बाढ़ प्रवण भूमि (Low-lying)',
      mediumLand: 'मध्यम भूमि (Medium Land)',
      upland: 'ऊंची भूमि (Upland)',
      highRisk: 'अति उच्च जोखिम (High Risk)',
      mediumRisk: 'मध्यम जोखिम (Medium Risk)',
      lowRisk: 'कम जोखिम (Low Risk)'
    },
    weather: {
      title: 'अखिल भारतीय मौसम एवं आपदा चेतावनी केंद्र',
      subtitle: 'भारत मौसम विज्ञान विभाग (IMD) एवं स्वचालित संख्यात्मक मॉडल पर आधारित',
      selectState: 'राज्य चुनें:',
      selectDistrict: 'ज़िला चुनें:',
      refreshBtn: 'ताज़ा करें',
      rainfall24h: '24 घंटे की वर्षा',
      windSpeed: 'हवा की गति',
      windGust: 'हवा के झोंके (Gust)',
      floodRisk: 'जलभराव का जोखिम',
      temperature: 'तापमान',
      humidity: 'आर्द्रता',
      pressure: 'वायुमंडलीय दबाव',
      timelineTitle: '12 घंटे की वर्षा व हवा का पूर्वानुमान चार्ट',
      radarTitle: 'मौसम डॉपलर रडार एवं चक्रवात पथ',
      advisoryWarning: 'किसानों के लिए आवश्यक चेतावनी'
    },
    advisory: {
      title: 'स्मार्ट कृषि सलाह एवं चरणबद्ध कार्य योजना',
      subtitle: 'आपकी फसल, खेत की ऊंचाई व मौसम के अनुसार सटीक कदम',
      beforeDisaster: 'आपदा पूर्व (0-24 घंटे)',
      duringDisaster: 'आपदा के दौरान',
      afterDisaster: 'आपदा उपरांत फसल रिकवरी',
      aiGenerateBtn: '✨ AI स्वचालित विस्तृत सलाह तैयार करें',
      generating: 'AI विश्लेषण जारी है...',
      listenAudio: '🔊 संपूर्ण निर्देश सुनें',
      stopAudio: '⏹️ बंद करें',
      completed: 'संपन्न',
      tasksDone: 'कार्य पूर्ण हुए'
    },
    comms: {
      title: 'ग्रामीण किसान संचार प्रणाली (SMS & IVR)',
      subtitle: 'बिना इंटरनेट वाले सामान्य 2G मोबाइल हेतु स्वचालित वॉयस कॉल व SMS',
      smsTab: '📱 2G SMS संदेश सिमुलेटर',
      ivrTab: '📞 टोल-फ्री IVR वॉयस कॉल',
      smsSimulation: 'मोबाइल स्क्रीन SMS दृश्य',
      sendSmsBtn: 'किसान को SMS भेजें',
      startIvrBtn: '📞 कॉल शुरू करें (Start Call)',
      endCallBtn: 'कॉल समाप्त करें (End Call)',
      keypadTitle: 'कॉल विकल्प बटन दबाएं'
    },
    sensors: {
      title: 'खेत जल स्तर एवं IoT सेंसर टेलीमेट्री',
      subtitle: 'निचले खेतों में जल स्तर की रियल-टाइम निगरानी एवं गेट नियंत्रण',
      currentWaterLevel: 'वर्तमान जल स्तर',
      threshold: 'खतरा सीमा (20 सेमी)',
      sliderLabel: 'जल स्तर परीक्षण स्लाइडर (Simulate Water Level):',
      sluiceGate: 'जल निकासी गेट (Sluice Gate)',
      openGate: 'गेट खोलें (Open Gate)',
      closeGate: 'गेट बंद करें (Close Gate)'
    },
    recovery: {
      title: 'फसल क्षति दावा एवं राहत पोर्टल',
      subtitle: 'प्रधानमंत्री फसल बीमा योजना (PMFBY) 72 घंटे के भीतर सूचना',
      pmfbyClaim: '72 घंटे के भीतर PMFBY दावा पंजीकरण',
      lossEstimator: 'संभावित क्षति कैलकुलेटर',
      submitClaim: 'दावा प्रस्तुत करें',
      surveyHelpline: 'फसल सर्वे हेल्पलाइन: 14447'
    },
    officer: {
      title: 'ओडिशा जिला कृषि अधिकारी कमांड सेंटर',
      subtitle: 'समस्त ब्लॉकों की फसल जोखिम स्थिति व आपातकालीन राहत समन्वय',
      districtVulnerability: 'जिले का फसल संवेदनशीलता हीटमैप',
      sendAlertBlast: 'आपातकालीन बल्क अलर्ट भेजें',
      evacuationStatus: 'आश्रय स्थल एवं राहत वितरण'
    }
  },
  en: {
    appName: 'KrushiRaksha',
    appSubtitle: 'Automated Odisha Weather Intelligence & Hyperlocal Agro Action',
    common: {
      panIndia: 'Pan-India',
      standardCultivar: 'Standard Cultivar',
      highRisk: 'High Risk',
      moderateRisk: 'Moderate Risk',
      lowRisk: 'Low Risk',
      criticalRisk: 'Critical Risk',
      active: 'Active',
      verified: 'Verified',
      acres: 'Acres'
    },
    nav: {
      dashboard: '🌾 My Farm Status',
      inputs: '📝 Farm & Crop Inputs',
      advisory: '💡 What Should I Do?',
      weather: '⛈️ Weather Alert',
      comms: '📞 Voice Call & SMS',
      sensors: '💧 Water & Rain Level',
      recovery: '🌱 Crop Help & Claim',
      officer: '🏛️ Officer Portal',
      quickMenu: 'Quick Menu',
      helpline: 'Kisan Helpline 1551',
      helplineSub: 'Free 24/7 farmer disaster advice line',
      callNow: 'Call Toll-Free (1551)'
    },
    dashboard: {
      liveSync: 'Live IMD Sync',
      automatedForecastFor: 'Automated Forecast for',
      listenVoiceSummary: '🔊 Listen Voice Summary',
      stopVoice: '⏹️ Stop Audio',
      farmDetails: 'Farmer Profile & Field Inputs',
      editInputsBtn: '✏️ Edit Farm Details & Inputs',
      cropVariety: 'Crop & Variety',
      growthStage: 'Growth Stage',
      areaTopography: 'Area & Topography',
      vulnerability: 'Field Vulnerability',
      riskScoreTitle: 'Hyperlocal Farm Risk Assessment',
      weightedCalculation: 'Weighted Algorithmic Calculation',
      weatherSeverityWeight: 'Weather Severity (40% Weight):',
      floodProbWeight: 'Regional Flood Probability (25% Weight):',
      topographyWeight: 'Field Topography & Elevation (20% Weight):',
      cropSensitivityWeight: 'Crop Stage Sensitivity (15% Weight):',
      keyDrivers: 'Key Drivers Behind This Assessment:',
      actionGuideCard: 'Action Guide',
      actionGuideDesc: 'Step-by-step instructions for harvest, drainage trenching, and crop protection.',
      weatherRadarCard: 'Weather & Radar',
      weatherRadarDesc: '24-hour rainfall timeline, wind gusts, and barometric pressure curves.',
      commsCard: 'Voice Call & SMS',
      commsDesc: 'Automated 2G feature phone SMS and interactive IVR voice call simulation.',
      quickInputsTitle: 'Farm Inputs & Field Profile Panel',
      quickInputsDesc: 'Update your crop, growth stage, topography, and district for real-time risk recalculation.'
    },
    inputsForm: {
      title: 'Farm Inputs & Field Profile',
      subtitle: 'Customize your state, district, crop growth stage, and land elevation for tailored AI advisories',
      quickPresets: 'Quick Farmer Presets:',
      farmerName: 'Farmer Full Name',
      mobileNumber: 'Mobile Phone (for SMS/IVR)',
      state: 'State',
      district: 'District',
      block: 'Block / Tehsil',
      village: 'Village Name',
      landArea: 'Land Area (Acres)',
      cropType: 'Crop Type',
      cropVariety: 'Crop Variety / Cultivar',
      growthStage: 'Crop Growth Stage',
      topography: 'Topography / Elevation',
      soilType: 'Soil Texture',
      vulnerabilityLevel: 'Flood Inundation Risk',
      saveBtn: '✓ Save & Recalculate Farm Risk',
      saving: 'Saving...',
      savedToast: '✓ Farm profile & inputs updated successfully!',
      resetBtn: 'Reset to Default',
      paddy: 'Paddy / Rice',
      vegetables: 'Vegetables',
      pulses: 'Pulses (Blackgram/Greengram)',
      mustard: 'Mustard / Oilseeds',
      groundnut: 'Groundnut',
      sugarcane: 'Sugarcane',
      jute: 'Jute',
      betelVine: 'Betel Vine (Paan Baraja)',
      millets: 'Millets (Ragi)',
      seedling: 'Seedling / Nursery',
      vegetative: 'Vegetative Growth',
      flowering: 'Flowering / Booting',
      mature: 'Mature / Ready to Harvest',
      harvested: 'Harvested / Storage',
      lowLying: 'Low-lying / Coastal Flood Basin',
      mediumLand: 'Medium Land',
      upland: 'Upland / Well-drained',
      highRisk: 'High Vulnerability',
      mediumRisk: 'Medium Vulnerability',
      lowRisk: 'Low Vulnerability'
    },
    weather: {
      title: 'Pan-India Weather & Agro-Meteorological Intelligence',
      subtitle: 'Real-time IMD numerical forecast integration across Indian states and districts',
      selectState: 'Select State:',
      selectDistrict: 'Select District:',
      refreshBtn: 'Refresh Weather',
      rainfall24h: '24h Rainfall',
      windSpeed: 'Sustained Wind',
      windGust: 'Peak Wind Gust',
      floodRisk: 'Flood Inundation Risk',
      temperature: 'Temperature',
      humidity: 'Humidity',
      pressure: 'Surface Pressure',
      timelineTitle: '12-Hour Precipitation & Wind Gust Timeline',
      radarTitle: 'Doppler Radar & Storm Center Projection',
      advisoryWarning: 'Urgent Weather Warning for Farmers'
    },
    advisory: {
      title: 'AI Agrometeorological Advisory & Action Plan',
      subtitle: 'Hyperlocal actionable agronomic guidance customized to your crop, stage, and district',
      beforeDisaster: 'Before Cyclone (0-24h)',
      duringDisaster: 'During Landfall',
      afterDisaster: 'Post-Disaster Recovery',
      aiGenerateBtn: '✨ Generate Custom AI Advisory',
      generating: 'AI is Analyzing Farm Risk...',
      listenAudio: '🔊 Listen Complete Audio Advisory',
      stopAudio: '⏹️ Stop Audio',
      completed: 'Completed',
      tasksDone: 'tasks completed'
    },
    comms: {
      title: 'Rural Farmer Communication Engine (SMS & IVR)',
      subtitle: 'Last-mile alert delivery to basic 2G feature phones without requiring internet',
      smsTab: '📱 2G Regional SMS Simulation',
      ivrTab: '📞 Toll-Free Interactive IVR Call',
      smsSimulation: 'Basic 2G Phone Display',
      sendSmsBtn: 'Send SMS to Farmer Phone',
      startIvrBtn: '📞 Place Automated Voice Call',
      endCallBtn: 'Hang Up Call',
      keypadTitle: 'Interactive IVR Keypad'
    },
    sensors: {
      title: 'Field Inundation & IoT Sensor Telemetry',
      subtitle: 'Real-time ultrasonic water level monitoring and remote sluice gate management',
      currentWaterLevel: 'Current Field Water Level',
      threshold: 'Critical Threshold (20 cm)',
      sliderLabel: 'Interactive Sensor Water Level Simulator:',
      sluiceGate: 'Drainage Sluice Gate Control',
      openGate: 'Open Sluice Gate',
      closeGate: 'Close Sluice Gate'
    },
    recovery: {
      title: 'Crop Relief & Insurance Claim Acceleration',
      subtitle: 'Pradhan Mantri Fasal Bima Yojana (PMFBY) 72-hour fast-track loss reporting',
      pmfbyClaim: '72-Hour PMFBY Claim Submission',
      lossEstimator: 'Estimated Loss Assessment Calculator',
      submitClaim: 'Submit Crop Loss Claim',
      surveyHelpline: 'Government Loss Survey Helpline: 14447'
    },
    officer: {
      title: 'Odisha District Agricultural Officer Command Dashboard',
      subtitle: 'Real-time multi-block vulnerability monitoring, automated broadcasting & relief coordination',
      districtVulnerability: 'District Crop Vulnerability Heatmap',
      sendAlertBlast: 'Dispatch Emergency Voice & SMS Blast',
      evacuationStatus: 'Relief Centers & Evacuation Readiness'
    }
  }
};
