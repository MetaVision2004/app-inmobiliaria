// ============================================
// CONFIGURACIÓN - CAMBIAR CUANDO BACKEND ESTÉ LISTO
// ============================================
const CONFIG = {
    useMock: true, // false cuando el backend esté listo
    baseURL: 'http://localhost:3000/api' // URL del backend real
};

// ============================================
// MOTOR INTERNO (NO MODIFICAR)
// ============================================
async function fetchData(endpoint, mockFile) {
    if (CONFIG.useMock) {
        const res = await fetch(`/data/${mockFile}`);
        return res.json();
    } else {
        const res = await fetch(`${CONFIG.baseURL}${endpoint}`);
        return res.json();
    }
}

// ============================================
// API - ENDPOINTS DISPONIBLES
// ============================================
export const API = {
    // ============== ETAPAS ==============
    async getEtapas() {
        return await fetchData('/etapas', 'etapas.json');
    },

    async getEtapa(id) {
        const etapas = await fetchData('/etapas', 'etapas.json');
        return etapas.find(e => e.id === parseInt(id));
    },

    // ============== LOTES ==============
    async getLotes(filtros = {}) {
        let lotes = await fetchData('/lotes', 'lotes.json');
        
        if (CONFIG.useMock) {
            // Filtros locales cuando usamos mock
            if (filtros.estado) {
                lotes = lotes.filter(l => l.estado === filtros.estado);
            }
            if (filtros.estapa_id) {
                lotes = lotes.filter(l => l.estapa_id === parseInt(filtros.estapa_id));
            }
            if (filtros.usuario_id) {
                lotes = lotes.filter(l => l.usuario_id === parseInt(filtros.usuario_id));
            }
        }
        
        return lotes;
    },

    async getLote(id) {
        const lotes = await fetchData('/lotes', 'lotes.json');
        return lotes.find(l => l.id === parseInt(id));
    },

    // ============== TIPOS DE VIVIENDA ==============
    async getTiposVivienda() {
        return await fetchData('/tipos-vivienda', 'tipo_viviendas.json');
    },

    async getTipoVivienda(id) {
        const tipos = await fetchData('/tipos-vivienda', 'tipo_viviendas.json');
        return tipos.find(t => t.id_tipo === parseInt(id));
    },

    // ============== COMPRAS ==============
    async getCompras(filtros = {}) {
        let compras = await fetchData('/compras', 'compra.json');
        
        if (CONFIG.useMock) {
            if (filtros.usuario_id) {
                compras = compras.filter(c => c.usuario_id === parseInt(filtros.usuario_id));
            }
            if (filtros.lote_id) {
                compras = compras.filter(c => c.lote_id === parseInt(filtros.lote_id));
            }
        }
        
        return compras;
    },

    async getCompra(id) {
        const compras = await fetchData('/compras', 'compra.json');
        return compras.find(c => c.id === parseInt(id));
    },

    // ============== PAGOS ==============
    async getPagos(filtros = {}) {
        let pagos = await fetchData('/pagos', 'pagos.json');
        
        if (CONFIG.useMock && filtros.compra_id) {
            pagos = pagos.filter(p => p.compra_id === parseInt(filtros.compra_id));
        }
        
        return pagos;
    },

    async getPago(id) {
        const pagos = await fetchData('/pagos', 'pagos.json');
        return pagos.find(p => p.id === parseInt(id));
    },

    // ============== PQRS ==============
    async getPQRS(filtros = {}) {
        let pqrs = await fetchData('/pqrs', 'pqrs.json');
        
        if (CONFIG.useMock) {
            if (filtros.usuario_id) {
                pqrs = pqrs.filter(p => p.usuario_id === parseInt(filtros.usuario_id));
            }
            if (filtros.tipo) {
                pqrs = pqrs.filter(p => p.tipo === filtros.tipo);
            }
        }
        
        return pqrs;
    },

    async getPQR(id) {
        const pqrs = await fetchData('/pqrs', 'pqrs.json');
        return pqrs.find(p => p.id === parseInt(id));
    },

    // ============== USUARIOS ==============
    async getUsuarios(filtros = {}) {
        let usuarios = await fetchData('/usuarios', 'usuarios.json');
        
        if (CONFIG.useMock && filtros.rol_id) {
            usuarios = usuarios.filter(u => u.rol_id === parseInt(filtros.rol_id));
        }
        
        return usuarios;
    },

    async getUsuario(id) {
        const usuarios = await fetchData('/usuarios', 'usuarios.json');
        return usuarios.find(u => u.id === parseInt(id));
    },

    async getUsuarioPorCorreo(correo) {
        const usuarios = await fetchData('/usuarios', 'usuarios.json');
        return usuarios.find(u => u.correo === correo);
    },

    // ============== ROLES ==============
    async getRoles() {
        return await fetchData('/roles', 'roles.json');
    },

    async getRol(id) {
        const roles = await fetchData('/roles', 'roles.json');
        return roles.find(r => r.id === parseInt(id));
    }
};