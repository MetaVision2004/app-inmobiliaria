import './style.css';

import { API } from "./js/api.js";

// ============================================
// NAVBAR FUNCTIONALITY
// ============================================

function initNavbar() {
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');

    // Toggle menú móvil
    menuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    // Cerrar menú móvil al hacer click en un link
    const mobileLinks = mobileMenu.querySelectorAll('a, button');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });
}

// ============================================
// HERO GALLERY FUNCTIONALITY
// ============================================

function initHeroGallery() {
    const mainImage = document.getElementById('heroMainImage');
    const thumbs = document.querySelectorAll('[data-hero-image]');

    if (!mainImage || thumbs.length === 0) return;

    thumbs.forEach(thumb => {
        thumb.addEventListener('click', () => {
            const nextSrc = thumb.getAttribute('data-hero-image');
            if (!nextSrc) return;
            mainImage.src = nextSrc;
            thumbs.forEach(item => item.classList.remove('is-active'));
            thumb.classList.add('is-active');
        });
    });
}

// ============================================
// ETAPAS FUNCTIONALITY
// ============================================

function renderEtapas(etapas) {
    const container = document.getElementById('etapas-container');

    if (etapas.length === 0) {
        container.innerHTML = '<p class="col-span-full text-center text-gray-500">No hay etapas disponibles.</p>';
        return;
    }

    const html = etapas.map(eetapa => `
        <div class="etapa-card">
            <p>${eetapa.descripcion}</p>
            <p>Estado: ${eetapa.nombre_etapa}</p>
        </div>
    `).join('');
    container.innerHTML = html;
}

async function cargarEtapas() {
    try {
        const container = document.getElementById('etapas-container');
        container.innerHTML = '<div class="col-span-full text-center py-12"><p class="text-gray-500">Cargando etapas...</p></div>';
        const etapas = await API.getEtapas();
        renderEtapas(etapas);
    } catch (err) {
        console.error('Error al cargar etapas:', err);
        const container = document.getElementById('etapas-container');
        container.innerHTML = '<p>Error al cargar etapas. Intente nuevamente más tarde.</p>';
    }
}

// ============================================
// INICIALIZACIÓN
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Aplicación inmobiliaria iniciada');
    initNavbar();
    initHeroGallery();
    cargarEtapas();
})
