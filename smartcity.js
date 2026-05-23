// ========================================
// 🏛 SMARTCITY MASTER ORCHESTRATOR
// ========================================

// Import modules
import { initMap } from "./map.js";
import { initSmartDrain } from "./smartdrain.js";
import { initRouting } from "./routing.js";
import { initBlueEconomy } from "./blueeconomy.js";

import { db } from "./firebase.js";
import { collection, onSnapshot } from "https://www.gstatic.com/firebasejs/12.13.0/firebase-firestore.js";

// ========================================
// 🧠 GLOBAL STATE
// ========================================

const SmartCityState = {

  initialized: false,

  systems: {
    map: false,
    drain: false,
    routing: false,
    blue: false
  }

};

// ========================================
// 🚀 INIT ALL SYSTEMS
// ========================================

function initSmartCity() {

  console.log("🏛 SmartCity System Starting...");

  initMap();
  initSmartDrain();
  initRouting();
  initBlueEconomy();

  SmartCityState.initialized = true;

  SmartCityState.systems = {
    map: true,
    drain: true,
    routing: true,
    blue: true
  };

  console.log("✅ SmartCity Fully Online");

}

// ========================================
// 📡 GLOBAL DATA STREAM (FUTURE AI CONNECTOR)
// ========================================

function initStreams() {

  onSnapshot(collection(db, "alerts"), (snap) => {
    console.log("🚨 Alerts Updated:", snap.size);
  });

  onSnapshot(collection(db, "smart_bins"), (snap) => {
    console.log("♻ Waste Data Updated:", snap.size);
  });

}

// ========================================
// 🌐 EXPORT CORE SYSTEM
// ========================================

window.SmartCity = {

  init: initSmartCity,
  state: SmartCityState

};

// Auto start
window.addEventListener("DOMContentLoaded", () => {

  initSmartCity();
  initStreams();

});