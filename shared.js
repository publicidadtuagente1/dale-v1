// shared.js - Motor central de estado e IA simulada para "Dale!"
// Usamos localStorage para que las 4 pestañas se comuniquen en tiempo real

const DALE_STATE_KEY = 'dale_app_state_v2';

// --- ESTADO INICIAL ---
function getInitialState() {
    return {
        tasaBCV: CONFIG_INICIAL.tasaBCV,
        comisionDelivery: CONFIG_INICIAL.comisionDelivery,
        pedidos: [], // Array de pedidos
        historialCliente: [], // Pedidos completados
        bolsillo: 0.0, // Saldo "Ñapa" en USD
        finanzasAsociados: {}, // { idAsociado: totalGanado }
        finanzasDomiciliarios: {}, // { idDomiciliario: totalGanado }
        logsAdmin: [],
        notificacionesPendientes: {}, // { rolId: [mensaje1, mensaje2] } -> Para push toasts cross-tab
        domiciliariosActivos: {}, // { idDomiciliario: isOnline (boolean) }
        perfiles: { // Almacena ediciones hechas a los perfiles default
            clientes: {},
            asociados: {},
            domiciliarios: {}
        }
    };
}

// --- FUNCIONES CORE DE ESTADO ---
function getState() {
    const raw = localStorage.getItem(DALE_STATE_KEY);
    if (!raw) {
        const initial = getInitialState();
        saveState(initial);
        return initial;
    }
    return JSON.parse(raw);
}

function saveState(state) {
    localStorage.setItem(DALE_STATE_KEY, JSON.stringify(state));
    window.dispatchEvent(new Event('dale_state_updated'));
}

function resetState() {
    localStorage.removeItem(DALE_STATE_KEY);
    saveState(getInitialState());
    logAdmin("Sistema reiniciado a valores de fábrica (Fase 2).");
}

// --- UTILIDADES ---
function generarIdPedido() {
    return 'P-' + Math.random().toString(36).substr(2, 6).toUpperCase();
}

function convertir(usd) {
    const state = getState();
    return (usd * state.tasaBCV).toFixed(2);
}

function formatearDinero(monto) {
    return Number(monto).toFixed(2);
}

// --- PERFILES ---
function getPerfil(tipo, id) {
    const state = getState();
    let def = null;
    if(tipo === 'clientes') def = USUARIOS.cliente;
    else if(tipo === 'asociados') def = ASOCIADOS.find(a => a.id === id);
    else if(tipo === 'domiciliarios') def = DOMICILIARIOS.find(d => d.id === id);
    
    // Merge de default + guardado
    return { ...def, ...(state.perfiles[tipo][id] || {}) };
}

function setPerfil(tipo, id, datos) {
    const state = getState();
    state.perfiles[tipo][id] = { ...(state.perfiles[tipo][id] || {}), ...datos };
    saveState(state);
}

function setDomiciliarioOnline(id, isOnline) {
    const state = getState();
    state.domiciliariosActivos[id] = isOnline;
    saveState(state);
}

function isDomiciliarioOnline(id) {
    const state = getState();
    // Default online
    if (state.domiciliariosActivos[id] === undefined) return true;
    return state.domiciliariosActivos[id];
}

// --- SISTEMA DE NOTIFICACIONES TOAST (Cross-Tab) ---
function enviarNotificacion(rolId, mensaje) {
    const state = getState();
    if (!state.notificacionesPendientes[rolId]) {
        state.notificacionesPendientes[rolId] = [];
    }
    state.notificacionesPendientes[rolId].push(mensaje);
    saveState(state);
}

// Llama a esto periódicamente o en el listener de 'dale_state_updated' en cada app
function checkNotificaciones(miRolId) {
    const state = getState();
    if (state.notificacionesPendientes[miRolId] && state.notificacionesPendientes[miRolId].length > 0) {
        state.notificacionesPendientes[miRolId].forEach(msg => {
            mostrarToast(msg);
        });
        // Limpiar
        state.notificacionesPendientes[miRolId] = [];
        saveState(state);
    }
}

function mostrarToast(mensaje) {
    const containerId = 'toast-container';
    let container = document.getElementById(containerId);
    if (!container) {
        container = document.createElement('div');
        container.id = containerId;
        document.body.appendChild(container);
    }
    
    const toast = document.createElement('div');
    toast.className = 'dale-toast';
    toast.innerHTML = `<span style="font-size:1.2rem; margin-right:8px;">🔔</span> ${mensaje}`;
    container.appendChild(toast);
    
    // Play subtle sound
    const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
    audio.volume = 0.5;
    audio.play().catch(()=>{});

    setTimeout(() => {
        toast.style.animation = 'fadeOutToast 0.5s forwards';
        setTimeout(() => toast.remove(), 500);
    }, 4000);
}

// --- FLUJO DE PEDIDOS ---
function crearPedido(clienteId, asociadoId, carrito, totalUSD, vueltoRequeridoUSD, propinaUSD, metodoPago) {
    const state = getState();
    const pedido = {
        id: generarIdPedido(),
        timestamp: Date.now(),
        clienteId,
        asociadoId,
        items: [...carrito],
        totalUSD: parseFloat(totalUSD),
        vueltoRequeridoUSD: parseFloat(vueltoRequeridoUSD || 0),
        propinaUSD: parseFloat(propinaUSD || 0),
        comisionDeliveryUSD: CONFIG_INICIAL.comisionDelivery,
        metodoPago: metodoPago, // 'pago_movil', 'efectivo', 'bolsillo'
        // Estados: pendiente_asociado, esperando_vuelto, preparando, buscando_domiciliario, en_camino, en_destino, entregado, cancelado
        estado: 'pendiente_asociado', 
        domiciliarioId: null,
        logs: ["Pedido creado por el cliente"]
    };
    
    state.pedidos.push(pedido);
    saveState(state);
    logAdmin(`Nuevo pedido ${pedido.id} creado por cliente.`);
    enviarNotificacion(asociadoId, "¡Tienes un nuevo pedido pendiente!");
    return pedido.id;
}

function actualizarEstadoPedido(pedidoId, nuevoEstado, extraData = {}) {
    const state = getState();
    const pedido = state.pedidos.find(p => p.id === pedidoId);
    if (!pedido) return;

    pedido.estado = nuevoEstado;
    pedido.logs.push(`Cambio de estado: ${nuevoEstado}`);

    // Mapeo de notificaciones al cliente según el estado
    const clienteMsg = {
        'preparando': "Tu pedido ha sido aceptado y ya se está cocinando. 👨‍🍳",
        'esperando_vuelto': "Atención: El local tiene un problema con tu vuelto. Revisa tu app.",
        'buscando_domiciliario': "¡Listo! Estamos buscando un Dale! Chamo para tu pedido. 🛵",
        'en_camino': `¡El domiciliario ${extraData.domiciliarioNombre || ''} va en camino con tu pedido! 🚀`,
        'en_destino': "¡Sal a recibir! El Dale! Chamo ya llegó a tu dirección. 📍",
        'entregado': "¡Pedido entregado! Buen provecho mi pana. 🍔",
        'cancelado': "Tu pedido ha sido cancelado."
    };

    if (clienteMsg[nuevoEstado]) {
        enviarNotificacion(pedido.clienteId, clienteMsg[nuevoEstado]);
    }

    if (nuevoEstado === 'en_camino' && extraData.domiciliarioId) {
        pedido.domiciliarioId = extraData.domiciliarioId;
        pedido.logs.push(`Asignado al domiciliario: ${extraData.domiciliarioId}`);
        // Notificar al asociado que ya hay un chamo
        enviarNotificacion(pedido.asociadoId, "Un domiciliario aceptó el viaje y va a recoger el pedido.");
    }

    if (nuevoEstado === 'entregado') {
        // Lógica financiera al completar pedido
        const gananciaAsociado = pedido.totalUSD * 0.85;
        state.finanzasAsociados[pedido.asociadoId] = (state.finanzasAsociados[pedido.asociadoId] || 0) + gananciaAsociado;

        if (pedido.domiciliarioId) {
            state.finanzasDomiciliarios[pedido.domiciliarioId] = (state.finanzasDomiciliarios[pedido.domiciliarioId] || 0) + pedido.comisionDeliveryUSD + pedido.propinaUSD;
            logAdmin(`[Automático] Pago Móvil enviado a domiciliario ${pedido.domiciliarioId}: $${formatearDinero(pedido.comisionDeliveryUSD + pedido.propinaUSD)}`);
        }

        if (pedido.metodoPago === 'efectivo' && pedido.vueltoRequeridoUSD > 0) {
            state.bolsillo += pedido.vueltoRequeridoUSD;
            pedido.logs.push(`$${pedido.vueltoRequeridoUSD} depositados al Bolsillo Ñapa del cliente.`);
            enviarNotificacion(pedido.clienteId, `Se ha guardado $${pedido.vueltoRequeridoUSD} de vuelto en tu Bolsillo Ñapa.`);
        }

        state.historialCliente.unshift(pedido);
        state.pedidos = state.pedidos.filter(p => p.id !== pedidoId);
        logAdmin(`Pedido ${pedido.id} completado con éxito.`);
    }

    if (nuevoEstado === 'cancelado') {
        state.historialCliente.unshift(pedido); // Pasa a historial como cancelado
        state.pedidos = state.pedidos.filter(p => p.id !== pedidoId);
        logAdmin(`Pedido ${pedido.id} fue cancelado.`);
    }

    saveState(state);
}

// Negociación de vuelto
function solicitarDecisionVuelto(pedidoId) {
    actualizarEstadoPedido(pedidoId, 'esperando_vuelto');
}

function responderDecisionVuelto(pedidoId, aceptaBolsillo) {
    if(aceptaBolsillo) {
        actualizarEstadoPedido(pedidoId, 'preparando');
        const state = getState();
        const p = state.pedidos.find(x => x.id === pedidoId);
        enviarNotificacion(p.asociadoId, "El cliente aceptó su vuelto al bolsillo. ¡Puedes empezar a cocinar!");
    } else {
        actualizarEstadoPedido(pedidoId, 'cancelado');
    }
}

function logAdmin(mensaje) {
    const state = getState();
    const hora = new Date().toLocaleTimeString();
    state.logsAdmin.unshift(`[${hora}] ${mensaje}`);
    if (state.logsAdmin.length > 50) state.logsAdmin.pop();
    localStorage.setItem(DALE_STATE_KEY, JSON.stringify(state));
    window.dispatchEvent(new Event('dale_state_updated'));
}

// --- UI COMPONENTS GLOBALES ---
// Chat IA
function initChatIA(contenedorId) {
    const contenedor = document.getElementById(contenedorId);
    if (!contenedor) return;

    contenedor.innerHTML = `
        <div class="chat-ia-header">
            <span class="ia-avatar">🤖</span>
            <div class="ia-info">
                <h4>Dale! Asistente IA</h4>
                <small>Siempre en línea, activo pa' las que sea</small>
            </div>
            <button class="chat-close" onclick="document.getElementById('${contenedorId}').classList.remove('open')">✖</button>
        </div>
        <div class="chat-ia-body" id="${contenedorId}-body">
            <div class="msg-ia">¡Hola mi pana! Soy la IA de Dale! ¿En qué te puedo ayudar hoy?</div>
        </div>
        <div class="chat-ia-footer">
            <button class="chat-btn-icon" title="Adjuntar archivo" onclick="alert('Funcionalidad de cámara/archivo simulada')">📎</button>
            <input type="text" id="${contenedorId}-input" placeholder="Escribe tu mensaje aquí..." onkeypress="if(event.key==='Enter') enviarMsgIA('${contenedorId}')" />
            <button class="chat-btn-icon" title="Enviar nota de voz" onclick="alert('Grabando nota de voz... (simulado)')">🎤</button>
            <button class="chat-btn-send" onclick="enviarMsgIA('${contenedorId}')">➤</button>
        </div>
    `;
}

function enviarMsgIA(contenedorId) {
    const input = document.getElementById(`${contenedorId}-input`);
    const body = document.getElementById(`${contenedorId}-body`);
    const txt = input.value.trim();
    if (!txt) return;

    const msgU = document.createElement('div');
    msgU.className = 'msg-user';
    msgU.innerText = txt;
    body.appendChild(msgU);
    input.value = "";
    body.scrollTop = body.scrollHeight;

    setTimeout(() => {
        const msgIA = document.createElement('div');
        msgIA.className = 'msg-ia';
        const rps = [
            "¡Claro que sí mi pana! Ya reviso eso.",
            "Entendido, chamo. Lo estoy procesando para darte solución al toque.",
            "¡Plomo! Déjame verificar en el sistema...",
            "Tranquilo, que aquí en Dale! resolvemos eso volando. ¿Algo más que necesites?",
            "Revisé y todo se ve chévere. Cualquier otra vaina me avisas."
        ];
        msgIA.innerText = rps[Math.floor(Math.random() * rps.length)];
        body.appendChild(msgIA);
        body.scrollTop = body.scrollHeight;
    }, 1200);
}

function toggleChatIA(contenedorId) {
    const chat = document.getElementById(contenedorId);
    if (chat) chat.classList.toggle('open');
}

// Modales Universales
function showModal(modalId) {
    const m = document.getElementById(modalId);
    if(m) {
        m.style.display = 'flex';
        // forced reflow
        void m.offsetWidth;
        m.classList.add('visible');
    }
}
function hideModal(modalId) {
    const m = document.getElementById(modalId);
    if(m) {
        m.classList.remove('visible');
        setTimeout(() => m.style.display = 'none', 300);
    }
}

// Inicialización
window.addEventListener('load', () => {
    getState(); // Asegurar estado base
});
