// Variables globales
let currentUser = null;
let documentos = [];
let usuarios = [];

// Inicializar sistema
window.onload = function() {
    console.log('Sistema iniciando...');
    cargarDatos();
    verificarSesion();
};

// Cargar datos del LocalStorage
function cargarDatos() {
    try {
        const usuariosGuardados = localStorage.getItem('usuarios');
        const documentosGuardados = localStorage.getItem('documentos');

        if (usuariosGuardados) {
            usuarios = JSON.parse(usuariosGuardados);
            console.log('Usuarios cargados:', usuarios.length);
        } else {
            // Crear usuario demo por defecto
            usuarios = [{
                username: 'admin',
                password: 'admin123',
                fullName: 'Administrador',
                registeredAt: new Date().toISOString()
            }];
            guardarUsuarios();
        }

        if (documentosGuardados) {
            documentos = JSON.parse(documentosGuardados);
            console.log('Documentos cargados:', documentos.length);
        }
    } catch (error) {
        console.error('Error al cargar datos:', error);
        alert('Error al cargar los datos. Se inicializará el sistema.');
        usuarios = [{
            username: 'admin',
            password: 'admin123',
            fullName: 'Administrador',
            registeredAt: new Date().toISOString()
        }];
        documentos = [];
        guardarUsuarios();
    }
}

// Guardar usuarios
function guardarUsuarios() {
    try {
        localStorage.setItem('usuarios', JSON.stringify(usuarios));
        console.log('Usuarios guardados correctamente');
    } catch (error) {
        console.error('Error al guardar usuarios:', error);
    }
}

// Guardar documentos
function guardarDocumentos() {
    try {
        localStorage.setItem('documentos', JSON.stringify(documentos));
        console.log('Documentos guardados correctamente');
    } catch (error) {
        console.error('Error al guardar documentos:', error);
    }
}

// Verificar sesión
function verificarSesion() {
    const sesionGuardada = localStorage.getItem('currentUser');
    if (sesionGuardada) {
        currentUser = JSON.parse(sesionGuardada);
        mostrarSistema();
    } else {
        mostrarLogin();
    }
}

// Mostrar pantalla de login
function mostrarLogin() {
    document.getElementById('loginScreen').style.display = 'flex';
    document.getElementById('mainSystem').style.display = 'none';
}

// Mostrar sistema principal
function mostrarSistema() {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('mainSystem').style.display = 'block';
    actualizarPerfil();
    cargarDocumentos();
    actualizarEstadisticas();
    actualizarRegistroActividad();
    mostrarAlertas();
}

// Cambiar entre formularios
function showRegisterForm() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'block';
}

function showLoginForm() {
    document.getElementById('registerForm').style.display = 'none';
    document.getElementById('loginForm').style.display = 'block';
}

// Registro de usuario
function register() {
    const fullName = document.getElementById('regFullName').value.trim();
    const username = document.getElementById('regUsername').value.trim();
    const password = document.getElementById('regPassword').value;
    const passwordConfirm = document.getElementById('regPasswordConfirm').value;

    // Validaciones
    if (!fullName || !username || !password || !passwordConfirm) {
        alert('Por favor, completa todos los campos');
        return;
    }

    if (password.length < 6) {
        alert('La contraseña debe tener al menos 6 caracteres');
        return;
    }

    if (password !== passwordConfirm) {
        alert('Las contraseñas no coinciden');
        return;
    }

    // Verificar si el usuario ya existe
    if (usuarios.some(u => u.username === username)) {
        alert('El nombre de usuario ya está en uso');
        return;
    }

    // Crear nuevo usuario
    const nuevoUsuario = {
        username: username,
        password: password,
        fullName: fullName,
        registeredAt: new Date().toISOString()
    };

    usuarios.push(nuevoUsuario);
    guardarUsuarios();

    alert('¡Registro exitoso! Ahora puedes iniciar sesión.');

    // Limpiar formulario y volver al login
    document.getElementById('regFullName').value = '';
    document.getElementById('regUsername').value = '';
    document.getElementById('regPassword').value = '';
    document.getElementById('regPasswordConfirm').value = '';
    showLoginForm();
}

// Login
function login() {
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value;

    console.log('Intentando login con:', username);

    if (!username || !password) {
        alert('Por favor, ingresa usuario y contraseña');
        return;
    }

    const usuario = usuarios.find(u => u.username === username && u.password === password);

    if (usuario) {
        currentUser = usuario;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        console.log('Login exitoso:', currentUser);
        mostrarSistema();
    } else {
        alert('Usuario o contraseña incorrectos');
    }
}

// Logout
function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    mostrarLogin();

    // Limpiar campos
    document.getElementById('loginUsername').value = '';
    document.getElementById('loginPassword').value = '';
}

// Limpiar todos los datos
function clearAllData() {
    if (confirm('¿Estás seguro de que deseas eliminar TODOS los datos? Esta acción no se puede deshacer.')) {
        localStorage.clear();
        alert('Todos los datos han sido eliminados. La página se recargará.');
        location.reload();
    }
}

// Actualizar perfil de usuario
function actualizarPerfil() {
    if (currentUser) {
        const iniciales = currentUser.fullName.split(' ').map(n => n[0]).join('').toUpperCase();
        document.getElementById('userAvatar').textContent = iniciales;
        document.getElementById('profileName').textContent = currentUser.fullName;
    }
}

// Toggle menú de perfil
function toggleProfileMenu() {
    const dropdown = document.getElementById('profileDropdown');
    dropdown.classList.toggle('show');
}

// Cerrar menú al hacer clic fuera
window.onclick = function(event) {
    if (!event.target.matches('.user-avatar')) {
        const dropdown = document.getElementById('profileDropdown');
        if (dropdown.classList.contains('show')) {
            dropdown.classList.remove('show');
        }
    }
}

// Calcular estado del documento
function calcularEstado(fechaVencimiento) {
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const vencimiento = new Date(fechaVencimiento);
    vencimiento.setHours(0, 0, 0, 0);

    const diferenciaDias = Math.ceil((vencimiento - hoy) / (1000 * 60 * 60 * 24));

    if (diferenciaDias < 0) {
        return 'vencido';
    } else if (diferenciaDias <= 7) {
        return 'por-vencer';
    } else {
        return 'vigente';
    }
}

// Agregar documento
function agregarDocumento() {
    const numeroDocumento = document.getElementById('numeroDocumento').value.trim();
    const fechaRecepcion = document.getElementById('fechaRecepcion').value;
    const remitente = document.getElementById('remitente').value.trim();
    const asunto = document.getElementById('asunto').value.trim();
    const fechaVencimiento = document.getElementById('fechaVencimiento').value;
    const prioridad = document.getElementById('prioridad').value;
    const archivoPDF = document.getElementById('archivoPDF').files[0];

    if (!numeroDocumento || !fechaRecepcion || !remitente || !asunto || !fechaVencimiento || !prioridad) {
        alert('Por favor, completa todos los campos obligatorios');
        return;
    }

    const documento = {
        id: Date.now(),
        numeroDocumento,
        fechaRecepcion,
        remitente,
        asunto,
        fechaVencimiento,
        prioridad,
        estado: calcularEstado(fechaVencimiento),
        registradoPor: currentUser.username,
        fechaRegistro: new Date().toISOString()
    };

    if (archivoPDF) {
        const reader = new FileReader();
        reader.onload = function(e) {
            documento.archivoPDF = e.target.result;
            documentos.push(documento);
            guardarDocumentos();
            cargarDocumentos();
            actualizarEstadisticas();
            actualizarRegistroActividad();
            mostrarAlertas();
            limpiarFormulario();
            alert('Documento agregado exitosamente');
        };
        reader.readAsDataURL(archivoPDF);
    } else {
        documentos.push(documento);
        guardarDocumentos();
        cargarDocumentos();
        actualizarEstadisticas();
        actualizarRegistroActividad();
        mostrarAlertas();
        limpiarFormulario();
        alert('Documento agregado exitosamente');
    }
}

// Limpiar formulario
function limpiarFormulario() {
    document.getElementById('numeroDocumento').value = '';
    document.getElementById('fechaRecepcion').value = '';
    document.getElementById('remitente').value = '';
    document.getElementById('asunto').value = '';
    document.getElementById('fechaVencimiento').value = '';
    document.getElementById('prioridad').value = '';
    document.getElementById('archivoPDF').value = '';
}
// Cargar documentos en la tabla
function cargarDocumentos() {
    const tbody = document.getElementById('documentosBody');
    tbody.innerHTML = '';

    documentos.forEach(doc => {
        // Actualizar estado
        doc.estado = calcularEstado(doc.fechaVencimiento);

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><span class="status-indicator status-${doc.estado}" title="${doc.estado}"></span></td>
            <td>${doc.numeroDocumento}</td>
            <td>${new Date(doc.fechaRecepcion).toLocaleDateString()}</td>
            <td>${doc.remitente}</td>
            <td>${doc.asunto}</td>
            <td>${new Date(doc.fechaVencimiento).toLocaleDateString()}</td>
            <td>${doc.prioridad}</td>
            <td>${doc.archivoPDF ? '<button class="btn-action btn-view" onclick="verPDF(' + doc.id + ')">Ver PDF</button>' : 'Sin archivo'}</td>
            <td>
                <button class="btn-action btn-email" onclick="enviarPorEmail(${doc.id})">📧 Email</button>
                <button class="btn-action btn-delete" onclick="eliminarDocumento(${doc.id})">🗑️</button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    guardarDocumentos();
}

// Filtrar documentos
function filtrarDocumentos() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const filterStatus = document.getElementById('filterStatus').value;

    const tbody = document.getElementById('documentosBody');
    const rows = tbody.getElementsByTagName('tr');

    for (let row of rows) {
        const numero = row.cells[1].textContent.toLowerCase();
        const remitente = row.cells[3].textContent.toLowerCase();
        const asunto = row.cells[4].textContent.toLowerCase();
        const statusClass = row.cells[0].querySelector('.status-indicator').className;

        const matchSearch = numero.includes(searchTerm) || remitente.includes(searchTerm) || asunto.includes(searchTerm);
        const matchStatus = !filterStatus || statusClass.includes(filterStatus);

        row.style.display = matchSearch && matchStatus ? '' : 'none';
    }
}

// Ver PDF
function verPDF(id) {
    const doc = documentos.find(d => d.id === id);
    if (doc && doc.archivoPDF) {
        document.getElementById('pdfViewer').src = doc.archivoPDF;
        document.getElementById('pdfModal').style.display = 'block';
    } else {
        alert('No hay archivo PDF disponible');
    }
}

// Cerrar modal
function cerrarModal() {
    document.getElementById('pdfModal').style.display = 'none';
    document.getElementById('pdfViewer').src = '';
}

// Eliminar documento
function eliminarDocumento(id) {
    if (confirm('¿Estás seguro de que deseas eliminar este documento?')) {
        documentos = documentos.filter(d => d.id !== id);
        guardarDocumentos();
        cargarDocumentos();
        actualizarEstadisticas();
        actualizarRegistroActividad();
        mostrarAlertas();
    }
}

// Enviar por email
function enviarPorEmail(id) {
    const doc = documentos.find(d => d.id === id);
    if (doc) {
        const subject = encodeURIComponent(`Documento: ${doc.numeroDocumento} - ${doc.asunto}`);
        const body = encodeURIComponent(`
Número de Documento: ${doc.numeroDocumento}
Fecha de Recepción: ${new Date(doc.fechaRecepcion).toLocaleDateString()}
Remitente: ${doc.remitente}
Asunto: ${doc.asunto}
Fecha de Vencimiento: ${new Date(doc.fechaVencimiento).toLocaleDateString()}
Prioridad: ${doc.prioridad}
Estado: ${doc.estado}
        `);

        // Abrir cliente de correo predeterminado
        window.location.href = `mailto:?subject=${subject}&body=${body}`;
    }
}

// Actualizar estadísticas
function actualizarEstadisticas() {
    const vigentes = documentos.filter(d => calcularEstado(d.fechaVencimiento) === 'vigente').length;
    const porVencer = documentos.filter(d => calcularEstado(d.fechaVencimiento) === 'por-vencer').length;
    const vencidos = documentos.filter(d => calcularEstado(d.fechaVencimiento) === 'vencido').length;

    document.getElementById('statVigente').textContent = vigentes;
    document.getElementById('statPorVencer').textContent = porVencer;
    document.getElementById('statVencido').textContent = vencidos;
    document.getElementById('statTotal').textContent = documentos.length;
}

// Actualizar registro de actividad
function actualizarRegistroActividad() {
    const activityContent = document.getElementById('activityLogContent');
    activityContent.innerHTML = '';

    // Agrupar documentos por usuario
    const actividadPorUsuario = {};

    documentos.forEach(doc => {
        if (!actividadPorUsuario[doc.registradoPor]) {
            actividadPorUsuario[doc.registradoPor] = {
                usuario: doc.registradoPor,
                documentos: 0,
                ultimaActividad: doc.fechaRegistro
            };
        }
        actividadPorUsuario[doc.registradoPor].documentos++;
        if (new Date(doc.fechaRegistro) > new Date(actividadPorUsuario[doc.registradoPor].ultimaActividad)) {
            actividadPorUsuario[doc.registradoPor].ultimaActividad = doc.fechaRegistro;
        }
    });

    // Mostrar actividad
    Object.values(actividadPorUsuario).forEach(actividad => {
        const usuario = usuarios.find(u => u.username === actividad.usuario);
        const nombreCompleto = usuario ? usuario.fullName : actividad.usuario;

        const activityItem = document.createElement('div');
        activityItem.className = 'activity-item';
        activityItem.innerHTML = `
            <strong>👤 ${nombreCompleto}</strong>
            <p>📄 Documentos registrados: ${actividad.documentos}</p>
            <p>🕒 Última actividad: ${new Date(actividad.ultimaActividad).toLocaleString()}</p>
        `;
        activityContent.appendChild(activityItem);
    });

    if (Object.keys(actividadPorUsuario).length === 0) {
        activityContent.innerHTML = '<p style="text-align: center; color: #666;">No hay actividad registrada</p>';
    }
}

// Mostrar alertas
function mostrarAlertas() {
    const alertsContent = document.getElementById('alertsContent');
    alertsContent.innerHTML = '';

    const vencidos = documentos.filter(d => calcularEstado(d.fechaVencimiento) === 'vencido');
    const porVencer = documentos.filter(d => calcularEstado(d.fechaVencimiento) === 'por-vencer');

    // Alertas de vencidos
    vencidos.forEach(doc => {
        const alertItem = document.createElement('div');
        alertItem.className = 'alert-item expired';
        alertItem.innerHTML = `
            <strong>🔴 DOCUMENTO VENCIDO</strong>
            <p><strong>N° Documento:</strong> ${doc.numeroDocumento}</p>
            <p><strong>Remitente:</strong> ${doc.remitente}</p>
            <p><strong>Asunto:</strong> ${doc.asunto}</p>
            <p><strong>Venció el:</strong> ${new Date(doc.fechaVencimiento).toLocaleDateString()}</p>
        `;
        alertsContent.appendChild(alertItem);
    });

    // Alertas de por vencer
    porVencer.forEach(doc => {
        const diasRestantes = Math.ceil((new Date(doc.fechaVencimiento) - new Date()) / (1000 * 60 * 60 * 24));
        const alertItem = document.createElement('div');
        alertItem.className = 'alert-item expiring-soon';
        alertItem.innerHTML = `
            <strong>🟡 DOCUMENTO POR VENCER</strong>
            <p><strong>N° Documento:</strong> ${doc.numeroDocumento}</p>
            <p><strong>Remitente:</strong> ${doc.remitente}</p>
            <p><strong>Asunto:</strong> ${doc.asunto}</p>
            <p><strong>Vence en:</strong> ${diasRestantes} día(s) - ${new Date(doc.fechaVencimiento).toLocaleDateString()}</p>
        `;
        alertsContent.appendChild(alertItem);
    });

    if (vencidos.length === 0 && porVencer.length === 0) {
        alertsContent.innerHTML = '<p style="text-align: center; color: #666;">✅ No hay alertas pendientes</p>';
    }
}

// Toggle panel de alertas
function toggleAlertsPanel() {
    const panel = document.getElementById('alertsPanel');
    panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
}

// Exportar a Excel
function exportarExcel() {
    let csv = 'Estado,Número Documento,Fecha Recepción,Remitente,Asunto,Fecha Vencimiento,Prioridad\n';

    documentos.forEach(doc => {
        csv += `${doc.estado},${doc.numeroDocumento},${doc.fechaRecepcion},${doc.remitente},${doc.asunto},${doc.fechaVencimiento},${doc.prioridad}\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'correspondencia_' + new Date().toISOString().split('T')[0] + '.csv';
    a.click();
}

// Exportar a PDF
function exportarPDF() {
    alert('Para exportar a PDF, puedes usar la función de imprimir del navegador (Ctrl+P) y seleccionar "Guardar como PDF"');
    window.print();
}
