// CARRUSEL IMÁGENES
let indiceImagen = 0;
const totalImagenes = 3;

function moverCarrusel(indice) {
    const pista = document.getElementById('pista');
    const puntitos = document.querySelectorAll('.punto');

    if (!pista) return;

    if (indice < 0) {
        indiceImagen = totalImagenes - 1;
    } else if (indice >= totalImagenes) {
        indiceImagen = 0;
    } else {
        indiceImagen = indice;
    }

    pista.style.transform = `translateX(calc(-${indiceImagen * 100}% - ${indiceImagen * 20}px))`;

    puntitos.forEach(p => p.classList.remove('activo'));
    if (puntitos[indiceImagen]) {
        puntitos[indiceImagen].classList.add('activo');
    }
}

// SWIPE/DRAG
let inicioX = 0;
let estaArrastrando = false;
let desplazamientoActual = 0;

function inicializarDragCarrusel() {
    const pista = document.getElementById('pista');
    if (!pista) return;

    pista.addEventListener('mousedown', (e) => {
        estaArrastrando = true;
        inicioX = e.clientX;
    });

    pista.addEventListener('mousemove', (e) => {
        if (!estaArrastrando) return;
        desplazamientoActual = e.clientX - inicioX;
    });

    pista.addEventListener('mouseup', () => {
        if (!estaArrastrando) return;
        evaluarDesplazamiento();
        estaArrastrando = false;
    });

    pista.addEventListener('mouseleave', () => {
        if (estaArrastrando) {
            evaluarDesplazamiento();
            estaArrastrando = false;
        }
    });

    pista.addEventListener('touchstart', (e) => {
        estaArrastrando = true;
        inicioX = e.touches[0].clientX;
    }, { passive: true });

    pista.addEventListener('touchmove', (e) => {
        if (!estaArrastrando) return;
        desplazamientoActual = e.touches[0].clientX - inicioX;
    }, { passive: true });

    pista.addEventListener('touchend', () => {
        if (!estaArrastrando) return;
        evaluarDesplazamiento();
        estaArrastrando = false;
    });
}

function evaluarDesplazamiento() {
    const umbral = 50;
    if (desplazamientoActual < -umbral) {
        moverCarrusel(indiceImagen + 1);
    } else if (desplazamientoActual > umbral) {
        moverCarrusel(indiceImagen - 1);
    }
    desplazamientoActual = 0;
}

// CARRUSEL VIDEOS
let indiceVideo = 0;
const totalVideos = 3;

function reproducirVideoActual() {
    const pistaVideos = document.getElementById('pista-videos');
    const puntitosVideo = document.querySelectorAll('.punto-video');

    if (!pistaVideos) return;

    pistaVideos.style.transform = `translateX(calc(-${indiceVideo * 100}% - ${indiceVideo * 20}px))`;

    puntitosVideo.forEach(p => p.classList.remove('activo'));
    if (puntitosVideo[indiceVideo]) {
        puntitosVideo[indiceVideo].classList.add('activo');
    }

    for (let i = 0; i < totalVideos; i++) {
        const v = document.getElementById(`vid-${i}`);
        if (!v) continue;

        if (i === indiceVideo) {
            v.muted = true;
            const intentarReproducir = () => {
                v.currentTime = 0;
                let promesa = v.play();
                if (promesa !== undefined) {
                    promesa.catch(() => {
                        v.load();
                        v.play().catch(e => console.log("Video esperando interacción:", e));
                    });
                }
            };

            if (v.readyState >= 2) {
                intentarReproducir();
            } else {
                v.addEventListener('canplay', intentarReproducir, { once: true });
                v.load();
            }
        } else {
            v.pause();
        }
    }
}

function moverCarruselVideo(indice) {
    if (indice < 0) {
        indiceVideo = totalVideos - 1;
    } else if (indice >= totalVideos) {
        indiceVideo = 0;
    } else {
        indiceVideo = indice;
    }
    reproducirVideoActual();
}

// INTERACTIVIDAD Y NAVEGACIÓN
document.addEventListener('DOMContentLoaded', () => {
    const btnMarcas = document.getElementById('btn-marcas');
    const btnVerTodas = document.getElementById('btn-ver-todas');
    const contenidoHome = document.getElementById('contenido-home');
    const vistaMarcas = document.getElementById('vista-marcas');
    const vistaRetornables = document.getElementById('vista-retornables');
    const btnHomeLogo = document.getElementById('btn-home-logo');

    const btnRegistrate = document.querySelector('.btn-registrate');
    const vistaRegistro = document.getElementById('vista-registro');
    const headerContainer = document.querySelector('.header-container');
    const pantallaCarga = document.getElementById('pantalla-carga');

    const btnDescubrirRetornable = document.getElementById('btn-descubrir-retornable');
    const itemSubRetornables = document.getElementById('item-sub-retornables');
    const menuDescubreLi = document.getElementById('menu-descubre-li');
    const retornadoresHome = document.querySelectorAll('.btn-retornar-home');

    // TARJETA DE "SÉ RETORNABLE" EN EXPERIENCIAS (Capturamos la tarjeta y su botón)
    const cardSeRetornable = document.getElementById('card-se-retornable');
    const btnSeRetornableMas = document.getElementById('btn-se-retornable-mas');

    inicializarDragCarrusel();

    function limpiarEstadosMenu() {
        if (btnMarcas) btnMarcas.classList.remove('activo-link');
        if (menuDescubreLi) menuDescubreLi.classList.remove('seccion-activa');
        if (itemSubRetornables) itemSubRetornables.classList.remove('sub-item-activo');
    }

    function reiniciarPagina(e) {
        if (e) e.preventDefault();
        window.location.reload();
    }

    function abrirMarcas(e) {
        if (e) e.preventDefault();
        limpiarEstadosMenu();
        if (contenidoHome) contenidoHome.classList.add('oculto');
        if (vistaRegistro) vistaRegistro.classList.add('oculto');
        if (vistaRetornables) vistaRetornables.classList.add('oculto');
        if (headerContainer) headerContainer.classList.remove('oculto');
        if (vistaMarcas) vistaMarcas.classList.remove('oculto');
        
        if (btnMarcas) btnMarcas.classList.add('activo-link');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function abrirRetornables(e) {
        if (e) e.preventDefault();

        if (pantallaCarga) pantallaCarga.classList.remove('oculto');

        setTimeout(() => {
            if (pantallaCarga) pantallaCarga.classList.add('oculto');
            if (contenidoHome) contenidoHome.classList.add('oculto');
            if (vistaMarcas) vistaMarcas.classList.add('oculto');
            if (vistaRegistro) vistaRegistro.classList.add('oculto');
            if (headerContainer) headerContainer.classList.remove('oculto');

            if (vistaRetornables) vistaRetornables.classList.remove('oculto');

            limpiarEstadosMenu();
            
            // ACTIVA LÍNEA NEGRA EN "DESCUBRE", NEGRITA Y FLECHA EN "RETORNABLES"
            if (menuDescubreLi) menuDescubreLi.classList.add('seccion-activa');
            if (itemSubRetornables) itemSubRetornables.classList.add('sub-item-activo');

            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 600);
    }

    function abrirRegistro(e) {
        if (e) e.preventDefault();

        if (btnRegistrate) btnRegistrate.classList.add('cargando');

        setTimeout(() => {
            if (btnRegistrate) btnRegistrate.classList.remove('cargando');

            if (contenidoHome) contenidoHome.classList.add('oculto');
            if (vistaMarcas) vistaMarcas.classList.add('oculto');
            if (vistaRetornables) vistaRetornables.classList.add('oculto');
            if (headerContainer) headerContainer.classList.add('oculto');

            if (pantallaCarga) pantallaCarga.classList.remove('oculto');

            setTimeout(() => {
                if (pantallaCarga) pantallaCarga.classList.add('oculto');
                if (vistaRegistro) vistaRegistro.classList.remove('oculto');
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }, 800);

        }, 600);
    }

    // EVENTOS DE CLIC
    if (btnHomeLogo) btnHomeLogo.addEventListener('click', reiniciarPagina);
    
    retornadoresHome.forEach(el => {
        el.addEventListener('click', reiniciarPagina);
    });

    if (btnMarcas) btnMarcas.addEventListener('click', abrirMarcas);
    if (btnVerTodas) btnVerTodas.addEventListener('click', abrirMarcas);

    // EVENTOS PARA IR A RETORNABLES (DESDE EL SUBMENÚ, EL BANNER Y LA TARJETA DE EXPERIENCIAS)
    if (btnDescubrirRetornable) {
        btnDescubrirRetornable.addEventListener('click', abrirRetornables);
    }

    if (itemSubRetornables) {
        itemSubRetornables.addEventListener('click', abrirRetornables);
    }

    if (cardSeRetornable) {
        cardSeRetornable.addEventListener('click', abrirRetornables);
    }

    if (btnSeRetornableMas) {
        btnSeRetornableMas.addEventListener('click', abrirRetornables);
    }

    if (btnRegistrate) {
        btnRegistrate.addEventListener('click', abrirRegistro);
    }

    for (let i = 0; i < totalVideos; i++) {
        const v = document.getElementById(`vid-${i}`);
        if (v) {
            v.addEventListener('ended', () => {
                moverCarruselVideo(indiceVideo + 1);
            });

            v.addEventListener('timeupdate', () => {
                if (v.duration && v.currentTime >= v.duration - 0.3) {
                    if (!v.dataset.cambiando) {
                        v.dataset.cambiando = "true";
                        moverCarruselVideo(indiceVideo + 1);
                        setTimeout(() => { delete v.dataset.cambiando; }, 1000);
                    }
                }
            });
        }
    }

    setTimeout(() => {
        reproducirVideoActual();
    }, 100);
});

document.addEventListener('keydown', function (evento) {
    if (evento.key === 'ArrowRight' || evento.key === 'ArrowDown') {
        moverCarrusel(indiceImagen + 1);
    } else if (evento.key === 'ArrowLeft' || evento.key === 'ArrowUp') {
        moverCarrusel(indiceImagen - 1);
    }
});