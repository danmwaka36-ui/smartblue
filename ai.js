// ========================================
// 🧠 SMARTBLUE AI INTELLIGENCE ENGINE v2
// Unified Municipal Decision System
// ========================================

const AIState = {

  risks: {
    alert: 0,
    flood: 0,
    waste: 0,
    system: 100
  },

  labels: {
    alert: "LOW",
    flood: "LOW",
    waste: "LOW",
    system: "GOOD"
  },

  lastUpdate: null,

  summary: {}

};

// ========================================
// 📊 RISK NORMALIZER (0–100 SCALE)
// ========================================

function normalize(value, max) {
  return Math.min(100, (value / max) * 100);
}

// ========================================
// 🚨 ALERT RISK ENGINE
// ========================================

export function calculateAIRisk(alertCount = 0) {

  const score = normalize(alertCount, 15);

  AIState.risks.alert = score;

  AIState.labels.alert =
    score > 70 ? "HIGH" :
    score > 40 ? "MEDIUM" : "LOW";

  return runUnifiedEvaluation();

}

// ========================================
// 🌊 DRAINAGE RISK ENGINE
// ========================================

export function analyzeDrainageRisk(sensorData = []) {

  let high = 0;

  sensorData.forEach(d => {
    if ((d.water_level || 0) > 80) high++;
  });

  const score = normalize(high, 10);

  AIState.risks.flood = score;

  AIState.labels.flood =
    score > 70 ? "HIGH" :
    score > 40 ? "MEDIUM" : "LOW";

  return runUnifiedEvaluation();

}

// ========================================
// ♻ WASTE RISK ENGINE
// ========================================

export function analyzeWasteRisk(wasteData = []) {

  let overflow = 0;

  wasteData.forEach(w => {
    if ((w.fill_level || 0) > 85) overflow++;
  });

  const score = normalize(overflow, 8);

  AIState.risks.waste = score;

  AIState.labels.waste =
    score > 70 ? "HIGH" :
    score > 40 ? "MEDIUM" : "LOW";

  return runUnifiedEvaluation();

}

// ========================================
// 🧠 SYSTEM HEALTH (CROSS-INTELLIGENCE)
// ========================================

export function calculateSystemHealth(state = {}) {

  let base = 100;

  // penalize based on ALL systems
  base -= AIState.risks.alert * 0.3;
  base -= AIState.risks.flood * 0.4;
  base -= AIState.risks.waste * 0.3;

  AIState.risks.system = base;

  AIState.labels.system =
    base > 75 ? "GOOD" :
    base > 50 ? "WARNING" : "CRITICAL";

  return runUnifiedEvaluation();

}

// ========================================
// 🧠 MASTER INTELLIGENCE FUSION ENGINE
// ========================================

function runUnifiedEvaluation() {

  const floodWeight = 0.4;
  const wasteWeight = 0.35;
  const alertWeight = 0.25;

  const globalRisk =
    AIState.risks.flood * floodWeight +
    AIState.risks.waste * wasteWeight +
    AIState.risks.alert * alertWeight;

  AIState.summary = {

    globalRisk: globalRisk.toFixed(2),
    systemStatus: AIState.labels.system,
    floodStatus: AIState.labels.flood,
    wasteStatus: AIState.labels.waste,
    alertStatus: AIState.labels.alert

  };

  AIState.lastUpdate = new Date();

  updateDashboard();

  return AIState.summary;

}

// ========================================
// 🖥️ DASHBOARD UPDATER (SINGLE SOURCE)
// ========================================

function updateDashboard() {

  const map = {
    aiRisk: AIState.summary.globalRisk,
    floodRisk: AIState.labels.flood,
    wasteRisk: AIState.labels.waste,
    systemHealth: AIState.labels.system
  };

  Object.entries(map).forEach(([id, value]) => {

    const el = document.getElementById(id);
    if (el) el.innerText = value;

  });

}

// ========================================
// 🌐 EXPORT ENGINE
// ========================================

window.SmartBlueAI = {

  state: AIState,
  calculateAIRisk,
  analyzeDrainageRisk,
  analyzeWasteRisk,
  calculateSystemHealth

};

console.log("🧠 SmartBlue AI v2 Unified Engine Online");