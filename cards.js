// ========================================
// 📊 SMARTBLUE CARDS ENGINE
// ========================================

export function updateCards(state) {

  const set = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.innerText = value;
  };

  set("cardDevices", state.devices);
  set("cardAlerts", state.alerts);
  set("cardFleet", state.fleet);
  set("cardWasteManagers", state.wasteManagers);

}

// Optional advanced card logic
export function renderRiskCards(aiState) {

  const el = document.getElementById("riskCards");
  if (!el) return;

  el.innerHTML = `
    <div class="card">🚨 Alert Risk: ${aiState.alertRisk}</div>
    <div class="card">🌊 Flood Risk: ${aiState.floodRisk}</div>
    <div class="card">♻ Waste Risk: ${aiState.wasteOverflowRisk}</div>
    <div class="card">🧠 System Health: ${aiState.systemHealth}</div>
  `;
}