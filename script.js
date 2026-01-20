// script-luxury.js - Versão Luxuosa

let currentPage = 'home';
let currentCategory = 'all';
let favorites = [];

// ============================================================================
// INICIALIZAÇÃO
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
    initializeNavigation();
    initializeScrollButton();
    initializeMobileMenu();
    renderPackages();
    updateActiveNavLinks();
});

// ============================================================================
// NAVEGAÇÃO
// ============================================================================

function navigateTo(page) {
    currentPage = page;
    
    document.querySelectorAll('.page').forEach(p => {
        p.classList.remove('active');
    });
    
    const pageElement = document.getElementById(`${page}Page`);
    if (pageElement) {
        pageElement.classList.add('active');
    }
    
    updateActiveNavLinks();
    scrollToTop();
    closeMobileMenu();
}

function initializeNavigation() {
    updateActiveNavLinks();
}

function updateActiveNavLinks() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === currentPage) {
            link.classList.add('active');
        }
    });
    
    document.querySelectorAll('.nav-link-mobile').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === currentPage) {
            link.classList.add('active');
        }
    });
}

// ============================================================================
// MENU MOBILE
// ============================================================================

function initializeMobileMenu() {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');
    
    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            mobileNav.classList.toggle('active');
        });
    }
}

function closeMobileMenu() {
    const mobileNav = document.getElementById('mobileNav');
    if (mobileNav) {
        mobileNav.classList.remove('active');
    }
}

// ============================================================================
// CATÁLOGO DE PACOTES
// ============================================================================

function renderPackages() {
    const grid = document.getElementById('packagesGrid');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    const filtered = getFilteredPackages();
    
    if (filtered.length === 0) {
        document.getElementById('noResults').style.display = 'block';
        document.getElementById('resultsCount').textContent = 'Nenhum destino encontrado';
        return;
    }
    
    document.getElementById('noResults').style.display = 'none';
    document.getElementById('resultsCount').textContent = `Exibindo ${filtered.length} ${filtered.length === 1 ? 'destino exclusivo' : 'destinos exclusivos'}`;
    
    filtered.forEach(pkg => {
        const card = createPackageCard(pkg);
        grid.appendChild(card);
    });
}

function createPackageCard(pkg) {
    const card = document.createElement('div');
    card.className = 'package-card';
    
    const isFavorite = favorites.includes(pkg.id);
    
    card.innerHTML = `
        <div class="package-image-wrapper">
            <img src="${pkg.image}" alt="${pkg.destination}" class="package-image">
            <div class="package-overlay"></div>
            ${pkg.featured ? '<div class="featured-badge">Destaque</div>' : ''}
            <div class="rating-badge">
                <span class="rating-star">★</span>
                <span style="font-weight: 600; color: #1a1611;">${pkg.rating}</span>
            </div>
            <button class="favorite-btn ${isFavorite ? 'active' : ''}" onclick="toggleFavorite(${pkg.id})">
                <svg viewBox="0 0 24 24" fill="${isFavorite ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
            </button>
        </div>
        <div class="package-content">
            <div class="package-header">
                <h3 class="package-title">${pkg.destination}</h3>
                <span class="category-badge">${pkg.category}</span>
            </div>
            <p class="package-description">${pkg.description}</p>
            <div class="package-highlights">
                ${pkg.highlights.slice(0, 2).map(h => `
                    <div class="highlight-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                            <polyline points="22 4 12 14.01 9 11.01"/>
                        </svg>
                        <span>${h}</span>
                    </div>
                `).join('')}
            </div>
            <div class="package-footer">
                <div class="package-price-info">
                    <div class="package-price-label">A partir de</div>
                    <div class="package-price">R$ ${pkg.price.toLocaleString('pt-BR')}</div>
                    <div class="package-duration">${pkg.duration}</div>
                </div>
                <button class="package-btn">Reservar</button>
            </div>
        </div>
    `;
    
    return card;
}

function getFilteredPackages() {
    const searchQuery = document.getElementById('searchInput')?.value.toLowerCase() || '';
    
    return travelPackages.filter(pkg => {
        const matchesSearch = pkg.destination.toLowerCase().includes(searchQuery) ||
                            pkg.country.toLowerCase().includes(searchQuery);
        const matchesCategory = currentCategory === 'all' || pkg.category === currentCategory;
        
        return matchesSearch && matchesCategory;
    });
}

function filterPackages() {
    renderPackages();
}

function filterByCategory(category) {
    currentCategory = category;
    
    document.querySelectorAll('.chip').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-category') === category) {
            btn.classList.add('active');
        }
    });
    
    renderPackages();
}

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(fav => fav !== id);
    } else {
        favorites.push(id);
    }
    
    renderPackages();
}

// ============================================================================
// SCROLL
// ============================================================================

function initializeScrollButton() {
    const scrollBtn = document.getElementById('scrollTopBtn');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    });
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ============================================================================
// LOGIN
// ============================================================================

function handleLogin(event) {
    event.preventDefault();
    alert('Funcionalidade de login ainda não implementada. Este é um projeto de estudos!');
    return false;
}