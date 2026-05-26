async function loadServices() {
    const res = await fetch('services.json');
    const data = await res.json();
    const grid = document.getElementById('services-grid');
    grid.innerHTML = data.map(service => `
        <div class="card">
            <div style="font-size:36px; margin-bottom:10px;">${service.icon}</div>
            <h3>${service.title}</h3>
            <p class="text-muted">${service.desc}</p>
        </div>
    `).join('');
}

if (document.getElementById('services-grid')) {
    loadServices();
}
