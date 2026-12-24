// =========================================================
// CONEXÃO SEGURA COM O SUPABASE (ACSA DESIGN)
// =========================================================
const SUPABASE_URL = 'https://mgrdlpvlrahbhceuewyd.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_fkYaV2p9A1cJQS21uWsUYg_QEwwEm7P';

window.supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
const supabaseClient = window.supabaseClient;

function normalizarProdutoBanco(row) {
    const imgs = Array.isArray(row.imagens) ? row.imagens.filter(Boolean) : [];
    const principal = row.imagem_principal || row.imagemPrincipal || imgs[0] || '';
    return {
        id: String(row.id),
        nome: row.nome || '',
        linha: row.linha || 'home',
        categoria: row.categoria || '',
        subcategoria: row.subcategoria || '',
        tipoVenda: row.tipo_venda || row.tipoVenda || 'rolo',
        preco: Number(row.preco || 0),
        precoAntigo: Number(row.preco_antigo ?? row.precoAntigo ?? 0),
        coberturaRolo: Number(row.cobertura_rolo ?? row.coberturaRolo ?? 4.3),
        estoque: Number(row.estoque ?? 0),
        imagemPrincipal: principal,
        imagens: imgs.length ? imgs : (principal ? [principal] : []),
        descricao: row.descricao || '',
        fichaTecnica: row.ficha_tecnica || row.fichaTecnica || {},
        destaque: Boolean(row.destaque)
    };
}

async function buscarProdutosSupabase() {
    if (!supabaseClient) return null;
    const { data, error } = await supabaseClient
        .from('produtos')
        .select('*')
        .order('atualizado_em', { ascending: false });
    if (error) throw error;
    if (!Array.isArray(data) || data.length === 0) return null;
    return data.map(normalizarProdutoBanco);
}

async function uploadArquivoStorageSupabase(file, pasta = 'produtos') {
    const ext = (file.name.split('.').pop() || 'webp').toLowerCase().replace(/[^a-z0-9]/g, '');
    const nomeLimpo = `${pasta}/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext || 'webp'}`;
    const { error } = await supabaseClient.storage
        .from('produtos')
        .upload(nomeLimpo, file, { upsert: true, contentType: file.type || 'image/webp' });
    if (error) throw error;
    const { data } = supabaseClient.storage.from('produtos').getPublicUrl(nomeLimpo);
    return data.publicUrl;
}

async function salvarProdutoCompletoNoBanco(produto, { arquivoCapa = null, sincronizarGitHub = false } = {}) {
    let produtoFinal = { ...produto };
    const urlsNovas = [];

    if (arquivoCapa) {
        const base64 = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(String(reader.result || '').split(',')[1] || '');
            reader.onerror = reject;
            reader.readAsDataURL(arquivoCapa);
        });

        try {
            const resp = await fetch('/api/produtos-upload', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    produtoId: produtoFinal.id,
                    nomeArquivo: arquivoCapa.name,
                    mimeType: arquivoCapa.type,
                    base64,
                    sincronizarGitHub,
                    payloadProduto: produtoFinal
                })
            });
            const json = await resp.json();
            if (resp.ok && json.ok) {
                if (json.url) urlsNovas.push(json.url);
                if (json.produto) {
                    const normalizado = normalizarProdutoBanco(json.produto);
                    if (typeof saveCatalogoCache === 'function') saveCatalogoCache(normalizado);
                    return normalizado;
                }
            }
        } catch (_) {
            const urlStorage = await uploadArquivoStorageSupabase(arquivoCapa);
            urlsNovas.push(urlStorage);
        }
    }

    const imgsAtualizadas = [];
    const listaImgs = Array.isArray(produtoFinal.imagens) ? produtoFinal.imagens : [];
    for (const src of [...urlsNovas, ...listaImgs]) {
        if (!src) continue;
        if (src.startsWith('data:image/')) {
            const blob = await (await fetch(src)).blob();
            const file = new File([blob], `foto-${Date.now()}.webp`, { type: blob.type || 'image/webp' });
            const urlPublica = await uploadArquivoStorageSupabase(file);
            imgsAtualizadas.push(urlPublica);
        } else if (!imgsAtualizadas.includes(src)) {
            imgsAtualizadas.push(src);
        }
    }

    produtoFinal.imagens = imgsAtualizadas;
    produtoFinal.imagemPrincipal = imgsAtualizadas[0] || produtoFinal.imagemPrincipal || '';

    const registroDb = {
        id: String(produtoFinal.id),
        nome: produtoFinal.nome,
        linha: produtoFinal.linha || 'home',
        categoria: produtoFinal.categoria || '',
        subcategoria: produtoFinal.subcategoria || '',
        tipo_venda: produtoFinal.tipoVenda || 'rolo',
        preco: Number(produtoFinal.preco || 0),
        preco_antigo: Number(produtoFinal.precoAntigo || 0),
        cobertura_rolo: Number(produtoFinal.coberturaRolo || 4.3),
        estoque: Math.max(0, parseInt(produtoFinal.estoque ?? 0, 10) || 0),
        imagem_principal: produtoFinal.imagemPrincipal,
        imagens: produtoFinal.imagens,
        descricao: produtoFinal.descricao || '',
        ficha_tecnica: produtoFinal.fichaTecnica || {},
        destaque: Boolean(produtoFinal.destaque),
        atualizado_em: new Date().toISOString()
    };

    if (!supabaseClient) {
        if (typeof saveCatalogoCache === 'function') saveCatalogoCache(produtoFinal);
        return produtoFinal;
    }

    const { data, error } = await supabaseClient
        .from('produtos')
        .upsert(registroDb, { onConflict: 'id' })
        .select('*')
        .single();

    if (error) throw error;
    const normalizado = normalizarProdutoBanco(data);
    if (typeof saveCatalogoCache === 'function') saveCatalogoCache(normalizado);
    return normalizado;
}

async function excluirProdutoNoBanco(produtoId) {
    try {
        await fetch('/api/produtos-upload', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ acao: 'excluir_produto', produtoId })
        });
    } catch (_) {}
    if (supabaseClient) {
        const { error } = await supabaseClient.from('produtos').delete().eq('id', String(produtoId));
        if (error) throw error;
    }
}

async function loginComProvedor(provedor) {
    const { error } = await supabaseClient.auth.signInWithOAuth({
        provider: provedor,
        options: { redirectTo: window.location.origin + '/favoritos' }
    });
    if (error) alert('Erro ao iniciar login: ' + error.message);
}

async function loginComEmail(email, senha) {
    const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password: senha });
    if (error) {
        alert('E-mail ou senha incorretos: ' + error.message);
        return null;
    }
    return data.user;
}

async function cadastrarComEmail(email, senha) {
    const { data, error } = await supabaseClient.auth.signUp({ email, password: senha });
    if (error) {
        alert('Erro ao criar conta: ' + error.message);
        return null;
    }
    alert('Conta criada! Verifique seu e-mail se necessário para confirmar.');
    return data.user;
}

async function sairDaConta() {
    await supabaseClient.auth.signOut();
    window.location.href = '/';
}

async function obterUsuarioLogado() {
    const { data: { user } } = await supabaseClient.auth.getUser();
    return user;
}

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
        const { data: perfilRow } = await client.from('perfis').select('nome').eq('id', supaUser.id).maybeSingle();
        if (perfilRow && perfilRow.nome) nomeCompleto = perfilRow.nome;
        const primeiroNome = nomeCompleto.trim().split(' ')[0];
        const linkEntrar = document.getElementById('header-auth-link') || document.querySelector('.header-actions a[href*="login.html"]');
        if (linkEntrar) {
            linkEntrar.textContent = `Olá, ${primeiroNome}`;
            linkEntrar.href = 'minha-conta.html';
        }
    } catch (err) {
        console.warn('Erro ao atualizar header do usuário:', err);
    }
}

document.addEventListener('DOMContentLoaded', atualizarHeaderUsuario);

function aplicarTemaAcsa(tema) {
    const isDark = tema === 'dark';
    document.body.classList.toggle('dark-mode', isDark);
    const btn = document.getElementById('acsa-theme-toggle');
    if (btn) {
        btn.title = isDark ? 'Ativar modo claro' : 'Ativar modo escuro';
        btn.setAttribute('aria-label', btn.title);
        btn.innerHTML = isDark
            ? `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="5"></circle></svg>`
            : `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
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
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inicializarBotaoTema);
else inicializarBotaoTema();
