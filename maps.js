// ========================================
// 🗺 SMARTCITY GIS ENGINE v2 (SPATIAL CORE)
// ========================================

const MapState = {

  initialized: false,

  markers: [],

  layers: {
    bins: [],
    drains: [],
    coastal: []
  },

  bounds: {
    minLat: null,
    maxLat: null,
    minLng: null,
    maxLng: null
  }

};

// ========================================
// 🌍 INIT MAP (READY FOR LEAFLET UPGRADE)
// ========================================

function initMap() {

  const el = document.getElementById("map");

  if (!el) {
    console.warn("⚠ Map container missing");
    return;
  }

  el.innerHTML = `
    <div style="
      width:100%;
      height:500px;
      display:flex;
      flex-direction:column;
      align-items:center;
      justify-content:center;
      background:#0b1220;
      color:#38bdf8;
      border:1px solid #334155;
      border-radius:12px;
      text-align:center;
    ">
      <h2>🗺 SmartCity GIS Engine Active</h2>
      <p>Spatial Layer Initialized (Ready for Leaflet Upgrade)</p>
      <p style="font-size:12px;color:#94a3b8">
        Map Engine Running in Data Mode
      </p>
    </div>
  `;

  MapState.initialized = true;

  console.log("🗺 GIS Engine Ready");

}

// ========================================
// 📍 CORE SPATIAL MARKER ENGINE
// ========================================

function addMarker(type, data) {

  const marker = {

    type,
    lat: data.lat || null,
    lng: data.lng || null,
    meta: data

  };

  MapState.markers.push(marker);

  if (type === "bin") MapState.layers.bins.push(marker);
  if (type === "drain") MapState.layers.drains.push(marker);
  if (type === "coastal") MapState.layers.coastal.push(marker);

  updateBounds(marker);

  console.log("📍 GIS Marker:", type, marker);

}

// ========================================
// 📊 UPDATE SPATIAL BOUNDS
// ========================================

function updateBounds(marker) {

  if (!marker.lat || !marker.lng) return;

  const b = MapState.bounds;

  b.minLat = b.minLat === null ? marker.lat : Math.min(b.minLat, marker.lat);
  b.maxLat = b.maxLat === null ? marker.lat : Math.max(b.maxLat, marker.lat);

  b.minLng = b.minLng === null ? marker.lng : Math.min(b.minLng, marker.lng);
  b.maxLng = b.maxLng === null ? marker.lng : Math.max(b.maxLng, marker.lng);

}

// ========================================
// ♻ SMART BIN SPATIAL MAPPING
// ========================================

function plotBins(bins) {

  bins.forEach(bin => {

    addMarker("bin", {

      lat: bin.lat,
      lng: bin.lng,
      fill_level: bin.fill_level,
      location: bin.location

    });

  });

}

// ========================================
// 🚰 DRAINAGE SYSTEM MAPPING
// ========================================

function plotDrains(drains) {

  drains.forEach(d => {

    addMarker("drain", {

      lat: d.lat,
      lng: d.lng,
      blockage: d.blockage,
      water_level: d.water_level

    });

  });

}

// ========================================
// 🌊 COASTAL ZONE MAPPING (BLUE ECONOMY)
// ========================================

function plotCoastalZones(zones) {

  zones.forEach(z => {

    addMarker("coastal", {

      lat: z.lat,
      lng: z.lng,
      risk: z.risk,
      erosion: z.erosion_level

    });

  });

}

// ========================================
// 🧠 SPATIAL ANALYTICS ENGINE (IMPORTANT)
// ========================================

function getHotspots() {

  const hotspots = MapState.markers.filter(m => {

    return (
      (m.meta.fill_level > 80) ||
      (m.meta.water_level > 80) ||
      (m.meta.risk === "HIGH")
    );

  });

  return hotspots;

}

// ========================================
// 📤 EXPORT ENGINE
// ========================================

window.SmartCityMap = {

  init: initMap,
  addMarker,
  plotBins,
  plotDrains,
  plotCoastalZones,
  getHotspots,
  state: MapState

};