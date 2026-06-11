const officialPortalUrl = "https://www.gob.pe/703-acceder-a-oportunidades-de-negocio-con-el-estado";

const sampleOpportunities = [
  {
    id: "SEACE-2026-001",
    nombreConvocatoria: "Servicio de implementacion de sistema de gestion de inventarios",
    entidadConvocante: "Gobierno Regional de Lima",
    tipoServicioProducto: "inventarios",
    presupuestoAproximado: 180000,
    fechaPublicacion: "2026-06-08",
    fechaCierre: "2026-06-20",
    region: "Lima",
    enlaceConvocatoria: officialPortalUrl,
    isNew: true
  },
  {
    id: "SEACE-2026-002",
    nombreConvocatoria: "Plataforma e-learning para capacitacion docente",
    entidadConvocante: "Ministerio de Educacion",
    tipoServicioProducto: "e-learning",
    presupuestoAproximado: 320000,
    fechaPublicacion: "2026-06-06",
    fechaCierre: "2026-06-24",
    region: "Lima",
    enlaceConvocatoria: officialPortalUrl,
    isNew: true
  },
  {
    id: "SEACE-2026-003",
    nombreConvocatoria: "Automatizacion de procesos administrativos municipales",
    entidadConvocante: "Municipalidad Provincial de Arequipa",
    tipoServicioProducto: "automatizacion",
    presupuestoAproximado: 125000,
    fechaPublicacion: "2026-06-01",
    fechaCierre: "2026-06-15",
    region: "Arequipa",
    enlaceConvocatoria: officialPortalUrl,
    isNew: false
  },
  {
    id: "SEACE-2026-004",
    nombreConvocatoria: "Sistema de gestion documental y firma digital",
    entidadConvocante: "Gobierno Regional del Cusco",
    tipoServicioProducto: "gestion documental",
    presupuestoAproximado: 210000,
    fechaPublicacion: "2026-05-30",
    fechaCierre: "2026-06-18",
    region: "Cusco",
    enlaceConvocatoria: officialPortalUrl,
    isNew: false
  },
  {
    id: "SEACE-2026-005",
    nombreConvocatoria: "Tablero de analitica para seguimiento de inversiones publicas",
    entidadConvocante: "Gobierno Regional de La Libertad",
    tipoServicioProducto: "analitica",
    presupuestoAproximado: 275000,
    fechaPublicacion: "2026-06-10",
    fechaCierre: "2026-06-27",
    region: "La Libertad",
    enlaceConvocatoria: officialPortalUrl,
    isNew: true
  },
  {
    id: "SEACE-2026-006",
    nombreConvocatoria: "Mantenimiento y mejora de portal web institucional",
    entidadConvocante: "Municipalidad Provincial de Piura",
    tipoServicioProducto: "automatizacion",
    presupuestoAproximado: 86000,
    fechaPublicacion: "2026-05-25",
    fechaCierre: "2026-06-13",
    region: "Piura",
    enlaceConvocatoria: officialPortalUrl,
    isNew: false
  }
];

let opportunities = [...sampleOpportunities];
let filteredOpportunities = [...opportunities];

const elements = {
  softwareType: document.querySelector("#softwareType"),
  region: document.querySelector("#region"),
  minBudget: document.querySelector("#minBudget"),
  maxBudget: document.querySelector("#maxBudget"),
  searchText: document.querySelector("#searchText"),
  alertsEnabled: document.querySelector("#alertsEnabled"),
  alertsBox: document.querySelector("#alertsBox"),
  table: document.querySelector("#opportunitiesTable"),
  totalCount: document.querySelector("#totalCount"),
  averageBudget: document.querySelector("#averageBudget"),
  closingSoon: document.querySelector("#closingSoon"),
  newCount: document.querySelector("#newCount"),
  resultSummary: document.querySelector("#resultSummary"),
  typeReport: document.querySelector("#typeReport"),
  budgetReport: document.querySelector("#budgetReport"),
  detailPanel: document.querySelector("#detailPanel"),
  detailTitle: document.querySelector("#detailTitle"),
  detailEntity: document.querySelector("#detailEntity"),
  detailType: document.querySelector("#detailType"),
  detailRegion: document.querySelector("#detailRegion"),
  detailBudget: document.querySelector("#detailBudget"),
  detailPublished: document.querySelector("#detailPublished"),
  detailDeadline: document.querySelector("#detailDeadline"),
  detailPortalLink: document.querySelector("#detailPortalLink")
};

document.querySelector("#applyFilters").addEventListener("click", applyFilters);
document.querySelector("#clearFilters").addEventListener("click", clearFilters);
document.querySelector("#exportCsv").addEventListener("click", exportCsv);
document.querySelector("#refreshButton").addEventListener("click", refreshOpportunities);
document.querySelector("#closeDetail").addEventListener("click", closeDetail);
elements.table.addEventListener("click", handleTableClick);
window.addEventListener("hashchange", openDetailFromHash);

["softwareType", "region", "minBudget", "maxBudget", "searchText"].forEach((key) => {
  elements[key].addEventListener("input", applyFilters);
});

function refreshOpportunities() {
  // Punto de extension:
  // Reemplaza esta linea por fetch("/api/oportunidades") cuando exista backend
  // o por una funcion serverless que lea el portal SEACE/OECE.
  opportunities = [...sampleOpportunities];
  applyFilters();
}

function applyFilters() {
  const softwareType = elements.softwareType.value.trim().toLowerCase();
  const region = elements.region.value.trim().toLowerCase();
  const minBudget = Number(elements.minBudget.value || 0);
  const maxBudget = elements.maxBudget.value ? Number(elements.maxBudget.value) : Infinity;
  const searchText = elements.searchText.value.trim().toLowerCase();

  filteredOpportunities = opportunities.filter((item) => {
    const searchable = [
      item.nombreConvocatoria,
      item.entidadConvocante,
      item.tipoServicioProducto,
      item.region
    ].join(" ").toLowerCase();

    const matchesType = !softwareType || item.tipoServicioProducto.toLowerCase().includes(softwareType);
    const matchesRegion = !region || item.region.toLowerCase() === region;
    const matchesBudget = item.presupuestoAproximado >= minBudget && item.presupuestoAproximado <= maxBudget;
    const matchesSearch = !searchText || searchable.includes(searchText);

    return matchesType && matchesRegion && matchesBudget && matchesSearch;
  });

  render();
}

function clearFilters() {
  elements.softwareType.value = "";
  elements.region.value = "";
  elements.minBudget.value = "";
  elements.maxBudget.value = "";
  elements.searchText.value = "";
  applyFilters();
}

function render() {
  renderTable();
  renderMetrics();
  renderReports();
  renderAlerts();
  openDetailFromHash();
}

function renderTable() {
  if (!filteredOpportunities.length) {
    elements.table.innerHTML = `<tr><td class="empty-state" colspan="7">No hay oportunidades con estos criterios.</td></tr>`;
    return;
  }

  elements.table.innerHTML = filteredOpportunities.map((item) => {
    const closeClass = closesSoon(item.fechaCierre) ? "deadline-soon" : "";

    return `
      <tr>
        <td>
          <a class="business-link" href="#${encodeURIComponent(item.id)}">
            ${escapeHtml(item.nombreConvocatoria)}
          </a>
        </td>
        <td>${escapeHtml(item.entidadConvocante)}</td>
        <td><span class="type-pill">${escapeHtml(item.tipoServicioProducto)}</span></td>
        <td>${escapeHtml(item.region)}</td>
        <td>${formatMoney(item.presupuestoAproximado)}</td>
        <td class="${closeClass}">${formatDate(item.fechaCierre)}</td>
        <td>
          <div class="link-actions">
            <a class="open-link" href="#${encodeURIComponent(item.id)}">Ver negocio</a>
            <a class="open-link" href="${item.enlaceConvocatoria}" rel="noreferrer">Portal</a>
          </div>
        </td>
      </tr>
    `;
  }).join("");
}

function handleTableClick(event) {
  const detailLink = event.target.closest('a[href^="#"]');
  if (!detailLink) {
    return;
  }

  const opportunityId = decodeURIComponent(detailLink.getAttribute("href").slice(1));
  const opportunity = opportunities.find((item) => item.id === opportunityId);
  if (opportunity) {
    event.preventDefault();
    history.pushState(null, "", `#${encodeURIComponent(opportunity.id)}`);
    showDetail(opportunity);
  }
}

function openDetailFromHash() {
  const opportunityId = decodeURIComponent(window.location.hash.replace("#", ""));
  if (!opportunityId) {
    return;
  }

  const opportunity = opportunities.find((item) => item.id === opportunityId);
  if (opportunity) {
    showDetail(opportunity, { scroll: false });
  }
}

function showDetail(item, options = { scroll: true }) {
  elements.detailTitle.textContent = item.nombreConvocatoria;
  elements.detailEntity.textContent = item.entidadConvocante;
  elements.detailType.textContent = item.tipoServicioProducto;
  elements.detailRegion.textContent = item.region;
  elements.detailBudget.textContent = formatMoney(item.presupuestoAproximado);
  elements.detailPublished.textContent = formatDate(item.fechaPublicacion);
  elements.detailDeadline.textContent = formatDate(item.fechaCierre);
  elements.detailPortalLink.href = item.enlaceConvocatoria;
  elements.detailPanel.hidden = false;
  if (options.scroll) {
    elements.detailPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function closeDetail() {
  elements.detailPanel.hidden = true;
  if (window.location.hash) {
    history.pushState(null, "", window.location.pathname);
  }
}

function renderMetrics() {
  const total = filteredOpportunities.length;
  const budgetTotal = filteredOpportunities.reduce((sum, item) => sum + item.presupuestoAproximado, 0);
  const average = total ? budgetTotal / total : 0;
  const soon = filteredOpportunities.filter((item) => closesSoon(item.fechaCierre)).length;
  const newItems = filteredOpportunities.filter((item) => item.isNew).length;

  elements.totalCount.textContent = total;
  elements.averageBudget.textContent = formatMoney(average);
  elements.closingSoon.textContent = soon;
  elements.newCount.textContent = newItems;
  elements.resultSummary.textContent = `${total} resultado(s) visibles. Datos de ejemplo listos para conectar a una fuente real.`;
}

function renderReports() {
  const byType = groupBy(filteredOpportunities, "tipoServicioProducto");

  elements.typeReport.innerHTML = Object.entries(byType)
    .sort((a, b) => b[1].length - a[1].length)
    .map(([type, items]) => `<li><strong>${escapeHtml(type)}</strong><span>${items.length}</span></li>`)
    .join("") || `<li><span>Sin datos</span></li>`;

  elements.budgetReport.innerHTML = Object.entries(byType)
    .map(([type, items]) => {
      const average = items.reduce((sum, item) => sum + item.presupuestoAproximado, 0) / items.length;
      return [type, average];
    })
    .sort((a, b) => b[1] - a[1])
    .map(([type, average]) => `<li><strong>${escapeHtml(type)}</strong><span>${formatMoney(average)}</span></li>`)
    .join("") || `<li><span>Sin datos</span></li>`;
}

function renderAlerts() {
  if (!elements.alertsEnabled.checked) {
    elements.alertsBox.textContent = "Alertas desactivadas.";
    return;
  }

  const newItems = filteredOpportunities.filter((item) => item.isNew);
  if (!newItems.length) {
    elements.alertsBox.textContent = "No hay nuevas oportunidades para los filtros actuales.";
    return;
  }

  elements.alertsBox.innerHTML = `
    <strong>${newItems.length} oportunidad(es) nueva(s)</strong>
    <br />
    ${newItems.map((item) => escapeHtml(item.nombreConvocatoria)).join("<br />")}
  `;
}

function exportCsv() {
  const headers = [
    "nombre_convocatoria",
    "entidad_convocante",
    "tipo_servicio_producto",
    "region",
    "presupuesto_aproximado",
    "fecha_publicacion",
    "fecha_cierre",
    "enlace_convocatoria"
  ];

  const rows = filteredOpportunities.map((item) => [
    item.nombreConvocatoria,
    item.entidadConvocante,
    item.tipoServicioProducto,
    item.region,
    item.presupuestoAproximado,
    item.fechaPublicacion,
    item.fechaCierre,
    item.enlaceConvocatoria
  ]);

  const csv = [headers, ...rows]
    .map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(","))
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "oportunidades_estado_tech.csv";
  link.click();
  URL.revokeObjectURL(link.href);
}

function groupBy(items, key) {
  return items.reduce((groups, item) => {
    const value = item[key] || "Sin clasificar";
    groups[value] = groups[value] || [];
    groups[value].push(item);
    return groups;
  }, {});
}

function closesSoon(dateText) {
  const today = new Date("2026-06-11T00:00:00");
  const closeDate = new Date(`${dateText}T00:00:00`);
  const diffDays = (closeDate - today) / (1000 * 60 * 60 * 24);
  return diffDays >= 0 && diffDays <= 7;
}

function formatMoney(value) {
  return new Intl.NumberFormat("es-PE", {
    style: "currency",
    currency: "PEN",
    maximumFractionDigits: 0
  }).format(value || 0);
}

function formatDate(dateText) {
  return new Intl.DateTimeFormat("es-PE", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(new Date(`${dateText}T00:00:00`));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

render();
