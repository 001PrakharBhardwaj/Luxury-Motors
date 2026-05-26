class Vehicle {
    constructor(data) {
        Object.assign(this, data);
    }
    renderCard() {
        return `
        <article class="inventory-card">
          <div class="imgwrap">
            <img src="${this.image}" alt="${this.brand} ${this.model}">
          </div>
          ${this.featured ? '<div class="featured-badge">Featured</div>' : ''}
          ${this.newArrival ? '<div class="new-badge">New Arrival</div>' : ''}
          <div class="inventory-card-content">
            <div class="inventory-card-header">
              <span class="inventory-title">${this.brand} ${this.model}</span>
              <span class="inventory-year">${this.year}</span>
            </div>
            <div class="inventory-price">${this.priceDisplay}</div>
            <div class="inventory-specs">
              <div><span class="spec-label">Mileage</span><span class="spec-value">${this.mileage}</span></div>
              <div><span class="spec-label">Fuel</span><span class="spec-value">${this.fuel}</span></div>
              <div><span class="spec-label">Transmission</span><span class="spec-value">${this.transmission}</span></div>
              <div class="spec-link"><a href="${this.detailsUrl}" class="view-details" target="_blank">View Details →</a></div>
            </div>
          </div>
        </article>
        `;
    }
}

class Inventory {
    constructor(vehicles) {
        this.vehicles = vehicles.map(v => new Vehicle(v));
        this.filtered = [...this.vehicles];
        this.page = 1;
        this.perPage = 12;
    }
    filter({ brand, price, year, search }) {
        this.filtered = this.vehicles.filter(v => {
            let match = true;
            if (brand && brand !== 'all') match = match && v.brand.toLowerCase() === brand.toLowerCase();
            if (price && price !== 'all') {
                const p = v.price;
                if (price === '0-50000') match = match && p < 50000 * 100;
                else if (price === '50000-100000') match = match && p >= 50000 * 100 && p < 100000 * 100;
                else if (price === '100000-200000') match = match && p >= 100000 * 100 && p < 200000 * 100;
                else if (price === '200000-500000') match = match && p >= 200000 * 100 && p < 500000 * 100;
                else if (price === '500000+') match = match && p >= 500000 * 100;
            }
            if (year && year !== 'all') match = match && v.year == year;
            if (search) {
                const s = search.toLowerCase();
                match = match && (
                    v.model.toLowerCase().includes(s) ||
                    v.brand.toLowerCase().includes(s)
                );
            }
            return match;
        });
        this.page = 1;
    }
    getPageVehicles() {
        const start = (this.page - 1) * this.perPage;
        return this.filtered.slice(start, start + this.perPage);
    }
    renderGrid() {
        const grid = document.getElementById('inventory-grid');
        grid.innerHTML = this.getPageVehicles().map(v => v.renderCard()).join('');
        document.getElementById('results-count').textContent =
            `Showing ${this.filtered.length ? ((this.page - 1) * this.perPage + 1) : 0}-${Math.min(this.page * this.perPage, this.filtered.length)} of ${this.filtered.length} vehicles`;
        this.renderPagination();
    }
    renderPagination() {
        const totalPages = Math.ceil(this.filtered.length / this.perPage);
        const pag = document.getElementById('pagination');
        if (totalPages <= 1) { pag.innerHTML = ''; return; }
        let html = '';
        html += `<a href="#" class="${this.page === 1 ? 'disabled' : ''}" data-page="${this.page - 1}">«</a>`;
        for (let i = 1; i <= totalPages; i++) {
            html += `<a href="#" class="${i === this.page ? 'active' : ''}" data-page="${i}">${i}</a>`;
        }
        html += `<a href="#" class="${this.page === totalPages ? 'disabled' : ''}" data-page="${this.page + 1}">»</a>`;
        pag.innerHTML = html;
    }
    setPage(p) {
        const totalPages = Math.ceil(this.filtered.length / this.perPage);
        if (p < 1 || p > totalPages) return;
        this.page = p;
        this.renderGrid();
    }
}

let inventory;

async function loadVehicles() {
    const res = await fetch('vehicles.json');
    const data = await res.json();
    inventory = new Inventory(data);
    inventory.renderGrid();
}

function setupFilters() {
    const selects = document.querySelectorAll('.filter-select');
    const searchInput = document.querySelector('.search-input');
    const searchBtn = document.querySelector('.search-btn');
    function getFilterValues() {
        return {
            brand: selects[0].value,
            price: selects[1].value,
            year: selects[2].value,
            search: searchInput.value.trim()
        };
    }
    selects.forEach(sel => sel.addEventListener('change', () => {
        inventory.filter(getFilterValues());
        inventory.renderGrid();
    }));
    searchBtn.addEventListener('click', e => {
        e.preventDefault();
        inventory.filter(getFilterValues());
        inventory.renderGrid();
    });
    searchInput.addEventListener('keyup', e => {
        if (e.key === 'Enter') {
            inventory.filter(getFilterValues());
            inventory.renderGrid();
        }
    });
    document.getElementById('pagination').addEventListener('click', e => {
        if (e.target.tagName === 'A' && !e.target.classList.contains('disabled')) {
            e.preventDefault();
            const p = parseInt(e.target.getAttribute('data-page'));
            if (!isNaN(p)) inventory.setPage(p);
        }
    });
}

if (document.getElementById('inventory-grid')) {
    loadVehicles().then(setupFilters);
}
