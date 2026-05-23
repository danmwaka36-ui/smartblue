// ========================================
// 🚨 SMARTCITY ALERT ENGINE
// ========================================

const AlertState = {

  alerts: []

};

// ========================================
// 🚨 ADD ALERT
// ========================================

export function pushAlert(type, message, severity = "low") {

  const alert = {

    id: Date.now(),
    type,
    message,
    severity,
    timestamp: new Date()

  };

  AlertState.alerts.push(alert);

  console.log("🚨 ALERT:", alert);

}

// ========================================
// 📡 SYSTEM ALERT GENERATOR
// ========================================

export function systemAlertCheck(riskData) {

  if (riskData.floodRisk === "HIGH") {
    pushAlert("FLOOD", "High flood risk detected", "critical");
  }

  if (riskData.wasteOverflow === true) {
    pushAlert("WASTE", "Overflow risk in bins detected", "high");
  }

}

// ========================================
// 🌐 EXPORT
// ========================================

window.SmartAlerts = {

  pushAlert,
  systemAlertCheck,
  state: AlertState

};