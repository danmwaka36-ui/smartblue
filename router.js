// ========================================
// 🧭 SMARTCITY ROUTER SYSTEM
// ========================================

const RouterState = {

  activePage: "dashboard"

};

// ========================================
// 📍 SWITCH SECTIONS
// ========================================

export function navigate(pageId) {

  document.querySelectorAll(".section")
    .forEach(s => s.classList.remove("active"));

  const target = document.getElementById(pageId);

  if (target) {
    target.classList.add("active");
  }

  RouterState.activePage = pageId;

  console.log("🧭 Navigated to:", pageId);

}

// ========================================
// 🌐 EXPORT
// ========================================

window.SmartRouter = {

  navigate,
  state: RouterState

};