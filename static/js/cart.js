/**
 * Lógica compartida del carrito flotante y el modal de Pago Móvil.
 * Usado en el catálogo y en la vista de detalles del curso.
 */

let sesionIniciada = false;
let carritoCursos = [];

function toggleSessionState() {
    sesionIniciada = !sesionIniciada;
    const btnToggle = document.getElementById('btnToggleSession');
    const guestAuth = document.getElementById('authButtonsGuest');
    const loggedAuth = document.getElementById('authButtonsLoggedIn');
    const guestCurso = document.getElementById('cursoAccesoGuest');
    const loggedCurso = document.getElementById('cursoAccesoLoggedIn');
    const cartWidget = document.getElementById('cartWidget');
    const botonesCarrito = document.querySelectorAll('.btn-add-cart');

    if (sesionIniciada) {
        if (btnToggle) btnToggle.textContent = 'Simular Sesión: ON';
        if (guestAuth) guestAuth.classList.add('d-none');
        if (loggedAuth) {
            loggedAuth.classList.remove('d-none');
            loggedAuth.classList.add('d-flex');
        }
        if (guestCurso) guestCurso.classList.add('d-none');
        if (loggedCurso) loggedCurso.classList.remove('d-none');
        if (cartWidget) cartWidget.classList.remove('d-none');
        botonesCarrito.forEach(btn => btn.classList.remove('d-none'));
    } else {
        if (btnToggle) btnToggle.textContent = 'Simular Sesión: OFF';
        if (guestAuth) guestAuth.classList.remove('d-none');
        if (loggedAuth) {
            loggedAuth.classList.add('d-none');
            loggedAuth.classList.remove('d-flex');
        }
        if (guestCurso) guestCurso.classList.remove('d-none');
        if (loggedCurso) loggedCurso.classList.add('d-none');
        if (cartWidget) cartWidget.classList.add('d-none');
        const cartBox = document.getElementById('cartBox');
        if (cartBox) cartBox.style.display = 'none';
        botonesCarrito.forEach(btn => btn.classList.add('d-none'));
    }
}

function agregarAlCarrito(titulo, precio) {
    if (!sesionIniciada) return;
    const existe = carritoCursos.some(item => item.titulo === titulo);
    if (!existe) {
        carritoCursos.push({ titulo, precio });
        renderizarCarrito();
    }
    const cartBox = document.getElementById('cartBox');
    if (cartBox) cartBox.style.display = 'flex';
}

function quitarDelCarrito(index) {
    carritoCursos.splice(index, 1);
    renderizarCarrito();
}

function renderizarCarrito() {
    const container = document.getElementById('cartItemsContainer');
    const countBadge = document.getElementById('cartCount');
    const totalText = document.getElementById('cartTotal');
    const btnPagar = document.getElementById('btnAbrirPago');
    if (!container || !countBadge || !totalText || !btnPagar) return;

    countBadge.textContent = carritoCursos.length;

    if (carritoCursos.length === 0) {
        container.innerHTML = '<p class="text-muted-custom small text-center my-4">Aún no has agregado cursos.</p>';
        totalText.textContent = '$0.00';
        btnPagar.disabled = true;
        return;
    }

    let total = 0;
    container.innerHTML = carritoCursos.map((curso, idx) => {
        total += curso.precio;
        return `
            <div class="d-flex justify-content-between align-items-center bg-dark p-2 rounded border border-secondary mb-2 small">
                <div class="me-2">
                    <div class="text-white fw-bold">${curso.titulo}</div>
                    <div class="text-info">$${curso.precio.toFixed(2)}</div>
                </div>
                <button type="button" class="btn btn-outline-danger btn-sm py-0 px-2" onclick="quitarDelCarrito(${idx})" title="Quitar">
                    <i class="bi bi-trash"></i>
                </button>
            </div>
        `;
    }).join('');

    totalText.textContent = `$${total.toFixed(2)}`;
    btnPagar.disabled = false;
}

function toggleCart() {
    const cartBox = document.getElementById('cartBox');
    if (!cartBox) return;
    cartBox.style.display = (cartBox.style.display === 'flex') ? 'none' : 'flex';
}

function abrirModalPago() {
    const total = carritoCursos.reduce((acc, item) => acc + item.precio, 0);
    document.getElementById('modalPagoMonto').textContent = `$${total.toFixed(2)}`;
    document.getElementById('modalPagoCursos').innerHTML = '<strong>Cursos:</strong> ' + carritoCursos.map(c => c.titulo).join(', ');

    document.getElementById('inputCapturaPago').value = '';
    document.getElementById('previewCapturaContainer').classList.add('d-none');
    document.getElementById('btnSolicitarAcceso').disabled = true;

    const modal = new bootstrap.Modal(document.getElementById('modalPagoMovil'));
    modal.show();
}

function validarCapturaPago(event) {
    const archivo = event.target.files[0];
    const btnSolicitar = document.getElementById('btnSolicitarAcceso');
    const previewContainer = document.getElementById('previewCapturaContainer');

    if (!archivo) {
        btnSolicitar.disabled = true;
        previewContainer.classList.add('d-none');
        return;
    }

    const lector = new FileReader();
    lector.onload = function (e) {
        document.getElementById('previewCapturaImg').src = e.target.result;
        document.getElementById('nombreArchivoCaptura').textContent = `Captura cargada: ${archivo.name}`;
        previewContainer.classList.remove('d-none');
        btnSolicitar.disabled = false;
    };
    lector.readAsDataURL(archivo);
}

function solicitarAccesoCurso() {
    alert('Solicitud de acceso enviada. Un administrador verificará tu captura de pago móvil.');
    carritoCursos = [];
    renderizarCarrito();
    const cartBox = document.getElementById('cartBox');
    if (cartBox) cartBox.style.display = 'none';
    bootstrap.Modal.getInstance(document.getElementById('modalPagoMovil')).hide();
}
