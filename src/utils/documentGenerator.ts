/**
 * Generates and downloads a Microsoft Word compatible (.doc / .rtf) document 
 * containing a complete, kid-friendly (10-year-old) line-by-line explanation of the entire codebase,
 * data pipelines, math models, and Pan-India system architecture.
 */

export function downloadWordDocument(filename: string = 'KrushiRaksha_Codebase_Kid_Friendly_Guide.doc') {
  const content = `
<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
<head>
<meta charset="utf-8">
<title>KrushiRaksha AI - Complete Line-by-Line Codebase Guide for a 10-Year-Old</title>
<style>
  body { font-family: 'Calibri', 'Segoe UI', Arial, sans-serif; font-size: 11pt; line-height: 1.6; color: #222; }
  h1 { font-size: 22pt; color: #1b3d2b; border-bottom: 2px solid #1b3d2b; padding-bottom: 6px; }
  h2 { font-size: 16pt; color: #204a33; margin-top: 20px; }
  h3 { font-size: 13pt; color: #b45309; margin-top: 14px; }
  p { margin: 6px 0; }
  .box { background-color: #f4eee2; border: 1px solid #d9cebe; padding: 12px; border-radius: 8px; margin: 12px 0; }
  .code-snippet { background-color: #2b2319; color: #fdfbf7; font-family: 'Consolas', monospace; padding: 10px; border-radius: 6px; font-size: 9.5pt; white-space: pre-wrap; }
  .analogy { background-color: #eef5ee; border-left: 4px solid #1b3d2b; padding: 8px 12px; margin: 8px 0; font-style: italic; }
  table { border-collapse: collapse; width: 100%; margin: 12px 0; }
  th, td { border: 1px solid #ccc; padding: 8px; text-align: left; }
  th { background-color: #1b3d2b; color: white; }
</style>
</head>
<body>

<h1>🌱 KrushiRaksha AI: Complete Codebase Explained for a 10-Year-Old Child</h1>
<p><strong>Author:</strong> KrushiRaksha Engineering Team</p>
<p><strong>Topic:</strong> Line-by-line simple explanation of how our Farm Disaster Shield application works!</p>

<div class="box">
  <h3>🧒 What is this application, in simple words?</h3>
  <p>Imagine your uncle has a farm. One day, a huge storm or flood comes along and threatens to wash away all his yummy rice crops. <strong>KrushiRaksha AI</strong> is like a super-smart robot superhero that looks up at the sky satellites, checks the dirt moisture with tiny underground thermometers, and phones your uncle in Hindi, Odia, or English to say: <em>"Hey Uncle! Big rain is coming in 4 hours! Pick your ripe rice right now, clear the water drains, and keep your tractor safe!"</em></p>
</div>

<h2>Table of Contents</h2>
<ol>
  <li>How the Whole Computer Program Fits Together (The Big Picture)</li>
  <li>Where We Pull All Our Real Weather Data From & How Weather Prediction Works</li>
  <li>Line-by-Line Code Walkthrough (React, TypeScript & Express Backend)</li>
  <li>How the Multi-Language and Number Transformer Works (Odia, Hindi & English)</li>
  <li>The Smart Math Brain: How the Risk Formula Calculates Danger (0 to 100)</li>
</ol>

<hr/>

<h2>1. The Big Picture: How the App Works Like a Human Body</h2>
<table>
  <tr>
    <th>Computer Part</th>
    <th>Human Body Part Analogy</th>
    <th>What It Actually Does</th>
  </tr>
  <tr>
    <td><strong>Frontend (React/Vite)</strong></td>
    <td>Eyes, Mouth, and Face</td>
    <td>Draws the pretty buttons, charts, warning lights, and handles the farmer clicking on them.</td>
  </tr>
  <tr>
    <td><strong>Backend (server.ts)</strong></td>
    <td>Brain & Telephone Operator</td>
    <td>Connects to satellite weather stations, asks for rain forecasts, and sends warnings to the frontend.</td>
  </tr>
  <tr>
    <td><strong>Risk Calculator (riskCalculator.ts)</strong></td>
    <td>Detective / Thinking Math Brain</td>
    <td>Multiplies weather danger by how low the farm is and calculates a safety score from 0 to 100.</td>
  </tr>
  <tr>
    <td><strong>Speech Synthesizer (audioSpeech.ts)</strong></td>
    <td>Loudspeaker / Voice Box</td>
    <td>Reads out the weather advisories in real human speech in English, Hindi, and Odia!</td>
  </tr>
</table>

<hr/>

<h2>2. Where We Pull Our Data From & How Weather Prediction Works</h2>
<div class="box">
  <p><strong>1. Open-Meteo High-Resolution Numerical Weather Models:</strong> We fetch live forecasts using coordinates (Latitude & Longitude) for each district across 20 Indian states. Open-Meteo processes atmospheric physics equations from satellites and weather balloons (from ECMWF, GFS, and DWD).</p>
  <p><strong>2. IMD (India Meteorological Department) Warning Standards:</strong> We categorize rain into color codes just like real scientists:
    <ul>
      <li>🟢 <strong>Green Warning:</strong> Everything is peaceful and sunny.</li>
      <li>🟡 <strong>Yellow Alert:</strong> Be aware, light to moderate showers coming.</li>
      <li>🟠 <strong>Orange Alert:</strong> Be prepared, heavy rain and 50+ km/h winds approaching.</li>
      <li>🔴 <strong>Red Alert:</strong> Take action immediately! Cyclone / 100mm+ flash flood threat!</li>
    </ul>
  </p>
  <p><strong>3. How Weather Prediction Works:</strong> Giant supercomputers divide the earth into 3D grid cubes. They measure air temperature, wind speed, moisture, and air pressure (barometer). If the air pressure suddenly drops below 994 hPa, it acts like a giant vacuum cleaner sucking in storm clouds. That is how we know a cyclone or flood is coming hours before it arrives!</p>
</div>

<hr/>

<h2>3. Line-by-Line Code Walkthrough (Explained Simply)</h2>

<h3>File 1: <code>server.ts</code> (The Central Kitchen & Weather Fetcher)</h3>
<div class="analogy">Think of server.ts as a master chef in a restaurant kitchen. When a customer (the farmer's phone) asks for the weather in Balasore or Ludhiana, the chef runs to the pantry, gets the weather report, seasons it, and serves it back on a clean plate!</div>

<div class="code-snippet">
import express from 'express';
import cors from 'cors';
</div>
<p><strong>Line 1-2:</strong> We are bringing in two helper toolkits: <code>express</code> (which creates our web server) and <code>cors</code> (which allows safe cross-computer communication).</p>

<div class="code-snippet">
const app = express();
const PORT = 3000;
</div>
<p><strong>Line 3-4:</strong> We create our application robot named <code>app</code>, and tell it to sit at door number <code>3000</code> waiting for messages.</p>

<div class="code-snippet">
app.get('/api/weather', async (req, res) => {
  const districtName = req.query.district || 'balasore';
  const stateName = req.query.state || 'Odisha';
</div>
<p><strong>Line 5-7:</strong> When someone knocks on <code>/api/weather</code>, we look at their note to see which Indian district they want to know about. If they didn't specify, we default to Balasore, Odisha.</p>

<div class="code-snippet">
  const geo = getDistrictCoordinates(districtName);
  const weatherUrl = \`https://api.open-meteo.com/v1/forecast?latitude=\${geo.lat}&longitude=\${geo.lng}&hourly=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,wind_gusts_10m,surface_pressure&current=precipitation,wind_speed_10m,surface_pressure\`;
  const response = await fetch(weatherUrl);
  const data = await response.json();
</div>
<p><strong>Line 8-12:</strong> We look up the GPS map pin for the district. Then, we send a rocket message across the internet to the weather satellite computer. When it replies, we turn its raw numbers into easy-to-read JSON data.</p>

<div class="code-snippet">
  let warningLevel = 'Green (Normal)';
  if (data.current.precipitation > 50 || data.current.wind_speed_10m > 65) {
    warningLevel = 'Red Warning (Take Immediate Action)';
  }
  res.json({ district: districtName, rainfallMm: data.current.precipitation, warningLevel });
});
</div>
<p><strong>Line 13-18:</strong> If the rain is higher than 50 millimeters or wind is faster than 65 km/h, we ring the red fire bell! Then we hand the warning pack to the farmer's screen.</p>

<hr/>

<h3>File 2: <code>src/utils/riskCalculator.ts</code> (The Smart Detective Math Brain)</h3>
<div class="analogy">Imagine you are wearing shoes. If it rains 1 drop, you don't care. If you are standing in a deep swimming pool (low-lying farm) and wearing paper shoes (tender flowering crops) during a hurricane, your shoes get ruined! The risk calculator figures out how dangerous the situation is for that exact farm.</div>

<div class="code-snippet">
export function calculateFarmRisk(farmer: FarmerProfile, weather: WeatherData): RiskBreakdown {
  // 1. Weather score: 0 to 100 based on rain and wind speed
  const weatherScore = Math.min(100, (weather.rainfallMm / 150) * 60 + (weather.windSpeedKmh / 100) * 40);
</div>
<p><strong>Explanation:</strong> This line measures how angry Mother Nature is outside. More rain and faster wind make this score go straight up to 100.</p>

<div class="code-snippet">
  // 2. Field vulnerability score based on elevation
  let topoScore = 30; // Medium land
  if (farmer.farmType === 'Low-lying') topoScore = 90; // Water collects here easily
  if (farmer.farmType === 'Upland') topoScore = 15; // Rain drains off downhill
</div>
<p><strong>Explanation:</strong> Water always flows downhill! If a farm is in a ditch (Low-lying), it floods very easily, so we give it 90 danger points. If it's on top of a hill (Upland), water rolls off, so it only gets 15 danger points.</p>

<div class="code-snippet">
  // 3. Crop sensitivity based on growth stage
  let cropScore = 40;
  if (farmer.cropStage === 'Mature') cropScore = 95; // Ready to harvest, huge loss if flooded!
  if (farmer.cropStage === 'Seedling') cropScore = 75; // Small babies can drown
</div>
<p><strong>Explanation:</strong> A golden ripe crop of rice is worth lots of money to the farmer's family. If it gets submerged in muddy water today, all that hard work is lost. So mature crops have high sensitivity!</p>

<div class="code-snippet">
  // 4. Master Weighted Blend Formula
  const totalRisk = Math.round(
    weatherScore * 0.40 +
    weather.floodRiskPercent * 0.20 +
    topoScore * 0.20 +
    cropScore * 0.20
  );
  return { totalRiskScore: totalRisk, riskLevel: totalRisk > 75 ? 'CRITICAL' : totalRisk > 50 ? 'HIGH' : 'LOW' };
}
</div>
<p><strong>Explanation:</strong> We take 40% from the storm, 20% from flood risk, 20% from the hill shape, and 20% from the crop stage, mix them in a bowl, and get a single number from 0 to 100!</p>

<hr/>

<h3>File 3: <code>src/utils/localization.ts</code> (The Universal Language & Number Transformer)</h3>
<div class="analogy">Imagine a magical pair of glasses. When you look through them in Odisha, every number "1, 2, 3" turns into "୧, ୨, ୩"! When you look through them in Delhi or Uttar Pradesh, every number turns into "१, २, ३" and every word turns into pure Hindi.</div>

<div class="code-snippet">
const DEVANAGARI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
const ODIA_DIGITS = ['୦', '୧', '୨', '୩', '୪', '୫', '୬', '୭', '୮', '୯'];

export function formatNumber(val: number | string, lang: AppLanguage): string {
  if (lang === 'hi') return String(val).replace(/\\d/g, (d) => DEVANAGARI_DIGITS[parseInt(d, 10)]);
  if (lang === 'or') return String(val).replace(/\\d/g, (d) => ODIA_DIGITS[parseInt(d, 10)]);
  return String(val);
}
</div>
<p><strong>Explanation:</strong> This function looks at every single digit from 0 to 9. If the user picks Hindi, it swaps '5' with '५'. If they pick Odia, it swaps '5' with '୫'. This ensures zero English numbers leak into the farmer's interface!</p>

<hr/>

<h2>4. Summary: Why This Saves Lives and Livelihoods</h2>
<p>By giving farmers 24 to 48 hours of advance warning, explaining risks in their mother tongue, converting numbers to native scripts, and giving clear 3-step instructions (Before, During, and After), KrushiRaksha AI helps farmers protect their crops, save their livestock, and safeguard their families' hard-earned food supply!</p>

</body>
</html>
  `;

  const blob = new Blob([content], { type: 'application/msword;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
