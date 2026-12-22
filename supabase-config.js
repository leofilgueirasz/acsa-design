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
