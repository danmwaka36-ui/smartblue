// ========================================
// 🌊 SMARTBLUE ORCHESTRATION ENGINE v3
// ========================================

// Firebase
import { db } from "./firebase.js";
import {
  collection,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/12.13.0/firebase-firestore.js";

// AI LAYER
import {
  calculateAIRisk,
  analyzeDrainageRisk,
  analyzeWasteRisk,
  calculateSystemHealth
} from "./ai.js";

// ========================================
// 🧠 GLOBAL STATE (SYSTEM KERNEL)
// ========================================

const AppState = {

  devices: 0,
  alerts: 0,
  fleet: 0,
  wasteManagers: 0,

  sensors: [],
  wasteSites: [],
  alertsData: [],
  fleetData: [],

  systemMode: "NORMAL", // NORMAL | WARNING | EMERGENCY

  isInitialized: false

};

// ========================================
// 📡 EVENT BUS (UPGRADED - REACTIVE)
// ========================================

const EventBus = {

  listeners: {},

  on(event, fn) {
    if (!this.listeners[event]) this.listeners[event] = [];
    this.listeners[event].push(fn);
  },

  emit(event, data) {

    console.log(`📡 EVENT: ${event}`);

    (this.listeners[event] || []).forEach(fn => fn(data));

    // GLOBAL TRIGGERS (NEW)
    this.globalTriggers(event, data);
  },

  globalTriggers(event, data) {

    // 🚨 EMERGENCY ESCALATION LOGIC
    if (event === "drain_critical" || event === "flood_warning") {

      setSystemMode("EMERGENCY");

    }

    if (event === "alerts_high") {

      setSystemMode("WARNING");

    }

  }

};

// ========================================
// 🧠 SYSTEM MODE ENGINE
// ========================================

function setSystemMode(mode) {

  AppState.systemMode = mode;

  console.log("🏛 SYSTEM MODE:", mode);

  // Future: push to UI banner, GIS overlay, sirens, SMS etc.

}

// ========================================
// 🔄 SAFE UI ENGINE
// ========================================

function updateUI(id, value) {

  const el = document.getElementById(id);

  if (el) el.innerText = value;

}

// ========================================
// 🧠 AI WRAPPER
// ========================================

function safeAI(fn, data, label) {

  try {
    return fn(data);
  } catch (err) {
    console.error(`AI ERROR ${label}`, err);
    return null;
  }

}

// ========================================
// 📡 STREAMS (CORE DATA PIPELINE)
// ========================================

function initStreams() {

  // 🚨 ALERTS
  onSnapshot(collection(db, "alerts"), (snap) => {

    const alerts = snap.docs.map(d => d.data());

    AppState.alerts = snap.size;
    AppState.alertsData = alerts;

    updateUI("alertCount", AppState.alerts);

    EventBus.emit("alerts_updated", alerts);

    const risk = safeAI(calculateAIRisk, alerts.length, "AIRisk");

    if (alerts.length > 10) {
      EventBus.emit("alerts_high", alerts);
    }

  });

  // 🚰 DRAINAGE
  onSnapshot(collection(db, "drain_data"), (snap) => {

    const sensors = snap.docs.map(d => d.data());

    AppState.devices = snap.size;
    AppState.sensors = sensors;

    updateUI("devices", AppState.devices);

    EventBus.emit("drain_updated", sensors);

    const floodRisk = safeAI(analyzeDrainageRisk, sensors, "DrainRisk");

    // 🚨 CRITICAL FLOOD TRIGGER
    const critical = sensors.filter(s => (s.water_level || 0) > 90);

    if (critical.length > 3) {
      EventBus.emit("flood_warning", critical);
    }

  });

  // ♻ WASTE
  onSnapshot(collection(db, "waste_sites"), (snap) => {

    const waste = snap.docs.map(d => d.data());

    AppState.wasteSites = waste;

    EventBus.emit("waste_updated", waste);

    safeAI(analyzeWasteRisk, waste, "WasteRisk");

  });

  // 🚛 FLEET
  onSnapshot(collection(db, "trucks"), (snap) => {

    AppState.fleet = snap.size;

    updateUI("fleetCount", AppState.fleet);

    EventBus.emit("fleet_updated", snap.docs.map(d => d.data()));

  });

  // 👷 MANAGERS
  onSnapshot(collection(db, "waste_managers"), (snap) => {

    AppState.wasteManagers = snap.size;

    updateUI("managerCount", AppState.wasteManagers);

  });

}

// ========================================
// 🧠 SYSTEM HEALTH
// ========================================

function runSystemHealthCheck() {

  const health = safeAI(calculateSystemHealth, {

    alerts: AppState.alerts,
    devices: AppState.devices,
    fleet: AppState.fleet

  }, "SystemHealth");

  if (health === "CRITICAL") {
    setSystemMode("EMERGENCY");
  }

}

// ========================================
// 🚀 INIT ENGINE
// ========================================

function initDashboard() {

  console.log("🌊 SmartBlue Orchestration Engine Booting...");

  initStreams();

  AppState.isInitialized = true;

  console.log("✅ SYSTEM ONLINE");

}

// ========================================
// 🌐 EXPORT
// ========================================

window.SmartBlueApp = {

  state: AppState,
  init: initDashboard,
  eventBus: EventBus,
  setMode: setSystemMode

};

// AUTO START
window.addEventListener("DOMContentLoaded", initDashboard);