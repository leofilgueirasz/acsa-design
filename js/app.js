// js/app.js

const CATALOGO_INICIAL = [
    {
        id: 'home-pp-01',
        nome: 'Papel de Parede Vinílico Linho Natural Areia',
        linha: 'home',
        categoria: 'Papel de Parede',
        subcategoria: 'Texturizado & Linho',
        tipoVenda: 'rolo',
        preco: 189.90,
        precoAntigo: 229.90,
        coberturaRolo: 4.3,
        estoque: 25,
        imagemPrincipal: 'img/banner-loja-1.jpg',
        imagens: ['img/banner-loja-1.jpg'],
        descricao: 'Papel de parede vinílico lavável com textura de linho natural e acabamento fosco sofisticado.',
        fichaTecnica: {
            'Coleção': 'Biarritz',
            'Material': 'Vinílico Lavável',
            'Medida / Rolo': '9,5 m × 0,53 m',
            'Rendimento': '4,3 m²',
            'Garantia': '2 anos'
        },
        destaque: true
    },
    {
        id: 'home-rip-01',
        nome: 'Painel Ripado WPC Carvalho Amêndoa (Barra 2,90m)',
        linha: 'home',
        categoria: 'Painel Ripado',
        subcategoria: 'Amadeirado',
        tipoVenda: 'barra',
        preco: 119.90,
        precoAntigo: 149.90,
        coberturaRolo: 0.46,
        estoque: 40,
        imagemPrincipal: 'img/banner-loja-1.jpg',
        imagens: ['img/banner-loja-1.jpg'],
        descricao: 'Barra de painel ripado em WPC resistente à umidade, com encaixe macho-fêmea invisível e instalação rápida.',
        fichaTecnica: {
            'Material': 'WPC Ecológico',
            'Dimensão da Barra': '2,90 m × 16 cm',
            'Rendimento': '0,46 m² por barra',
            'Aplicação': 'Ambientes internos'
        },
        destaque: true
    },
    {
        id: 'home-jar-01',
        nome: 'Placa Jardim Vertical Artificial Folhagem Tropical 50x50cm',
        linha: 'home',
        categoria: 'Jardim Artificial',
        subcategoria: 'Folhagem Mista',
        tipoVenda: 'placa',
        preco: 54.90,
        precoAntigo: 69.90,
        coberturaRolo: 0.25,
        estoque: 60,
        imagemPrincipal: 'img/banner-loja-1.jpg',
        imagens: ['img/banner-loja-1.jpg'],
        descricao: 'Placa modular de folhagem permanente de alta densidade com proteção UV para áreas internas e varandas.',
        fichaTecnica: {
            'Dimensão': '50 cm × 50 cm',
            'Rendimento': '0,25 m² por placa (4 placas = 1 m²)',
            'Proteção': 'Filtro UV'
        },
        destaque: true
    },
    {
        id: 'baby-pp-01',
        nome: 'Papel de Parede Infantil Safári Aquarela Suave',
        linha: 'baby',
        categoria: 'Papel de Parede',
        subcategoria: 'Safári & Natureza',
        tipoVenda: 'rolo',
        preco: 199.90,
        precoAntigo: 239.90,
        coberturaRolo: 4.3,
        estoque: 20,
        imagemPrincipal: 'img/banner-loja-1.jpg',
        imagens: ['img/banner-loja-1.jpg'],
        descricao: 'Papel de parede vinílico atóxico e sem cheiro com ilustrações em aquarela delicada para quarto de bebê.',
        fichaTecnica: {
            'Coleção': 'Petit Monde',
            'Acabamento': 'Vinílico Fosco Atóxico',
            'Medida / Rolo': '9,5 m × 0,53 m',
            'Limpeza': 'Pano úmido suave'
        },
        destaque: true
    },
    {
        id: 'baby-boi-01',
        nome: 'Kit Boiserie Autocolante Clássico Branco Fosco (Barra 2,40m)',
        linha: 'baby',
        categoria: 'Molduras & Boiserie',
        subcategoria: 'Clássico',
        tipoVenda: 'barra',
        preco: 49.90,
        precoAntigo: 64.90,
        coberturaRolo: 1.0,
        estoque: 35,
        imagemPrincipal: 'img/banner-loja-1.jpg',
        imagens: ['img/banner-loja-1.jpg'],
        descricao: 'Perfil de boiserie leve em poliestireno de alta densidade pronto para pintura ou uso direto em branco fosco.',
        fichaTecnica: {
            'Material': 'Poliestireno Alta Densidade',
            'Comprimento': '2,40 m',
            'Largura': '4 cm'
        },
        destaque: false
    }
];

const HERO_BANNERS_PADRAO = {
    inicio: [
        {
            img: 'img/banner-loja-1.jpg',
            alt: 'Acsa Design — Casa & Baby',
            tag: 'COLEÇÃO 2026',
            titulo: 'Arquitetura Sensorial para Cada Ambiente',
            descricao: 'Papéis de parede vinílicos, painéis ripados em WPC e composições exclusivas Acsa Home & Acsa Baby.',
            btnPrimarioTexto: 'Explorar Acsa Home',
            btnPrimarioLink: 'home.html',
            btnSecundarioTexto: 'Conhecer Acsa Baby',
            btnSecundarioLink: 'baby.html'
        }
    ],
    home: [
        {
            img: 'img/banner-loja-1.jpg',
            alt: 'Acsa Home',
            tag: 'UNIVERSO CASA',
            titulo: 'Acsa Home',
            descricao: 'Texturas naturais, painéis ripados e revestimentos vinílicos de alto padrão.',
            btnPrimarioTexto: 'Ver Catálogo',
            btnPrimarioLink: '#dynamic-product-grid',
            btnSecundarioTexto: 'Falar com Consultor',
            btnSecundarioLink: 'https://wa.me/5521976846510'
        }
    ],
    baby: [
        {
            img: 'img/banner-loja-1.jpg',
            alt: 'Acsa Baby',
            tag: 'UNIVERSO INFANTIL',
            titulo: 'Acsa Baby',
            descricao: 'Papéis de parede atóxicos, laváveis e delicados para quartos de bebês e crianças.',
            btnPrimarioTexto: 'Ver Coleção Baby',
            btnPrimarioLink: '#dynamic-product-grid',
            btnSecundarioTexto: 'Falar com Consultor',
            btnSecundarioLink: 'https://wa.me/5521976846510'
        }
    ],
    marca: [
        {
            img: 'img/banner-loja-1.jpg',
            alt: 'A Marca Acsa Design',
            tag: 'NOSSA ESSÊNCIA',
            titulo: 'Design que Acolhe e Transforma',
            descricao: 'Curadoria especializada em revestimentos e acabamentos decorativos.',
            btnPrimarioTexto: 'Explorar Coleções',
            btnPrimarioLink: 'home.html',
            btnSecundarioTexto: '',
            btnSecundarioLink: ''
        }
    ]
};

let categoriaAtiva = 'Todas';
let subcategoriaAtiva = null;

function escaparHTML(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function formatarMoeda(valor) {
    return 'R$ ' + Number(valor || 0).toFixed(2).replace('.', ',');
}

function getSufixoVenda(tipoVenda) {
    const mapa = {
        rolo: ' / rolo',
        barra: ' / barra',
        placa: ' / placa',
        caixa: ' / caixa',
        m2: ' / m²',
        unidade: ''
    };
    return mapa[tipoVenda] ?? '';
}

function getCatalogo() {
    try {
        const salvo = JSON.parse(localStorage.getItem('acsaCatalogo') || 'null');
        if (Array.isArray(salvo) && salvo.length > 0) return salvo;
    } catch (_) {}
    return JSON.parse(JSON.stringify(CATALOGO_INICIAL));
}

function saveCatalogo(lista) {
    if (!Array.isArray(lista)) return;
    localStorage.setItem('acsaCatalogo', JSON.stringify(lista));
}

function saveCatalogoCache(produto) {
    if (!produto || !produto.id) return;
    const cat = getCatalogo();
    const idx = cat.findIndex(p => String(p.id) === String(produto.id));
    if (idx >= 0) cat[idx] = produto;
    else cat.unshift(produto);
    saveCatalogo(cat);
}

async function sincronizarCatalogoGlobal() {
    try {
        if (typeof buscarProdutosSupabase === 'function') {
            const remotos = await buscarProdutosSupabase();
            if (Array.isArray(remotos) && remotos.length > 0) {
                saveCatalogo(remotos);
                return remotos;
            }
        }
    } catch (err) {
        console.warn('Usando cache local do catálogo:', err);
    }
    return getCatalogo();
}

function abrirProdutoPorId(id) {
    localStorage.setItem('acsaProdutoAtualId', String(id));
    window.location.href = `produto.html?id=${encodeURIComponent(id)}`;
}

function criarCardProdutoHTML(produto) {
    const img = produto.imagemPrincipal || (Array.isArray(produto.imagens) && produto.imagens[0]) || 'img/banner-loja-1.jpg';
    const preco = Number(produto.preco || 0);
    const precoAntigo = Number(produto.precoAntigo || 0);
    const temDesconto = precoAntigo > preco;
    const sufixo = getSufixoVenda(produto.tipoVenda);

    return `
        <article class="product-card" data-id="${escaparHTML(produto.id)}">
            <a href="produto.html?id=${encodeURIComponent(produto.id)}" onclick="localStorage.setItem('acsaProdutoAtualId', '${escaparHTML(produto.id)}')" class="product-img-wrap">
                ${temDesconto ? `<span class="product-badge">-${Math.round(((precoAntigo - preco) / precoAntigo) * 100)}%</span>` : ''}
                <img src="${escaparHTML(img)}" alt="${escaparHTML(produto.nome)}" loading="lazy">
            </a>
            <div class="product-info">
                <span class="product-category">${escaparHTML(produto.categoria || '')}${produto.subcategoria ? ' • ' + escaparHTML(produto.subcategoria) : ''}</span>
                <h3 class="product-title">
                    <a href="produto.html?id=${encodeURIComponent(produto.id)}" onclick="localStorage.setItem('acsaProdutoAtualId', '${escaparHTML(produto.id)}')">${escaparHTML(produto.nome)}</a>
                </h3>
                <div class="product-pricing">
                    ${temDesconto ? `<span class="old-price">${formatarMoeda(precoAntigo)}</span>` : ''}
                    <span class="current-price">${formatarMoeda(preco)}<small>${sufixo}</small></span>
                </div>
                <div class="product-card-actions" style="display:flex;gap:8px;margin-top:10px;">
                    <button type="button" class="btn-primary" style="flex:1;padding:10px;border:none;cursor:pointer;font-size:12px;" onclick="adicionarAoCarrinho('${escaparHTML(produto.id)}', 1)">Adicionar</button>
                    <a href="produto.html?id=${encodeURIComponent(produto.id)}" onclick="localStorage.setItem('acsaProdutoAtualId', '${escaparHTML(produto.id)}')" class="btn-outline" style="padding:10px 12px;font-size:12px;margin-top:0;">Detalhes</a>
                </div>
            </div>
        </article>
    `;
}

function filtrarProdutosPagina(linha, categoria = 'Todas', subcategoria = null) {
    categoriaAtiva = categoria || 'Todas';
    subcategoriaAtiva = subcategoria || null;

    document.querySelectorAll('.category-bar .cat-btn').forEach(btn => {
        btn.classList.toggle('active', (btn.dataset.cat || 'Todas') === categoriaAtiva);
    });

    const catalogo = getCatalogo();
    const produtosLinha = linha ? catalogo.filter(p => (p.linha || 'home') === linha) : catalogo;

    const subBar = document.getElementById('subcategory-bar');
    if (subBar) {
        if (categoriaAtiva === 'Todas') {
            subBar.style.display = 'none';
            subBar.innerHTML = '';
        } else {
            const subs = [...new Set(
                produtosLinha
                    .filter(p => p.categoria === categoriaAtiva && p.subcategoria)
                    .map(p => p.subcategoria)
            )];
            if (subs.length > 0) {
                subBar.style.display = 'flex';
                subBar.innerHTML = `
                    <button type="button" class="sub-btn ${!subcategoriaAtiva ? 'active' : ''}" onclick="filtrarProdutosPagina('${escaparHTML(linha)}', '${escaparHTML(categoriaAtiva)}', null)">Todas</button>
                    ${subs.map(s => `<button type="button" class="sub-btn ${subcategoriaAtiva === s ? 'active' : ''}" onclick="filtrarProdutosPagina('${escaparHTML(linha)}', '${escaparHTML(categoriaAtiva)}', '${escaparHTML(s)}')">${escaparHTML(s)}</button>`).join('')}
                `;
            } else {
                subBar.style.display = 'none';
                subBar.innerHTML = '';
            }
        }
    }

    const filtrados = produtosLinha.filter(p => {
        if (categoriaAtiva !== 'Todas' && p.categoria !== categoriaAtiva) return false;
        if (subcategoriaAtiva && p.subcategoria !== subcategoriaAtiva) return false;
        return true;
    });

    const grid = document.getElementById('dynamic-product-grid');
    if (!grid) return;

    if (!filtrados.length) {
        grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;padding:40px 16px;color:#777;">Nenhum produto encontrado nesta categoria no momento.</p>`;
        return;
    }
    grid.innerHTML = filtrados.map(criarCardProdutoHTML).join('');
}

// ==========================================
// CARRINHO DE COMPRAS
// ==========================================
function getCarrinho() {
    try {
        const c = JSON.parse(localStorage.getItem('acsaCarrinho') || '[]');
        return Array.isArray(c) ? c : [];
    } catch (_) {
        return [];
    }
}

function saveCarrinho(itens) {
    localStorage.setItem('acsaCarrinho', JSON.stringify(itens));
    atualizarBadgeCarrinho();
    renderizarCarrinho();
}

function adicionarAoCarrinho(produtoId, quantidade = 1) {
    const cat = getCatalogo();
    const prod = cat.find(p => String(p.id) === String(produtoId));
    if (!prod) return;

    const carrinho = getCarrinho();
    const existente = carrinho.find(i => String(i.id) === String(produtoId));
    const qtdAdd = Math.max(1, parseInt(quantidade, 10) || 1);

    if (existente) {
        existente.quantidade += qtdAdd;
    } else {
        carrinho.push({
            id: prod.id,
            nome: prod.nome,
            preco: Number(prod.preco || 0),
            imagem: prod.imagemPrincipal || prod.imagens?.[0] || 'img/banner-loja-1.jpg',
            tipoVenda: prod.tipoVenda || 'rolo',
            quantidade: qtdAdd
        });
    }

    saveCarrinho(carrinho);
    abrirCarrinho();
}

function alterarQuantidadeCarrinho(produtoId, delta) {
    const carrinho = getCarrinho();
    const idx = carrinho.findIndex(i => String(i.id) === String(produtoId));
    if (idx === -1) return;
    carrinho[idx].quantidade += delta;
    if (carrinho[idx].quantidade <= 0) carrinho.splice(idx, 1);
    saveCarrinho(carrinho);
}

function removerDoCarrinho(produtoId) {
    saveCarrinho(getCarrinho().filter(i => String(i.id) !== String(produtoId)));
}

function atualizarBadgeCarrinho() {
    const totalQtd = getCarrinho().reduce((acc, item) => acc + Number(item.quantidade || 0), 0);
    document.querySelectorAll('#cart-count').forEach(el => { el.textContent = String(totalQtd); });
}

function renderizarCarrinho() {
    const container = document.getElementById('cart-items');
    const subtotalEl = document.getElementById('cart-subtotal');
    if (!container) return;

    const carrinho = getCarrinho();
    if (!carrinho.length) {
        container.innerHTML = '<p class="empty-cart-msg">Sua sacola está vazia.</p>';
        if (subtotalEl) subtotalEl.textContent = 'R$ 0,00';
        return;
    }

    let subtotal = 0;
    container.innerHTML = carrinho.map(item => {
        const totalItem = Number(item.preco || 0) * Number(item.quantidade || 1);
        subtotal += totalItem;
        return `
            <div class="cart-item" style="display:flex;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid var(--border-gray, #eee);">
                <img src="${escaparHTML(item.imagem)}" alt="${escaparHTML(item.nome)}" style="width:56px;height:56px;object-fit:cover;border-radius:6px;">
                <div style="flex:1;min-width:0;">
                    <strong style="font-size:13px;display:block;margin-bottom:4px;">${escaparHTML(item.nome)}</strong>
                    <span style="font-size:12px;color:#666;">${formatarMoeda(item.preco)} × ${item.quantidade}</span>
                    <div style="display:flex;gap:6px;align-items:center;margin-top:6px;">
                        <button type="button" onclick="alterarQuantidadeCarrinho('${escaparHTML(item.id)}', -1)" style="width:24px;height:24px;cursor:pointer;">-</button>
                        <span style="font-size:12px;min-width:18px;text-align:center;">${item.quantidade}</span>
                        <button type="button" onclick="alterarQuantidadeCarrinho('${escaparHTML(item.id)}', 1)" style="width:24px;height:24px;cursor:pointer;">+</button>
                        <button type="button" onclick="removerDoCarrinho('${escaparHTML(item.id)}')" style="margin-left:auto;background:none;border:none;color:#b54b4b;font-size:11px;cursor:pointer;">Remover</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    if (subtotalEl) subtotalEl.textContent = formatarMoeda(subtotal);
}

function abrirCarrinho() {
    document.getElementById('cart-drawer')?.classList.add('open');
    document.getElementById('cart-overlay')?.classList.add('open');
}

function toggleCart() {
    document.getElementById('cart-drawer')?.classList.toggle('open');
    document.getElementById('cart-overlay')?.classList.toggle('open');
}

// ==========================================
// BUSCA GLOBAL
// ==========================================
function toggleSearch() {
    const overlay = document.getElementById('search-overlay');
    if (!overlay) return;
    overlay.classList.toggle('open');
    if (overlay.classList.contains('open')) {
        document.getElementById('global-search-input')?.focus();
    }
}

function executeSearch(event) {
    event.preventDefault();
    const termo = (document.getElementById('global-search-input')?.value || '').trim().toLowerCase();
    if (!termo) return;

    const grid = document.getElementById('dynamic-product-grid');
    if (grid) {
        const resultados = getCatalogo().filter(p =>
            (p.nome || '').toLowerCase().includes(termo) ||
            (p.categoria || '').toLowerCase().includes(termo) ||
            (p.subcategoria || '').toLowerCase().includes(termo) ||
            (p.descricao || '').toLowerCase().includes(termo)
        );
        grid.innerHTML = resultados.length
            ? resultados.map(criarCardProdutoHTML).join('')
            : `<p style="grid-column:1/-1;text-align:center;padding:40px 16px;color:#777;">Nenhum resultado para "${escaparHTML(termo)}".</p>`;
        toggleSearch();
    } else {
        localStorage.setItem('acsaBuscaTermo', termo);
        window.location.href = 'home.html';
    }
}

// ==========================================
// BANNERS HERO (LOCAL + SUPABASE)
// ==========================================
function getHeroBannersLocal() {
    try {
        const salvo = JSON.parse(localStorage.getItem('acsaHeroBanners') || 'null');
        if (salvo && typeof salvo === 'object') {
            return { ...JSON.parse(JSON.stringify(HERO_BANNERS_PADRAO)), ...salvo };
        }
    } catch (_) {}
    return JSON.parse(JSON.stringify(HERO_BANNERS_PADRAO));
}

async function carregarHeroBannersDoBanco() {
    const local = getHeroBannersLocal();
    const client = window.supabaseClient;
    if (!client) return local;
    try {
        const { data, error } = await client.from('config_site').select('valor').eq('chave', 'hero_banners').maybeSingle();
        if (!error && data && data.valor) {
            const mesclado = { ...local, ...data.valor };
            localStorage.setItem('acsaHeroBanners', JSON.stringify(mesclado));
            return mesclado;
        }
    } catch (_) {}
    return local;
}

async function salvarHeroBannersNoBanco(mapaBanners) {
    localStorage.setItem('acsaHeroBanners', JSON.stringify(mapaBanners));
    const client = window.supabaseClient;
    if (!client) return;
    const { error } = await client.from('config_site').upsert({
        chave: 'hero_banners',
        valor: mapaBanners,
        atualizado_em: new Date().toISOString()
    }, { onConflict: 'chave' });
    if (error) throw error;
}

// ==========================================
// AUTENTICAÇÃO, EQUIPE & PEDIDOS (ADM / VENDEDOR)
// ==========================================
function getUsuarioLogado() {
    try {
        return JSON.parse(localStorage.getItem('acsaUsuarioLogado') || 'null');
    } catch (_) {
        return null;
    }
}

async function sincronizarSessaoSupabase() {
    const client = window.supabaseClient;
    if (!client || !client.auth) return getUsuarioLogado();
    try {
        const { data: { session } } = await client.auth.getSession();
        if (!session || !session.user) return getUsuarioLogado();
        const u = session.user;
        let nome = u.user_metadata?.full_name || u.user_metadata?.name || (u.email ? u.email.split('@')[0] : 'Usuário');
        let perfil = 'cliente';
        const { data: perfilRow } = await client.from('perfis').select('nome, perfil').eq('id', u.id).maybeSingle();
        if (perfilRow) {
            if (perfilRow.nome) nome = perfilRow.nome;
            if (perfilRow.perfil) perfil = perfilRow.perfil;
        }
        const obj = { id: u.id, nome, email: u.email || '', perfil };
        localStorage.setItem('acsaUsuarioLogado', JSON.stringify(obj));
        return obj;
    } catch (_) {
        return getUsuarioLogado();
    }
}

function getEquipeCadastrada() {
    try {
        const eq = JSON.parse(localStorage.getItem('acsaEquipe') || '[]');
        return Array.isArray(eq) ? eq : [];
    } catch (_) {
        return [];
    }
}

function cadastrarUsuarioEquipe({ nome, cpf, comissao, email, senha }) {
    if (!nome || !email || !senha) return { erro: 'Preencha nome, e-mail e senha.' };
    const eq = getEquipeCadastrada();
    if (eq.some(v => (v.email || '').toLowerCase() === email.trim().toLowerCase())) {
        return { erro: 'Já existe um vendedor com este e-mail.' };
    }
    const novo = {
        id: 'vend-' + Date.now(),
        nome: nome.trim(),
        cpf: (cpf || '').trim(),
        comissao: parseFloat(comissao) || 0,
        email: email.trim().toLowerCase(),
        senha: senha.trim(),
        perfil: 'vendedor'
    };
    eq.push(novo);
    localStorage.setItem('acsaEquipe', JSON.stringify(eq));
    return { ok: true, vendedor: novo };
}

function getPedidosRegistrados() {
    try {
        const p = JSON.parse(localStorage.getItem('acsaPedidos') || '[]');
        return Array.isArray(p) ? p : [];
    } catch (_) {
        return [];
    }
}

function salvarPedidoSistema(pedido) {
    const lista = getPedidosRegistrados();
    lista.unshift(pedido);
    localStorage.setItem('acsaPedidos', JSON.stringify(lista));
    return pedido;
}

document.addEventListener('DOMContentLoaded', () => {
    atualizarBadgeCarrinho();
    renderizarCarrinho();
});
