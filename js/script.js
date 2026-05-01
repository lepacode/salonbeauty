const hamburgerBtn = document.getElementById('headerHamburgerBtn');
const mobileMenu = document.getElementById('headerMobileMenu');
const mobileOverlay = document.getElementById('headerMobileOverlay');
let menuOpen = false;

function toggleMenu() {
    if (menuOpen) {
        closeMenu();
    } else {
        openMenu();
    }
}

function openMenu() {
    menuOpen = true;
    hamburgerBtn.classList.add('active');
    mobileMenu.classList.add('active');
    mobileOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeMenu() {
    menuOpen = false;
    hamburgerBtn.classList.remove('active');
    mobileMenu.classList.remove('active');
    mobileOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

hamburgerBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMenu();
});

mobileOverlay.addEventListener('click', closeMenu);


document.querySelectorAll('.header-mobile-nav-item').forEach(item => {
    item.addEventListener('click', function (e) {
        e.preventDefault();
        if (menuOpen) toggleMenu();
    });
});

document.querySelectorAll('.btn-hero').forEach(btn => {
    btn.addEventListener('click', function (e) {
        e.preventDefault();
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);
    });
});

// Slider Logic
const slides = document.querySelectorAll('.hero-slide');
let currentSlide = 0;

function nextSlide() {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
}

if (slides.length > 0) {
    setInterval(nextSlide, 3000);
}


// ---- sobre nosotros ------


(function () {
    "use strict";

    var fondo = document.getElementById("sobrenos__fondo");
    var encabezado = document.getElementById("sobrenos__encabezado");
    var cartaUno = document.getElementById("sobrenos__carta_uno");
    var cartaDos = document.getElementById("sobrenos__carta_dos");
    var separador = document.getElementById("sobrenos__separador");
    var texto = document.getElementById("sobrenos__texto");
    var decorador = document.getElementById("sobrenos__decorador");

    var elementos = [
        { el: fondo, delay: 0 },
        { el: encabezado, delay: 100 },
        { el: cartaUno, delay: 200 },
        { el: cartaDos, delay: 300 },
        { el: separador, delay: 350 },
        { el: texto, delay: 400 },
        { el: decorador, delay: 500 }
    ];

    function activarAnimaciones() {
        for (var i = 0; i < elementos.length; i++) {
            (function (index) {
                var itemParaDelay = elementos[index];
                setTimeout(function () {
                    var item = elementos[index];
                    if (item && item.el) {
                        item.el.classList.add(item.el.id + "_visible");
                    }
                }, itemParaDelay.delay);
            })(i);
        }
    }

    var observador = new IntersectionObserver(
        function (entries) {
            for (var i = 0; i < entries.length; i++) {
                if (entries[i].isIntersecting) {
                    activarAnimaciones();
                    observador.disconnect();
                    break;
                }
            }
        },
        { threshold: 0.15 }
    );

    var seccion = document.getElementById("sobrenos");
    if (seccion) observador.observe(seccion);

    // Observer para la sección de Servicios
    var observerServicios = new IntersectionObserver(
        function (entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    var header = document.getElementById("servicios__header");
                    if (header) header.classList.add("servicios__header_visible");
                    observerServicios.disconnect();
                }
            });
        },
        { threshold: 0.15 }
    );

    var sectionServicios = document.getElementById("servicios");
    if (sectionServicios) observerServicios.observe(sectionServicios);

    // Observer para la sección de Asistencia
    var observerAsistencia = new IntersectionObserver(
        function (entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    var header = document.getElementById("asistencia__header");
                    if (header) header.classList.add("asistencia__header_visible");
                    observerAsistencia.disconnect();
                }
            });
        },
        { threshold: 0.15 }
    );

    var sectionAsistencia = document.getElementById("asistencia");
    if (sectionAsistencia) observerAsistencia.observe(sectionAsistencia);

    /* Efecto parallax suave al mover el ratón sobre las cartas */
    var cartasContenedor = document.getElementById("sobrenos__cartas");

    if (cartasContenedor) {
        cartasContenedor.addEventListener("mousemove", function (e) {
            var rect = cartasContenedor.getBoundingClientRect();
            var centroX = rect.left + rect.width / 2;
            var centroY = rect.top + rect.height / 2;
            var deltaX = (e.clientX - centroX) / rect.width;
            var deltaY = (e.clientY - centroY) / rect.height;

            if (cartaUno) {
                cartaUno.style.transform =
                    "translateY(-50%) rotate(-8deg) scale(1) translate(" +
                    (deltaX * -8) + "px, " + (deltaY * -8) + "px)";
            }

            if (cartaDos) {
                cartaDos.style.transform =
                    "translateY(-50%) rotate(6deg) scale(1) translate(" +
                    (deltaX * 8) + "px, " + (deltaY * 8) + "px)";
            }
        });

        cartasContenedor.addEventListener("mouseleave", function () {
            if (cartaUno) cartaUno.style.transform = "";
            if (cartaDos) cartaDos.style.transform = "";
        });
    }
    // Observer para la seccin Testimonios
    const headerTestimonio = document.getElementById('testimonio__header');
    if (headerTestimonio) {
        const observerTestimonio = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    headerTestimonio.classList.add('testimonio__header_visible');
                }
            });
        }, { threshold: 0.1 });
        observerTestimonio.observe(headerTestimonio);
    }

    // Observer para la sección de Galería
    var observerGaleria = new IntersectionObserver(
        function (entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    var header = document.getElementById("galeria__header");
                    if (header) header.classList.add("galeria__header_visible");
                    observerGaleria.disconnect();
                }
            });
        },
        { threshold: 0.15 }
    );

    var sectionGaleria = document.getElementById("galeria");
    if (sectionGaleria) observerGaleria.observe(sectionGaleria);
})();



// ------------- testimonios ----------------------



(function () {
    'use strict';

    /* ── Elementos ── */
    var seccion = document.querySelector('.testimonio__seccion');
    var pista = seccion.querySelector('.testimonio__pista');
    var externa = seccion.querySelector('.testimonio__pista-externa');
    var cards = Array.from(seccion.querySelectorAll('.testimonio__card'));
    var btnIzq = seccion.querySelector('.testimonio__flecha--izq');
    var btnDer = seccion.querySelector('.testimonio__flecha--der');
    var contenedor = seccion.querySelector('.testimonio__puntos');

    /* ── Estado ── */
    var indice = 0;
    var total = cards.length;
    var intervalo = null;
    var PAUSA = 4200;
    var VISIBLE = 1;

    /* ── Detecta cuántas cards se ven ── */
    function calcularVisible() {
        var w = window.innerWidth;
        if (w >= 1024) return 3;
        if (w >= 768) return 2;
        return 1;
    }

    /* ── Máximo índice de desplazamiento ── */
    function maxIndice() {
        return Math.max(0, total - VISIBLE);
    }

    /* ── Ajusta ancho de cards dinámicamente ── */
    function ajustarCards() {
        VISIBLE = calcularVisible();
        var gap = 24;
        var totalGap = gap * (VISIBLE - 1);
        var anchoExt = externa.offsetWidth;
        var anchoCard = Math.floor((anchoExt - totalGap) / VISIBLE);

        cards.forEach(function (c) {
            c.style.width = anchoCard + 'px';
            c.style.minWidth = anchoCard + 'px';
        });

        /* Clamp índice para que no quede fuera de rango */
        if (indice > maxIndice()) indice = maxIndice();
        mover(indice, false);
        renderPuntos();
    }

    /* ── Mover carrusel (Infinito) ── */
    function mover(nuevo, animado) {
        if (animado === undefined) animado = true;

        var max = maxIndice();
        if (nuevo < 0) {
            nuevo = max;
        } else if (nuevo > max) {
            nuevo = 0;
        }

        indice = nuevo;

        var gap = 24;
        var anchoCard = cards[0] ? cards[0].offsetWidth : 0;
        var offset = indice * (anchoCard + gap);

        if (!animado) {
            pista.style.transition = 'none';
        } else {
            pista.style.transition = 'transform 0.45s cubic-bezier(0.4, 0, 0.2, 1)';
        }

        pista.style.transform = 'translateX(-' + offset + 'px)';
        actualizarUI();
    }

    /* ── Actualizar botones y puntos ── */
    function actualizarUI() {
        // En modo infinito no desactivamos botones
        btnIzq.disabled = false;
        btnDer.disabled = false;

        var puntos = contenedor.querySelectorAll('.testimonio__punto');
        puntos.forEach(function (p, i) {
            p.classList.toggle('testimonio__punto--activo', i === indice);
        });
    }

    /* ── Renderizar puntos ── */
    function renderPuntos() {
        contenedor.innerHTML = '';
        var num = maxIndice() + 1;
        for (var i = 0; i < num; i++) {
            var btn = document.createElement('button');
            btn.className = 'testimonio__punto' + (i === indice ? ' testimonio__punto--activo' : '');
            btn.setAttribute('aria-label', 'Ir al testimonio ' + (i + 1));
            btn.setAttribute('role', 'tab');
            btn.dataset.idx = i;
            btn.addEventListener('click', (function (idx) {
                return function () { mover(idx); reiniciarAuto(); };
            })(i));
            contenedor.appendChild(btn);
        }
    }

    /* ── Auto-avance ── */
    function iniciarAuto() {
        intervalo = setInterval(function () {
            var siguiente = indice >= maxIndice() ? 0 : indice + 1;
            mover(siguiente);
        }, PAUSA);
    }

    function detenerAuto() { clearInterval(intervalo); }

    function reiniciarAuto() {
        detenerAuto();
        iniciarAuto();
    }

    /* ── Eventos de flechas ── */
    btnIzq.addEventListener('click', function () {
        mover(indice - 1);
        reiniciarAuto();
    });

    btnDer.addEventListener('click', function () {
        mover(indice + 1);
        reiniciarAuto();
    });

    /* ── Pausa al hacer hover (desktop) ── */
    seccion.addEventListener('mouseenter', detenerAuto);
    seccion.addEventListener('mouseleave', iniciarAuto);

    /* ── Touch / swipe ── */
    var touchX = 0;
    var touchY = 0;
    var arrastrado = false;
    var umbral = 50;

    pista.addEventListener('touchstart', function (e) {
        touchX = e.touches[0].clientX;
        touchY = e.touches[0].clientY;
        arrastrado = false;
        detenerAuto();
    }, { passive: true });

    pista.addEventListener('touchmove', function (e) {
        var dx = Math.abs(e.touches[0].clientX - touchX);
        var dy = Math.abs(e.touches[0].clientY - touchY);
        if (dx > dy) {
            arrastrado = true;
        }
    }, { passive: true });

    pista.addEventListener('touchend', function (e) {
        if (!arrastrado) { iniciarAuto(); return; }
        var diff = e.changedTouches[0].clientX - touchX;
        if (Math.abs(diff) >= umbral) {
            if (diff < 0) {
                mover(indice + 1);
            } else {
                mover(indice - 1);
            }
        }
        iniciarAuto();
    }, { passive: true });

    /* ── Drag con mouse (desktop) ── */
    var dragging = false;
    var startX = 0;

    pista.addEventListener('mousedown', function (e) {
        dragging = true;
        startX = e.clientX;
        pista.style.cursor = 'grabbing';
        detenerAuto();
        e.preventDefault();
    });

    window.addEventListener('mousemove', function (e) {
        if (!dragging) return;
    });

    window.addEventListener('mouseup', function (e) {
        if (!dragging) return;
        dragging = false;
        pista.style.cursor = 'grab';
        var diff = e.clientX - startX;
        if (Math.abs(diff) >= umbral) {
            mover(diff < 0 ? indice + 1 : indice - 1);
        }
        iniciarAuto();
    });

    /* ── Teclado ── */
    seccion.setAttribute('tabindex', '0');
    seccion.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') { mover(indice - 1); reiniciarAuto(); }
        if (e.key === 'ArrowRight') { mover(indice + 1); reiniciarAuto(); }
    });

    /* ── Resize ── */
    var resizeTimer;
    window.addEventListener('resize', function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(ajustarCards, 120);
    });

    /* ── Init ── */
    ajustarCards();
    iniciarAuto();

})();


// ----------------- testimonios ---------------------


(function () {
    'use strict';

    var items = document.querySelectorAll('.galeria__item');
    var lightbox = document.getElementById('galeriaLightbox');
    var lightboxImg = document.getElementById('galeriaImg');
    var lightboxClose = document.getElementById('galeriaCerrar');
    var lightboxPrev = document.getElementById('galeriaPrev');
    var lightboxNext = document.getElementById('galeriaNext');
    var lightboxCounter = document.getElementById('galeriaContador');
    var currentIndex = 0;
    var totalItems = items.length;
    var touchStartX = 0;
    var touchEndX = 0;
    var isDragging = false;

    function openLightbox(index) {
        currentIndex = index;
        updateLightboxImage();
        lightbox.classList.add('galeria__lightbox--activo');
        lightbox.style.display = 'flex';
        requestAnimationFrame(function () {
            lightbox.style.opacity = '1';
        });
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.style.opacity = '0';
        setTimeout(function () {
            lightbox.classList.remove('galeria__lightbox--activo');
            lightbox.style.display = 'none';
            document.body.style.overflow = '';
        }, 300);
    }

    function updateLightboxImage() {
        var item = items[currentIndex];
        var img = item.querySelector('img');
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCounter.textContent = (currentIndex + 1) + ' / ' + totalItems;
    }

    function navigatePrev() {
        currentIndex = (currentIndex - 1 + totalItems) % totalItems;
        updateLightboxImage();
    }

    function navigateNext() {
        currentIndex = (currentIndex + 1) % totalItems;
        updateLightboxImage();
    }

    // Click on items
    for (var i = 0; i < items.length; i++) {
        items[i].addEventListener('click', function () {
            var idx = parseInt(this.getAttribute('data-index'), 10);
            openLightbox(idx);
        });
    }

    // Close button
    lightboxClose.addEventListener('click', closeLightbox);

    // Arrow buttons
    lightboxPrev.addEventListener('click', navigatePrev);
    lightboxNext.addEventListener('click', navigateNext);

    // Click outside image to close
    lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox || e.target.classList.contains('galeria__lightbox-wrapper')) {
            closeLightbox();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', function (e) {
        if (!lightbox.classList.contains('galeria__lightbox--activo')) return;
        if (e.key === 'Escape' || e.key === 'Esc') {
            closeLightbox();
        } else if (e.key === 'ArrowLeft') {
            navigatePrev();
        } else if (e.key === 'ArrowRight') {
            navigateNext();
        }
    });

    // Touch / Swipe support
    lightbox.addEventListener('touchstart', function (e) {
        touchStartX = e.changedTouches[0].screenX;
        isDragging = true;
    }, { passive: true });

    lightbox.addEventListener('touchmove', function (e) {
        if (!isDragging) return;
        touchEndX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightbox.addEventListener('touchend', function (e) {
        if (!isDragging) return;
        isDragging = false;
        var diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                navigateNext();
            } else {
                navigatePrev();
            }
        }
    }, { passive: true });
})();





// -------------- contacto ------------------


(function () {
    "use strict";

    var form = document.getElementById("contacto__form");
    var nombre = document.getElementById("contacto__nombre");
    var mensaje = document.getElementById("contacto__mensaje");
    var messageBox = document.getElementById("contacto__message");

    function contacto__showMessage(text, type) {
        messageBox.textContent = text;
        messageBox.className = "contacto__message";
        messageBox.classList.add("contacto__message--" + type);
        setTimeout(function () {
            messageBox.className = "contacto__message";
            messageBox.textContent = "";
        }, 5000);
    }

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        var nombreVal = nombre.value.trim();
        var mensajeVal = mensaje.value.trim();

        if (!nombreVal || !mensajeVal) {
            contacto__showMessage(
                "Por favor, completa todos los campos.",
                "error"
            );
            return;
        }

        if (nombreVal.length < 2) {
            contacto__showMessage(
                "El nombre debe tener al menos 2 caracteres.",
                "error"
            );
            return;
        }

        if (mensajeVal.length < 10) {
            contacto__showMessage(
                "El mensaje debe tener al menos 10 caracteres.",
                "error"
            );
            return;
        }

        // Aquí iría la lógica de envío real (fetch, etc.)
        console.log("Enviar:", { nombre: nombreVal, mensaje: mensajeVal });

        contacto__showMessage(
            "¡Mensaje enviado correctamente! Te contactaremos pronto.",
            "success"
        );
        form.reset();
    });
})();

// Particle Generation Logic
(function () {
    const container = document.getElementById('particles-container');
    if (!container) return;

    const particleCount = 15;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';

        // Get size from CSS variables
        const minSize = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--particle-size-min')) || 4;
        const varSize = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--particle-size-var')) || 4;
        const size = (Math.random() * varSize + minSize) + 'px';
        particle.style.width = size;
        particle.style.height = size;

        // Random horizontal position
        particle.style.left = Math.random() * 100 + 'vw';

        // Random animation duration between 10s and 25s
        const duration = Math.random() * 15 + 10 + 's';
        particle.style.animationDuration = duration;

        // Random animation delay
        particle.style.animationDelay = Math.random() * 20 + 's';

        container.appendChild(particle);
    }
})();