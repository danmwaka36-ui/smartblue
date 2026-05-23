// ========================================
// 🚰 SMARTDRAIN AI ENGINE (FLOOD PREDICTION)
// ========================================

import { db } from "./firebase.js";
import { collection, onSnapshot } from "https://www.gstatic.com/firebasejs/12.13.0/firebase-firestore.js";

// ========================================
// 🧠 STATE
// ========================================

const DrainState = {

  sensors: [],
  floodZones: [],
  riskMap: {}

};

// ========================================
// 🌊 FLOOD RISK SCORING ENGINE
// ========================================

function calculateFloodRisk(sensor) {

  const water = sensor.water_level || 0;
  const blockage = sensor.blockage || 0;

  let risk = 0;

  // water level impact
  if (water >= 90) risk += 100;
  else if (water >= 75) risk += 70;
  else if (water >= 50) risk += 40;
  else risk += 10;

  // blockage impact
  risk += blockage * 0.6;

  return Math.min(100, risk);

}

// ========================================
// 🧠 ZONE AGGREGATION MODEL
// ========================================

function computeZoneRisk(sensors) {

  const zones = {};

  sensors.forEach(s => {

    const zone = s.zone || "unknown";

    if (!zones[zone]) zones[zone] = [];

    zones[zone].push(s);

  });

  const results = Object.keys(zones).map(zone => {

    const list = zones[zone];

    const avgRisk = list.reduce((sum, s) => {

      return sum + calculateFloodRisk(s);

    }, 0) / list.length;

    return {

      zone,
      risk: Math.round(avgRisk),
      status:
        avgRisk > 75 ? "CRITICAL" :
        avgRisk > 50 ? "HIGH" :
        avgRisk > 25 ? "MEDIUM" : "LOW",

      sensors: list

    };

  });

  return results;

}

// ========================================
// 🚨 ALERT GENERATOR
// ========================================

function generateFloodAlerts(zones) {

  const alerts = [];

  zones.forEach(z => {

    if (z.status === "CRITICAL") {

      alerts.push({

        type: "FLOOD_WARNING",
        zone: z.zone,
        message: `Critical flood risk detected in ${z.zone}`,
        severity: "HIGH"

      });

    }

  });

  return alerts;

}

// ========================================
// 🗺 PUSH TO GIS (SMARTCITY MAP)
// ========================================

function pushToGIS(zones) {

  if (!window.SmartCityMap) return;

  zones.forEach(z => {

    if (!z.sensors) return;

    z.sensors.forEach(s => {

      window.SmartCityMap.addMarker("drain", {

        lat: s.lat,
        lng: s.lng,
        water_level: s.water_level,
        blockage: s.blockage,
        zone: z.zone,
        risk: z.status

      });

    });

  });

}

// ========================================
// 🤖 AI FEEDBACK LOOP
// ========================================

function updateAI(zones) {

  const critical = zones.filter(z => z.status === "CRITICAL").length;

  if (window.SmartBlueAI?.calculateAIRisk) {

    window.SmartBlueAI.calculateAIRisk(critical * 5);

  }

}

// ========================================
// 📡 FIRESTORE STREAM
// ========================================

function initSmartDrain() {

  onSnapshot(collection(db, "drain_data"), (snap) => {

    const sensors = [];

    snap.forEach(doc => sensors.push(doc.data()));

    DrainState.sensors = sensors;

    // STEP 1: Compute flood zones
    const zones = computeZoneRisk(sensors);

    DrainState.floodZones = zones;

    // STEP 2: Generate alerts
    const alerts = generateFloodAlerts(zones);

    DrainState.alerts = alerts;

    // STEP 3: GIS update
    pushToGIS(zones);

    // STEP 4: AI update
    updateAI(zones);

    console.log("🚰 SmartDrain Updated:", DrainState);

    // UI hooks (optional)
    updateUI("floodZones", zones.length);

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
// 🌐 EXPORT MODULE
// ========================================

window.SmartDrain = {

  init: initSmartDrain,
  state: DrainState

};