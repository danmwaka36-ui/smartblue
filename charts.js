// ========================================
// 📊 SMARTBLUE CHART ENGINE
// ========================================

export function renderSimpleChart(canvasId, data) {

  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  // Simple fallback chart (no external libs yet)
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#38bdf8";

  data.forEach((val, i) => {
    ctx.fillRect(i * 30, 100 - val, 20, val);
  });

}