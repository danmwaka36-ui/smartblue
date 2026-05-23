// ========================================
// 🌊 BLUE ECONOMY INTELLIGENCE ENGINE v2
// Coastal + Carbon + Mangroves + Pollution + GIS + AI
// ========================================

import { db } from "./firebase.js";
import { collection, onSnapshot } from "https://www.gstatic.com/firebasejs/12.13.0/firebase-firestore.js";

// ========================================
// 🧠 STATE
// ========================================

const BlueState = {

  coastalPoints: [],
  mangroves: [],
  pollutionZones: [],

  carbonIndex: 0,
  blueEconomyScore: 0,

  riskZones: {
    LOW: [],
    MEDIUM: [],
    HIGH: [],
    CRITICAL: []
  }

};

// ========================================
// 🌿 MANGROVE CARBON MODEL (IMPROVED)
// ========================================

function calculateCarbon(m) {

  const density = m.density || 0;      // trees per m²
  const health = m.health || 0;        // 0–100
  const area = m.area || 0;            // hectares
  const speciesFactor = m.species_value || 1;

  // improved carbon proxy (hectare-based scaling)
  const carbon =
    (density * 0.3 +
     health * 0.5 +
     speciesFactor * 0.2) * area * 10;

  return Math.max(0, carbon);

}

// ========================================
// 🌊 COASTAL RISK ENGINE
// ========================================

function coastalRisk(p) {

  let risk = 0;

  risk += (p.pollution_level || 0) * 0.4;
  risk += (p.erosion_level || 0) * 0.3;
  risk += (p.plastic_density || 0) * 0.2;

  if (p.near_settlement) risk += 10;

  if (risk >= 75) return "CRITICAL";
  if (risk >= 50) return "HIGH";
  if (risk >= 25) return "MEDIUM";

  return "LOW";

}

// ========================================
// 🌍 BLUE ECONOMY INDEX (COUNTY METRIC)
// ========================================

function calculateBlueIndex(data) {

  if (!data.length) return 0;

  const totalCarbon = data.reduce((sum, d) => sum + (d.carbon || 0), 0);

  const avgPollution =
    data.reduce((sum, d) => sum + (d.pollution_level || 0), 0) /
    data.length;

  const avgErosion =
    data.reduce((sum, d) => sum + (d.erosion_level || 0), 0) /
    data.length;

  // weighted county score model
  const score =
    (totalCarbon * 0.7) -
    (avgPollution * 0.2) -
    (avgErosion * 0.1);

  return Math.max(0, score);

}

// ========================================
// 🧪 PROCESS DATA PIPELINE
// ========================================

function processData(points) {

  return points.map(p => {

    const carbon = calculateCarbon(p);
    const risk = coastalRisk(p);

    return { ...p, carbon, risk };

  });

}

// ========================================
// 🗺 GIS INTEGRATION HOOK
// ========================================

function pushToGIS(data) {

  if (!window.SmartCityMap) return;

  data.forEach(p => {

    window.SmartCityMap.addMarker("coastal", {

      lat: p.lat,
      lng: p.lng,

      risk: p.risk,
      carbon: p.carbon,
      erosion: p.erosion_level

    });

  });

}

// ========================================
// 🚨 RISK ZONE CLASSIFICATION
// ========================================

function classifyZones(data) {

  const zones = {

    LOW: [],
    MEDIUM: [],
    HIGH: [],
    CRITICAL: []

  };

  data.forEach(p => {

    const r = p.risk;

    if (!zones[r]) zones[r] = [];

    zones[r].push(p);

  });

  return zones;

}

// ========================================
// 🤖 AI FEEDBACK LOOP
// ========================================

function updateAI(zones) {

  const criticalCount = zones.CRITICAL?.length || 0;
  const highCount = zones.HIGH?.length || 0;

  const riskScore = (criticalCount * 5) + (highCount * 2);

  if (window.SmartBlueAI?.calculateAIRisk) {
    window.SmartBlueAI.calculateAIRisk(riskScore);
  }

}

// ========================================
// 🚨 ALERT GENERATION
// ========================================

function generateAlerts(zones) {

  const alerts = [];

  zones.CRITICAL?.forEach(z => {

    alerts.push({

      type: "COASTAL_RISK",
      severity: "HIGH",
      message: `Critical coastal degradation in ${z.zone || "unknown area"}`

    });

  });

  if (window.SmartBlueApp?.state) {
    window.SmartBlueApp.state.blueAlerts = alerts;
  }

  return alerts;

}

// ========================================
// 📡 FIREBASE STREAM
// ========================================

function initBlueEconomy() {

  onSnapshot(collection(db, "coastal_data"), (snap) => {

    const raw = [];

    snap.forEach(doc => raw.push(doc.data()));

    // STEP 1: process
    const processed = processData(raw);

    // STEP 2: classify risk
    const zones = classifyZones(processed);

    // STEP 3: compute metrics
    const carbonTotal = processed.reduce((s, p) => s + p.carbon, 0);

    const index = calculateBlueIndex(processed);

    // STATE UPDATE
    BlueState.coastalPoints = processed;
    BlueState.riskZones = zones;
    BlueState.carbonIndex = carbonTotal;
    BlueState.blueEconomyScore = index;

    // STEP 4: GIS VISUALIZATION
    pushToGIS(processed);

    // STEP 5: AI LOOP
    updateAI(zones);

    // STEP 6: ALERT SYSTEM
    generateAlerts(zones);

    // UI updates
    updateUI("carbonIndex", carbonTotal.toFixed(2));
    updateUI("blueScore", index.toFixed(2));

    console.log("🌊 Blue Economy v2 Updated:", BlueState);

  });

}

// ========================================
// 🔄 UI HELPER
// ========================================

function updateUI(id, value) {

  const el = document.getElementById(id);
  if (el) el.innerText = value;

}

// ========================================
// 🌐 EXPORT
// ========================================

window.BlueEconomy = {

  init: initBlueEconomy,
  state: BlueState

};