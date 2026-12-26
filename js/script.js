'use strict';

const nav = document.querySelector('nav')

function menu() {
    if (nav.style.display == 'none') {
        nav.style.display = 'grid'
    } else {
        nav.style.display = 'none'
    }
}
