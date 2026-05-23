// ========================================
// 🗺 SMARTBLUE GIS ENGINE v4 (LEAFLET)
// SPATIAL + ROUTING + REAL-TIME READY
// ========================================

const MapState = {

  map: null,
  markers: [],

  layers: {
    bins: [],
    drains: [],
    coastal: [],
    routes: []
  }

};

// ========================================
// 🌍 INIT LEAFLET MAP
// ========================================

function initMap() {

  const container = document.getElementById("mapContainer");

  if (!container) {
    console.warn("⚠ Map container not found");
    return;
  }

  if (MapState.map) return; // prevent re-init

  MapState.map = L.map("mapContainer").setView([-4.0435, 39.6682], 12);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap contributors"
  }).addTo(MapState.map);

  console.log("🗺 SmartBlue GIS v4 Initialized");

}

// ========================================
// 🧹 CLEAR LAYERS (IMPORTANT FOR LIVE DATA)
// ========================================

function clearLayer() {

  MapState.markers.forEach(m => {

    try {
      MapState.map.removeLayer(m);
    } catch (e) {}

  });

  MapState.markers = [];

}

// ========================================
// 📍 ADD MARKER (UNIFIED ENGINE)
// ========================================

function addMarker(type, data) {

  if (!MapState.map) return;

  if (!data.lat || !data.lng) return;

  let color = "#3b82f6";

  if (type === "bin") color = "#22c55e";
  if (type === "drain") color = "#ef4444";
  if (type === "coastal") color = "#f59e0b";
  if (type === "route") color = "#a855f7";

  const marker = L.circleMarker([data.lat, data.lng], {

    radius: type === "route" ? 10 : 7,
    color,
    fillOpacity: 0.85

  }).addTo(MapState.map);

  // Cleaner popup system
  marker.bindPopup(`

    <div style="font-size:13px">

      <b>${type.toUpperCase()}</b><br/>

      ${data.routeId ? `Route: ${data.routeId}<br/>` : ""}
      ${data.zone ? `Zone: ${data.zone}<br/>` : ""}
      ${data.fill ? `Fill: ${data.fill}%<br/>` : ""}
      ${data.water_level ? `Water: ${data.water_level}%<br/>` : ""}
      ${data.risk ? `Risk: ${data.risk}<br/>` : ""}

    </div>

  `);

  MapState.markers.push(marker);

}

// ========================================
// ♻ SMART BIN LAYER
// ========================================

function plotBins(bins) {

  clearLayer();

  bins.forEach(bin => {

    addMarker("bin", {

      lat: bin.lat,
      lng: bin.lng,
      fill: bin.fill_level,
      zone: bin.zone

    });

  });

}

// ========================================
// 🚰 DRAINAGE LAYER (SMARTDRAIN)
// ========================================

function plotDrains(drains) {

  drains.forEach(d => {

    addMarker("drain", {

      lat: d.lat,
      lng: d.lng,
      water_level: d.water_level,
      blockage: d.blockage

    });

  });

}

// ========================================
// 🌊 BLUE ECONOMY LAYER
// ========================================

function plotCoastalZones(zones) {

  zones.forEach(z => {

    addMarker("coastal", {

      lat: z.lat,
      lng: z.lng,
      risk: z.risk,
      erosion: z.erosion

    });

  });

}

// ========================================
// 🚛 ROUTING LAYER (NEW CRITICAL ADDITION)
// ========================================

function plotRoutes(routes) {

  if (!routes) return;

  routes.forEach(r => {

    if (!r.center) return;

    addMarker("route", {

      lat: r.center.lat,
      lng: r.center.lng,
      routeId: r.routeId,
      zone: r.zone

    });

  });

}

// ========================================
// 🔥 HOTSPOT ZOOM
// ========================================

function zoomTo(lat, lng, zoom = 15) {

  if (!MapState.map) return;

  MapState.map.setView([lat, lng], zoom);

}

// ========================================
// 🌐 EXPORT MODULE
// ========================================

window.SmartCityMap = {

  init: initMap,
  addMarker,
  plotBins,
  plotDrains,
  plotCoastalZones,
  plotRoutes,
  zoomTo,
  clearLayer,
  state: MapState

};