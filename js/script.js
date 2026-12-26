'use strict';

const nav = document.querySelector('nav')

function menu() {
    if (nav.style.display === 'grid') {
        nav.style.display = 'none'
    } else {
        nav.style.display = 'grid'
    }
}

function ajustarMenu() {
    if (window.innerWidth > 550) {
        nav.style.removeProperty('display')
    } else if (nav.style.display !== 'grid') {
        nav.style.display = 'none'
    }
}

ajustarMenu()
window.addEventListener('resize', ajustarMenu)
