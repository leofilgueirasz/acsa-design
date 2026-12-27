// =========================================================
// CONEXÃO SEGURA COM O SUPABASE (ACSA DESIGN)
// =========================================================
const SUPABASE_URL = 'https://mgrdlpvlrahbhceuewyd.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_fkYaV2p9A1cJQS21uWsUYg_QEwwEm7P';

// Inicializa o cliente Supabase e expõe no window para o login.html encontrar
window.supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
const supabaseClient = window.supabaseClient;

// --- LOGIN SOCIAL (Google e Facebook) ---
async function loginComProvedor(provedor) {
    // provedor pode ser: 'google' ou 'facebook'
    const { error } = await supabaseClient.auth.signInWithOAuth({
        provider: provedor,
        options: {
            redirectTo: window.location.origin + '/favoritos'
        }
    });
    if (error) {
        alert('Erro ao iniciar login: ' + error.message);
    }
}

// --- LOGIN COM E-MAIL E SENHA ---
async function loginComEmail(email, senha) {
    const { data, error } = await supabaseClient.auth.signInWithPassword({
        email: email,
        password: senha
    });
    if (error) {
        alert('E-mail ou senha incorretos: ' + error.message);
        return null;
    }
    return data.user;
}

// --- CADASTRO COM E-MAIL E SENHA ---
async function cadastrarComEmail(email, senha) {
    const { data, error } = await supabaseClient.auth.signUp({
        email: email,
        password: senha
    });
    if (error) {
        alert('Erro ao criar conta: ' + error.message);
        return null;
    }
    alert('Conta criada! Verifique seu e-mail se necessário para confirmar.');
    return data.user;
}

// --- SAIR DA CONTA ---
async function sairDaConta() {
    await supabaseClient.auth.signOut();
    window.location.href = '/';
}

// --- VERIFICAR USUÁRIO LOGADO ---
async function obterUsuarioLogado() {
    const { data: { user } } = await supabaseClient.auth.getUser();
    return user;
}

// --- ATUALIZAR CABEÇALHO COM PRIMEIRO NOME DO USUÁRIO LOGADO ---
async function atualizarHeaderUsuario() {
    const client = window.supabaseClient;
    if (!client || !client.auth) return;

    try {
        const { data: { session } } = await client.auth.getSession();
        if (!session || !session.user) return;

        const supaUser = session.user;
        let nomeCompleto =
            supaUser.user_metadata?.full_name ||
            supaUser.user_metadata?.name ||
            (supaUser.email ? supaUser.email.split('@')[0] : 'Cliente');

        const { data: perfilRow } = await client
            .from('perfis')
            .select('nome')
            .eq('id', supaUser.id)
            .maybeSingle();

        if (perfilRow && perfilRow.nome) {
            nomeCompleto = perfilRow.nome;
        }

        const primeiroNome = nomeCompleto.trim().split(' ')[0];

        // Procura o link de login pelo id ou pelo href="login.html"
        const linkEntrar = document.getElementById('header-auth-link') ||
            document.querySelector('.header-actions a[href*="login.html"]');

        if (linkEntrar) {
            linkEntrar.textContent = `Olá, ${primeiroNome}`;
            linkEntrar.href = 'minha-conta.html';
        }
    } catch (err) {
        console.warn('Erro ao atualizar header do usuário:', err);
    }
}

document.addEventListener('DOMContentLoaded', atualizarHeaderUsuario);

/* ========================================================== */
/* ALTERNADOR DE MODO ESCURO (DARK MODE)                      */
/* ========================================================== */
function aplicarTemaAcsa(tema) {
    const isDark = tema === 'dark';
    document.body.classList.toggle('dark-mode', isDark);

    const btn = document.getElementById('acsa-theme-toggle');
    if (btn) {
        btn.title = isDark ? 'Ativar modo claro' : 'Ativar modo escuro';
        btn.setAttribute('aria-label', btn.title);
        btn.innerHTML = isDark
            ? `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`
            : `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
    }
}

function alternarTemaAcsa() {
    const novoTema = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
    localStorage.setItem('acsaTheme', novoTema);
    aplicarTemaAcsa(novoTema);
}

function inicializarBotaoTema() {
    const temaSalvo = localStorage.getItem('acsaTheme') || 'light';
    aplicarTemaAcsa(temaSalvo);

    const headerActions = document.querySelector('.header-actions');
    if (headerActions && !document.getElementById('acsa-theme-toggle')) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'acsa-theme-toggle';
        btn.className = 'theme-toggle-btn';
        btn.onclick = alternarTemaAcsa;
        headerActions.insertBefore(btn, headerActions.firstChild);
        aplicarTemaAcsa(temaSalvo);
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inicializarBotaoTema);
} else {
    inicializarBotaoTema();
}

function inicializarIconesHeader() {
    const headerActions = document.querySelector('.header-actions');
    if (!headerActions) return;

    // 1. Transforma o botão "Buscar" em ícone de lupa
    const btnBuscar = headerActions.querySelector('button[onclick*="toggleSearch"]');
    if (btnBuscar && !btnBuscar.dataset.iconReady) {
        btnBuscar.dataset.iconReady = '1';
        btnBuscar.className = 'header-icon-btn';
        btnBuscar.setAttribute('aria-label', 'Buscar produtos');
        btnBuscar.title = 'Buscar';
        btnBuscar.innerHTML = `
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="11" cy="11" r="7"></circle>
                <line x1="20" y1="20" x2="16.2" y2="16.2"></line>
            </svg>
        `;
    }

    // 2. Transforma o botão "Sacola (0)" em ícone de sacola com badge em cima
    const btnSacola = headerActions.querySelector('button[onclick*="toggleCart"]');
    if (btnSacola && !btnSacola.dataset.iconReady) {
        btnSacola.dataset.iconReady = '1';
        btnSacola.className = 'header-icon-btn';
        btnSacola.setAttribute('aria-label', 'Abrir sacola');
        btnSacola.title = 'Sacola';
        btnSacola.innerHTML = `
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M6 7h12l1 13H5L6 7z"></path>
                <path d="M9 7a3 3 0 0 1 6 0"></path>
            </svg>
            <span id="cart-count" class="bag-badge-count"></span>
        `;
    }

    if (typeof atualizarBadgeCarrinho === 'function') {
        atualizarBadgeCarrinho();
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inicializarIconesHeader);
} else {
    inicializarIconesHeader();
}

// Atualiza o badge imediatamente se o usuário logar ou deslogar
if (window.supabaseClient && window.supabaseClient.auth) {
    window.supabaseClient.auth.onAuthStateChange(() => {
        if (typeof atualizarBadgeCarrinho === 'function') {
            atualizarBadgeCarrinho();
        }
    });
}
