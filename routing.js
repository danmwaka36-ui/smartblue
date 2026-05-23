// ========================================
// 🚛 SMARTCITY ROUTING ENGINE v2
// MRF + GIS + AI OPTIMIZED LOGISTICS
// ========================================

import { db } from "./firebase.js";
import { collection, onSnapshot } from "https://www.gstatic.com/firebasejs/12.13.0/firebase-firestore.js";

// ========================================
// 🧠 ROUTING STATE
// ========================================

const RoutingState = {

  routes: [],
  trucks: [],
  mrf: null,
  urgentQueue: []

};

// ========================================
// 🧠 AI-ENHANCED BIN SCORING
// ========================================

function scoreBin(bin) {

  const fill = bin.fill_level || 0;

  let score = 0;

  // Base fill risk
  if (fill >= 90) score += 100;
  else if (fill >= 75) score += 70;
  else if (fill >= 50) score += 40;
  else score += 10;

  // Priority modifiers
  if (bin.type === "organic") score += 10;
  if (bin.zone === "informal_settlement") score += 25;

  // AI hook (future integration)
  if (window.SmartBlueAI?.state?.wasteOverflowRisk === "HIGH") {
    score *= 1.2;
  }

  return score;

}

// ========================================
// 📦 ROUTE GENERATION (GIS AWARE CLUSTERING)
// ========================================

function generateRoutes(bins) {

  const zones = {};

  bins.forEach(bin => {

    const zone = bin.zone || "unknown";

    if (!zones[zone]) zones[zone] = [];

    zones[zone].push({
      ...bin,
      score: scoreBin(bin)
    });

  });

  const routes = Object.keys(zones).map(zone => {

    const sortedBins = zones[zone]
      .sort((a, b) => b.score - a.score);

    return {

      routeId: "R-" + zone,
      zone,

      bins: sortedBins,

      priority: sortedBins[0]?.score > 90 ? "HIGH" : "NORMAL",

      load: sortedBins.length,

      // GIS centroid (important for map routing)
      center: calculateCentroid(sortedBins)

    };

  });

  return routes;

}

// ========================================
// 📍 GIS CENTROID CALCULATION
// ========================================

function calculateCentroid(bins) {

  let latSum = 0;
  let lngSum = 0;
  let count = 0;

  bins.forEach(b => {

    if (b.lat && b.lng) {
      latSum += b.lat;
      lngSum += b.lng;
      count++;
    }

  });

  if (count === 0) return null;

  return {
    lat: latSum / count,
    lng: lngSum / count
  };

}

// ========================================
// 🚛 TRUCK ASSIGNMENT ENGINE
// ========================================

function assignTrucks(routes) {

  return routes.map((route, i) => ({

    truckId: "TRUCK-" + (i + 1),

    routeId: route.routeId,

    zone: route.zone,

    status: "ASSIGNED",

    load: route.load,

    priority: route.priority

  }));

}

// ========================================
// ♻ MRF ANALYTICS ENGINE
// ========================================

function calculateMRF(routes) {

  const totalBins = routes.reduce((sum, r) => sum + r.load, 0);

  return {

    totalRoutes: routes.length,
    totalBins,

    status: totalBins > 50 ? "HIGH INTAKE" : "NORMAL"

  };

}

// ========================================
// 🗺 GIS ROUTE VISUALIZATION HOOK
// ========================================

function pushToMap(routes) {

  if (!window.SmartCityMap) return;

  routes.forEach(route => {

    if (route.center) {

      window.SmartCityMap.addMarker("route", {

        lat: route.center.lat,
        lng: route.center.lng,
        routeId: route.routeId,
        priority: route.priority

      });

    }

  });

}

// ========================================
// 📡 REAL-TIME FIRESTORE STREAM
// ========================================

function initRouting() {

  onSnapshot(collection(db, "smart_bins"), (snap) => {

    const bins = [];

    snap.forEach(doc => bins.push(doc.data()));

    const routes = generateRoutes(bins);

    const trucks = assignTrucks(routes);

    const mrf = calculateMRF(routes);

    RoutingState.routes = routes;
    RoutingState.trucks = trucks;
    RoutingState.mrf = mrf;

    RoutingState.urgentQueue = bins.filter(b => (b.fill_level || 0) > 90);

    // UI hooks
    updateUI("routeCount", routes.length);
    updateUI("truckCount", trucks.length);

    // GIS update
    pushToMap(routes);

    console.log("🚛 Routing Engine Updated:", RoutingState);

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

window.SmartCityRouting = {

  init: initRouting,
  state: RoutingState

};