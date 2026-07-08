const ITEMS_PER_PAGE = 6;
let filteredVehicles = [...VEHICLES];
let currentPage = 1;

document.addEventListener('DOMContentLoaded', () => {
  initInventoryFilters();
  applyFilters();
});

function initInventoryFilters() {
  const makeSelect = document.getElementById('filter-make');
  const modelSelect = document.getElementById('filter-model');
  const yearSelect = document.getElementById('filter-year');
  const priceSelect = document.getElementById('filter-price');
  const fuelSelect = document.getElementById('filter-fuel');
  const transSelect = document.getElementById('filter-transmission');
  const bodySelect = document.getElementById('filter-body');

  populateMakeSelect(makeSelect);
  populateModelSelect(modelSelect);
  populateYearSelect(yearSelect);
  populatePriceSelect(priceSelect);

  if (fuelSelect) {
    const fuels = [...new Set(VEHICLES.map(v => v.fuel))].sort();
    fuelSelect.innerHTML = '<option value="">All Fuel Types</option>';
    fuels.forEach(f => { fuelSelect.innerHTML += `<option value="${f}">${f}</option>`; });
  }

  if (transSelect) {
    const trans = [...new Set(VEHICLES.map(v => v.transmission))].sort();
    transSelect.innerHTML = '<option value="">All Transmissions</option>';
    trans.forEach(t => { transSelect.innerHTML += `<option value="${t}">${t}</option>`; });
  }

  if (bodySelect) {
    const bodies = [...new Set(VEHICLES.map(v => v.bodyType))].sort();
    bodySelect.innerHTML = '<option value="">All Body Types</option>';
    bodies.forEach(b => { bodySelect.innerHTML += `<option value="${b}">${b}</option>`; });
  }

  makeSelect?.addEventListener('change', () => {
    populateModelSelect(modelSelect, makeSelect.value);
  });

  document.getElementById('filter-search')?.addEventListener('click', () => {
    currentPage = 1;
    applyFilters();
  });

  document.getElementById('filter-reset')?.addEventListener('click', () => {
    document.querySelectorAll('.filters-section select').forEach(s => s.selectedIndex = 0);
    populateModelSelect(modelSelect);
    currentPage = 1;
    applyFilters();
  });
}

function applyFilters() {
  const make = document.getElementById('filter-make')?.value || '';
  const model = document.getElementById('filter-model')?.value || '';
  const year = document.getElementById('filter-year')?.value || '';
  const price = document.getElementById('filter-price')?.value || '';
  const fuel = document.getElementById('filter-fuel')?.value || '';
  const transmission = document.getElementById('filter-transmission')?.value || '';
  const bodyType = document.getElementById('filter-body')?.value || '';

  filteredVehicles = VEHICLES.filter(v => {
    if (make && v.make !== make) return false;
    if (model && v.model !== model) return false;
    if (year && v.year !== parseInt(year, 10)) return false;
    if (fuel && v.fuel !== fuel) return false;
    if (transmission && v.transmission !== transmission) return false;
    if (bodyType && v.bodyType !== bodyType) return false;
    if (price) {
      const [min, max] = price.split('-').map(Number);
      if (v.price < min || v.price > max) return false;
    }
    return true;
  });

  renderInventory();
  renderPagination();
}

function renderInventory() {
  const grid = document.getElementById('inventory-grid');
  const countEl = document.getElementById('results-count');
  if (!grid) return;

  const start = (currentPage - 1) * ITEMS_PER_PAGE;
  const pageItems = filteredVehicles.slice(start, start + ITEMS_PER_PAGE);

  countEl.textContent = `${filteredVehicles.length} vehicle${filteredVehicles.length !== 1 ? 's' : ''} found`;

  if (pageItems.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 0;">
        <h3>No vehicles match your criteria</h3>
        <p style="margin-top: 0.5rem;">Try adjusting your filters to see more results.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = pageItems.map(v => renderVehicleCard(v)).join('');
  initScrollAnimations();
}

function renderPagination() {
  const pagination = document.getElementById('pagination');
  if (!pagination) return;

  const totalPages = Math.ceil(filteredVehicles.length / ITEMS_PER_PAGE);
  if (totalPages <= 1) {
    pagination.innerHTML = '';
    return;
  }

  let html = `<button ${currentPage === 1 ? 'disabled' : ''} data-page="${currentPage - 1}" aria-label="Previous page">←</button>`;

  for (let i = 1; i <= totalPages; i++) {
    html += `<button class="${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
  }

  html += `<button ${currentPage === totalPages ? 'disabled' : ''} data-page="${currentPage + 1}" aria-label="Next page">→</button>`;

  pagination.innerHTML = html;

  pagination.querySelectorAll('button[data-page]').forEach(btn => {
    btn.addEventListener('click', () => {
      const page = parseInt(btn.dataset.page, 10);
      if (page >= 1 && page <= totalPages) {
        currentPage = page;
        renderInventory();
        renderPagination();
        document.getElementById('inventory-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}
