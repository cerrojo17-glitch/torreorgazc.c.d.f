// Menú hamburguesa en móviles
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('activo');
    });
}

// Slider de fotos de noticias
const sliderFotos = document.getElementById('sliderFotos');
const prevFoto = document.getElementById('prevFoto');
const nextFoto = document.getElementById('nextFoto');

if (sliderFotos && prevFoto && nextFoto) {
    const slides = Array.from(sliderFotos.querySelectorAll('.slide-foto'));
    let indiceActual = 0;

    function mostrarSlide(indice) {
        slides.forEach((s, i) => {
            s.classList.toggle('activa', i === indice);
        });
    }

    prevFoto.addEventListener('click', () => {
        indiceActual = (indiceActual - 1 + slides.length) % slides.length;
        mostrarSlide(indiceActual);
    });

    nextFoto.addEventListener('click', () => {
        indiceActual = (indiceActual + 1) % slides.length;
        mostrarSlide(indiceActual);
    });

    // Cambio automático cada 6 segundos
    setInterval(() => {
        indiceActual = (indiceActual + 1) % slides.length;
        mostrarSlide(indiceActual);
    }, 6000);
}

// Filtros de galería
document.addEventListener('DOMContentLoaded', function() {
    const filtrosBtns = document.querySelectorAll('.filtro-btn');
    const galeriaItems = document.querySelectorAll('.galeria-item');
    
    filtrosBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remover clase activo de todos los botones
            filtrosBtns.forEach(b => b.classList.remove('activo'));
            // Añadir clase activo al botón clickeado
            this.classList.add('activo');
            
            const album = this.getAttribute('data-album');
            
            galeriaItems.forEach(item => {
                if (album === 'todos') {
                    item.style.display = 'block';
                } else {
                    if (item.getAttribute('data-album') === album) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                }
            });
        });
    });
    
    // Click en imagen para ampliar (opcional - lightbox simple)
    galeriaItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            const lightbox = document.createElement('div');
            lightbox.className = 'lightbox';
            lightbox.innerHTML = `
                <div class="lightbox-content">
                    <span class="lightbox-close">&times;</span>
                    <img src="${img.src}" alt="${img.alt}">
                </div>
            `;
            document.body.appendChild(lightbox);
            
            lightbox.querySelector('.lightbox-close').addEventListener('click', function() {
                lightbox.remove();
            });
            
            lightbox.addEventListener('click', function(e) {
                if (e.target === lightbox) {
                    lightbox.remove();
                }
            });
        });
    });
});

// Filtros de noticias
document.addEventListener('DOMContentLoaded', function() {
    const filtrosBtns = document.querySelectorAll('.filtro-btn');
    const noticias = document.querySelectorAll('.noticia-card, .noticia-destacada');
    
    filtrosBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remover clase activo de todos los botones
            filtrosBtns.forEach(b => b.classList.remove('activo'));
            // Añadir clase activo al botón clickeado
            this.classList.add('activo');
            
            const categoria = this.getAttribute('data-categoria');
            
            noticias.forEach(noticia => {
                if (categoria === 'todas') {
                    noticia.style.display = 'block';
                } else {
                    if (noticia.getAttribute('data-categoria') === categoria) {
                        noticia.style.display = 'block';
                    } else {
                        noticia.style.display = 'none';
                    }
                }
            });
        });
    });
});

// ==================
// PARTIDOS Y CLASIFICACIÓN (página partidos.html)
// ==================
document.addEventListener('DOMContentLoaded', function () {
    console.log('DOM cargado - script partidos');

    const tbodyUltimos = document.getElementById('tbody-ultimos-resultados');
    const tbodyProximos = document.getElementById('tbody-proximos-partidos');
    const tbodyClasificacion = document.getElementById('tbody-clasificacion');

    // Si no estamos en partidos.html, no hacemos nada
    if (!tbodyUltimos || !tbodyProximos || !tbodyClasificacion) {
        console.log('No es partidos.html, salgo de la función');
        return;
    }

    console.log('Sí es partidos.html, intento cargar datos/partidos.json');

    fetch('datos/partidos.json')
        .then(function (response) {
            console.log('Respuesta fetch:', response.status);
            if (!response.ok) {
                throw new Error('No se pudo cargar datos/partidos.json');
            }
            return response.json();
        })
        .then(function (datos) {
            console.log('JSON cargado correctamente:', datos);

            // ----- Últimos resultados -----
            tbodyUltimos.innerHTML = '';
            datos.ultimos_resultados.forEach(function (partido) {
                const esTorreorgaz =
                    partido.local === 'CP Torreorgaz' ||
                    partido.visitante === 'CP Torreorgaz';

                const claseFila = esTorreorgaz ? 'fila-torreorgaz' : '';

                const filaHTML = `
                    <tr class="${claseFila}">
                        <td>${partido.jornada}</td>
                        <td>${partido.fecha}</td>
                        <td>${partido.local}</td>
                        <td><strong>${partido.goles_local} - ${partido.goles_visitante}</strong></td>
                        <td>${partido.visitante}</td>
                        <td>${partido.campo}</td>
                    </tr>
                `;
                tbodyUltimos.insertAdjacentHTML('beforeend', filaHTML);
            });

            // ----- Próximos partidos -----
            tbodyProximos.innerHTML = '';
            datos.proximos_partidos.forEach(function (partido) {
                const esTorreorgaz =
                    partido.local === 'CP Torreorgaz' ||
                    partido.visitante === 'CP Torreorgaz';

                const claseFila = esTorreorgaz ? 'fila-torreorgaz' : '';

                const celdaEntradas =
                    partido.whatsapp && partido.whatsapp.trim() !== ''
                        ? `<a href="${partido.whatsapp}" class="btn btn-whatsapp" target="_blank" rel="noopener">
                               Comprar por WhatsApp
                           </a>`
                        : '-';

                const filaHTML = `
                    <tr class="${claseFila}">
                        <td>${partido.jornada}</td>
                        <td>${partido.fecha}</td>
                        <td>${partido.local}</td>
                        <td>${partido.visitante}</td>
                        <td>${partido.campo}</td>
                        <td>${celdaEntradas}</td>
                    </tr>
                `;
                tbodyProximos.insertAdjacentHTML('beforeend', filaHTML);
            });

            // ----- Clasificación -----
            tbodyClasificacion.innerHTML = '';
            datos.clasificacion.forEach(function (equipo) {
                const claseFila = equipo.equipo === 'CP Torreorgaz' ? 'fila-torreorgaz' : '';

                const filaHTML = `
                    <tr class="${claseFila}">
                        <td>${equipo.pos}</td>
                        <td>${equipo.equipo}</td>
                        <td>${equipo.pts}</td>
                        <td>${equipo.pj}</td>
                        <td>${equipo.g}</td>
                        <td>${equipo.e}</td>
                        <td>${equipo.p}</td>
                        <td>${equipo.gf}</td>
                        <td>${equipo.gc}</td>
                    </tr>
                `;
                tbodyClasificacion.insertAdjacentHTML('beforeend', filaHTML);
            });

            // ----- Actualizar texto "Actualizada tras Jornada X" -----
            const parrafoTitulo = document.querySelector('.seccion-clasificacion .seccion-titulo p');
            if (parrafoTitulo && datos.meta && datos.meta.jornada_actual) {
                parrafoTitulo.textContent =
                    'Temporada ' + datos.meta.temporada +
                    ' · Actualizada tras Jornada ' + datos.meta.jornada_actual;
            }
        })
        .catch(function (error) {
            console.error('Error cargando datos de partidos:', error);
        });
});