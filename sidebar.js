// ========================================
// 🌊 SIDEBAR UI ENGINE
// ========================================

import { Icons } from "./icons.js";
import { showSection } from "./router.js";

const menu = [
  { id: "dashboard", label: "Dashboard", icon: Icons.dashboard },
  { id: "fleet", label: "Fleet", icon: Icons.fleet },
  { id: "waste", label: "Waste", icon: Icons.waste },
  { id: "alerts", label: "Alerts", icon: Icons.alerts },
  { id: "ai", label: "AI Engine", icon: Icons.ai }
];

export function initSidebar() {

  const sidebar = document.getElementById("sidebar");
  if (!sidebar) return;

  let html = `<h2>🌊 SmartBlue</h2>`;

  menu.forEach(item => {

    html += `
      <div class="menu" data-id="${item.id}">
        ${item.icon} ${item.label}
      </div>
    `;

  });

  sidebar.innerHTML = html;

  document.querySelectorAll(".menu[data-id]").forEach(btn => {
    btn.onclick = () => showSection(btn.dataset.id);
  });

}