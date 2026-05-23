// ========================================
// 📋 SMARTBLUE TABLE ENGINE
// ========================================

export function renderTable(containerId, data) {

  const el = document.getElementById(containerId);
  if (!el) return;

  if (!data || data.length === 0) {
    el.innerHTML = "<p>No data available</p>";
    return;
  }

  let html = "<table><tr>";

  Object.keys(data[0]).forEach(key => {
    html += `<th>${key}</th>`;
  });

  html += "</tr>";

  data.forEach(row => {

    html += "<tr>";

    Object.values(row).forEach(val => {
      html += `<td>${val}</td>`;
    });

    html += "</tr>";

  });

  html += "</table>";

  el.innerHTML = html;

}