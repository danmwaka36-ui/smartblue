// ========================================
// ♻ SMARTBLUE SMARTBINS ENGINE
// Circular Economy Collection System
// ========================================

// Firebase (read-only stream)
import { db } from "./firebase.js";

import {
  collection,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/12.13.0/firebase-firestore.js";

// AI Layer (optional integration)
import {
  analyzeWasteRisk
} from "./ai.js";

// ========================================
// 🧠 SMART BIN STATE ENGINE
// ========================================

const SmartBinsState = {

  bins: [],
  hotspots: [],
  overflowZones: [],

  totalBins: 0,
  criticalBins: 0,

  lastUpdate: null

};

// ========================================
// 📡 REAL-TIME BIN STREAM
// ========================================

function initSmartBinsStream() {

  onSnapshot(collection(db, "smart_bins"), (snap) => {

    const bins = [];

    let critical = 0;
    let hotspots = [];

    snap.forEach(doc => {

      const b = doc.data();
      bins.push(b);

      // ====================================
      // ♻ BIN STATUS LOGIC (REAL CONDITIONS)
      // ====================================

      const level = b.fill_level || 0;

      if (level >= 85) {
        critical++;
        hotspots.push(b);
      }

    });

    SmartBinsState.bins = bins;
    SmartBinsState.totalBins = snap.size;
    SmartBinsState.criticalBins = critical;
    SmartBinsState.hotspots = hotspots;

    SmartBinsState.lastUpdate = Date.now();

    // ====================================
    // 🧠 AI ANALYSIS HOOK
    // ====================================

    analyzeWasteRisk(bins);

    // ====================================
    // 🖥️ DASHBOARD UPDATES
    // ====================================

    updateUI("binCount", SmartBinsState.totalBins);
    updateUI("criticalBins", SmartBinsState.criticalBins);

    updateHotspotUI(hotspots);

    // ====================================
    // 🚛 ROUTING SIGNAL
    // ====================================

    generateCollectionPriority(hotspots);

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
// 🔥 HOTSPOT DISPLAY ENGINE
// ========================================

function updateHotspotUI(hotspots) {

  const container = document.getElementById("hotspotBox");

  if (!container) return;

  let html = "";

  hotspots.forEach(h => {

    html += `
      <div class="alert">
        🚨 Overflow Risk: ${h.location || "Unknown"} 
        | Fill: ${h.fill_level || 0}%
      </div>
    `;

  });

  container.innerHTML = html;

}

// ========================================
// 🚛 COLLECTION PRIORITY ENGINE
// ========================================

function generateCollectionPriority(hotspots) {

  const priorityRoutes = [];

  hotspots.forEach(h => {

    priorityRoutes.push({
      location: h.location,
      level: h.fill_level,
      priority: h.fill_level > 95 ? "URGENT" : "HIGH"
    });

  });

  window.SmartBins = {

    priorityRoutes,
    totalHotspots: hotspots.length

  };

}

// ========================================
// 🧠 PUBLIC API
// ========================================

window.SmartBinsEngine = {

  state: SmartBinsState,
  init: initSmartBinsStream

};

// ========================================
// 🚀 AUTO START
// ========================================

window.addEventListener("DOMContentLoaded", () => {

  initSmartBinsStream();

});