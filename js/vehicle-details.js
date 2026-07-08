document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const vehicle = getVehicleById(id);

  if (!vehicle) {
    window.location.href = 'inventory.html';
    return;
  }

  renderVehicleDetails(vehicle);
  renderSimilarVehicles(vehicle);
});

function renderVehicleDetails(vehicle) {
  document.title = `${vehicle.year} ${vehicle.make} ${vehicle.model} | Prestige Motors`;

  const pageTitle = document.getElementById('detail-title');
  if (pageTitle) pageTitle.textContent = `${vehicle.year} ${vehicle.make} ${vehicle.model}`;

  document.getElementById('detail-price').textContent = formatPrice(vehicle.price);

  const mainImg = document.getElementById('gallery-main-img');
  mainImg.src = vehicle.images[0];
  mainImg.alt = `${vehicle.year} ${vehicle.make} ${vehicle.model}`;

  const thumbsContainer = document.getElementById('gallery-thumbs');
  thumbsContainer.innerHTML = vehicle.images.map((img, i) => `
    <div class="gallery-thumb ${i === 0 ? 'active' : ''}" data-index="${i}">
      <img src="${img}" alt="View ${i + 1}" loading="lazy">
    </div>
  `).join('');

  thumbsContainer.querySelectorAll('.gallery-thumb').forEach(thumb => {
    thumb.addEventListener('click', () => {
      const index = parseInt(thumb.dataset.index, 10);
      mainImg.src = vehicle.images[index];
      thumbsContainer.querySelectorAll('.gallery-thumb').forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
    });
  });

  const specs = [
    ['Year', vehicle.year],
    ['Make', vehicle.make],
    ['Model', vehicle.model],
    ['Mileage', formatMileage(vehicle.mileage)],
    ['Fuel Type', vehicle.fuel],
    ['Transmission', vehicle.transmission],
    ['Body Type', vehicle.bodyType],
    ['Stock #', `PM-${String(vehicle.id).padStart(4, '0')}`]
  ];

  document.getElementById('detail-specs').innerHTML = specs.map(([label, value]) => `
    <div class="spec-item">
      <span>${label}</span>
      <span>${value}</span>
    </div>
  `).join('');

  document.getElementById('detail-features').innerHTML = vehicle.features.map(f => `
    <li>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
      ${f}
    </li>
  `).join('');

  document.getElementById('detail-description-text').textContent = vehicle.description;
}

function renderSimilarVehicles(vehicle) {
  const similar = getSimilarVehicles(vehicle);
  const grid = document.getElementById('similar-vehicles');
  if (!grid || similar.length === 0) return;

  grid.innerHTML = similar.map(v => renderVehicleCard(v)).join('');
  initScrollAnimations();
}
