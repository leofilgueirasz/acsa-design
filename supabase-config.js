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
