/**
 * Funciones compartidas de UI para UCLACODE:
 * - Widget flotante del Chatbot IA
 * - Cambio de pestañas en el panel lateral de autenticación
 * - Previsualización de foto de perfil
 * - Publicación interactiva de comentarios (maqueta)
 */

function toggleChat() {
    const chatBox = document.getElementById('chatBox');
    const toggleBtn = document.getElementById('chatToggleBtn');
    if (!chatBox || !toggleBtn) return;

    if (chatBox.style.display === 'flex') {
        chatBox.style.display = 'none';
        toggleBtn.style.display = 'flex';
    } else {
        chatBox.style.display = 'flex';
        toggleBtn.style.display = 'none';
    }
}

function enviarMensajeChat() {
    const input = document.getElementById('chatInput');
    const body = document.getElementById('chatBoxBody');
    if (!input || !body) return;

    const texto = input.value.trim();
    if (!texto) return;

    const msgUser = document.createElement('div');
    msgUser.className = 'chat-message user';
    msgUser.textContent = texto;
    body.appendChild(msgUser);

    input.value = '';
    body.scrollTop = body.scrollHeight;

    setTimeout(() => {
        const msgBot = document.createElement('div');
        msgBot.className = 'chat-message bot';
        msgBot.textContent = 'Consulta recibida. Cuando se conecte la API de IA del backend te responderé con base en el contexto del curso.';
        body.appendChild(msgBot);
        body.scrollTop = body.scrollHeight;
    }, 350);
}

function switchTab(tabName) {
    const loginTab = document.getElementById('login-tab');
    const registerTab = document.getElementById('register-tab');
    const loginContent = document.getElementById('loginContent');
    const registerContent = document.getElementById('registerContent');
    if (!loginTab || !registerTab || !loginContent || !registerContent) return;

    if (tabName === 'login') {
        loginTab.classList.add('active');
        registerTab.classList.remove('active');
        loginContent.classList.add('show', 'active');
        registerContent.classList.remove('show', 'active');
    } else {
        registerTab.classList.add('active');
        loginTab.classList.remove('active');
        registerContent.classList.add('show', 'active');
        loginContent.classList.remove('show', 'active');
    }
}

function previsualizarFoto(event) {
    const archivo = event.target.files[0];
    if (!archivo) return;

    const lector = new FileReader();
    lector.onload = function (e) {
        const preview = document.getElementById('previewFotoPerfil');
        const navbarAvatar = document.getElementById('navbarAvatar');
        if (preview) preview.src = e.target.result;
        if (navbarAvatar) navbarAvatar.src = e.target.result;
    };
    lector.readAsDataURL(archivo);
}

function agregarComentarioDemo(event, listId, counterId, inputId) {
    event.preventDefault();
    const input = document.getElementById(inputId);
    const lista = document.getElementById(listId);
    const contador = document.getElementById(counterId);
    if (!input || !lista) return;

    const texto = input.value.trim();
    if (!texto) return;

    const tarjeta = document.createElement('div');
    tarjeta.className = 'bg-dark p-3 rounded border border-info';

    const header = document.createElement('div');
    header.className = 'd-flex justify-content-between align-items-center mb-2';
    header.innerHTML = `
        <div class="d-flex align-items-center gap-2">
            <span class="badge badge-uclacode rounded-circle p-2"><i class="bi bi-person-fill"></i></span>
            <strong class="text-white small">Estudiante UCLA</strong>
        </div>
        <span class="text-info small">Justo ahora</span>
    `;

    const cuerpo = document.createElement('p');
    cuerpo.className = 'text-muted-custom small mb-0';
    cuerpo.textContent = texto;

    tarjeta.appendChild(header);
    tarjeta.appendChild(cuerpo);
    lista.prepend(tarjeta);

    input.value = '';
    if (contador) {
        const total = lista.children.length;
        contador.textContent = `${total} ${total === 1 ? 'comentario' : 'comentarios'}`;
    }
}
