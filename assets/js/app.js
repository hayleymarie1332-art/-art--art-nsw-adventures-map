// Everything Anywhere to Nowhere - App Logic
document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

function initApp() {
    renderPlaces(places);
    updateStats();
    setupEventListeners();
}

function renderPlaces(placesToRender) {
    const container = document.getElementById('placesGrid');
    const emptyState = document.getElementById('emptyState');

    container.innerHTML = '';

    if (placesToRender.length === 0) {
        container.style.display = 'none';
        emptyState.style.display = 'block';
        return;
    }

    container.style.display = 'grid';
    emptyState.style.display = 'none';

    placesToRender.forEach((place, index) => {
        const card = createPlaceCard(place);
        card.style.animationDelay = `${index * 0.03}s`;
        container.appendChild(card);
    });
}

function createPlaceCard(place) {
    const card = document.createElement('div');
    card.className = 'place-card';
    card.setAttribute('data-category', place.category);

    const config = categoryConfig[place.category] || { label: place.category, icon: '📍', color: '#888' };

    const statusHTML = place.status === 'visited' 
        ? '<span class="status-badge status-visited">✓ Visited</span>'
        : '<span class="status-badge status-saved">🔖 To Visit</span>';

    card.innerHTML = `
        <div class="place-header">
            <h3 class="place-name">${config.icon} ${place.name}</h3>
            <span class="place-category-badge badge-${place.category}">${config.label}</span>
        </div>
        <div class="place-location">${place.location}</div>
        <div class="place-notes">${place.notes}</div>
        <div class="place-status">
            ${statusHTML}
        </div>
    `;

    return card;
}

function updateStats() {
    document.getElementById('totalCount').textContent = places.length;
    document.getElementById('visitedCount').textContent = getVisitedCount();
    document.getElementById('savedCount').textContent = getSavedCount();
}

function setupEventListeners() {
    // Filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Update active state
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            // Filter places
            const category = this.dataset.filter;
            const searchQuery = document.getElementById('searchInput').value;

            let filtered = category === 'all' ? places : getPlacesByCategory(category);

            // Apply search if exists
            if (searchQuery) {
                filtered = filtered.filter(place => 
                    place.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    place.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    place.notes.toLowerCase().includes(searchQuery.toLowerCase())
                );
            }

            renderPlaces(filtered);
        });
    });

    // Search input
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', function() {
        const query = this.value.toLowerCase();
        const activeCategory = document.querySelector('.filter-btn.active').dataset.filter;

        let filtered = activeCategory === 'all' ? places : getPlacesByCategory(activeCategory);

        if (query) {
            filtered = filtered.filter(place => 
                place.name.toLowerCase().includes(query) ||
                place.location.toLowerCase().includes(query) ||
                place.notes.toLowerCase().includes(query)
            );
        }

        renderPlaces(filtered);
    });
}
