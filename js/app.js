// =========================================================
// 1. CATÁLOGO OFICIAL E DADOS INICIAIS (ACSA DESIGN)
// =========================================================
const CATALOGO_VERSAO = '2026-04-supabase-sync-v1';

const produtosIniciais = [
    {
        id: 'prod-linho-bege',
        nome: 'Papel de Parede Linho Bege Texturizado',
        linha: 'home',
        categoria: 'Papel de Parede',
        subcategoria: 'Minimalista',
        tipoVenda: 'rolo',
        preco: 189.90,
        precoAntigo: 229.90,
        coberturaRolo: 4.3,
        estoque: 25,
        imagemPrincipal: 'img/banner-loja-1.jpg',
        imagens: ['img/banner-loja-1.jpg'],
        descricao: 'Revestimento vinílico lavável com trama inspirada em linho natural.',
        fichaTecnica: { Material: 'Vinil Lavável', Cobertura: '4,3 m² por rolo', Aplicação: 'Cola para papel de parede' },
        destaque: true
    },
    {
        id: 'prod-ripado-carvalho',
        nome: 'Painel Ripado WPC Carvalho Mel',
        linha: 'home',
        categoria: 'Painel Ripado',
        subcategoria: 'Amadeirado',
        tipoVenda: 'barra',
        preco: 149.00,
        precoAntigo: 179.00,
        coberturaRolo: 0.48,
        estoque: 30,
        imagemPrincipal: 'img/banner-loja-1.jpg',
        imagens: ['img/banner-loja-1.jpg'],
        descricao: 'Barra ripada em compósito WPC de alta durabilidade para salas e quartos.',
        fichaTecnica: { Material: 'WPC (Madeira + Polímero)', Dimensões: '2,90m × 0,165m', Uso: 'Interno' },
        destaque: true
    },
    {
        id: 'prod-baby-maritimo',
        nome: 'Papel de Parede Aquarela Marítima Baby',
        linha: 'baby',
        categoria: 'Papel de Parede Infantil',
        subcategoria: 'Marítima',
        tipoVenda: 'rolo',
        preco: 199.90,
        precoAntigo: 239.90,
        coberturaRolo: 4.3,
        estoque: 18,
        imagemPrincipal: 'img/baby-banner-maritima.webp',
        imagens: ['img/baby-banner-maritima.webp'],
        descricao: 'Ilustração aquarelada em tons suaves, atóxica e lavável.',
        fichaTecnica: { Material: 'Vinil Atóxico', Cobertura: '4,3 m² por rolo', Indicação: 'Quarto Infantil' },
        destaque: true
    }
];

let categoriaAtiva = 'Todas';
let subcategoriaAtiva = null;

function escaparHTML(texto) {
    return String(texto ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

function getSufixoVenda(tipoVenda) {
    const mapa = {
        rolo: ' / rolo',
        barra: ' / barra',
        placa: ' / placa',
        m2: ' / m²',
        unidade: ' / un.'
    };
    return mapa[tipoVenda] || '';
}

function saveCatalogoCache(produtoAtualizado) {
    const lista = getCatalogo();
    const idx = lista.findIndex(p => String(p.id) === String(produtoAtualizado.id));
    if (idx >= 0) lista[idx] = produtoAtualizado;
    else lista.unshift(produtoAtualizado);
    localStorage.setItem('acsaCatalogo', JSON.stringify(lista));
    localStorage.setItem('acsaCatalogoVersao', CATALOGO_VERSAO);
}

function getCatalogo() {
    const versaoSalva = localStorage.getItem('acsaCatalogoVersao');
    const salvo = localStorage.getItem('acsaCatalogo');
    if (!salvo || versaoSalva !== CATALOGO_VERSAO) {
        const comEstoque = produtosIniciais.map(p => ({ ...p, estoque: p.estoque !== undefined ? p.estoque : 25 }));
        localStorage.setItem('acsaCatalogo', JSON.stringify(comEstoque));
        localStorage.setItem('acsaCatalogoVersao', CATALOGO_VERSAO);
        return comEstoque;
    }
    try {
        return JSON.parse(salvo);
    } catch (_) {
        return produtosIniciais;
    }
}

function saveCatalogo(lista) {
    localStorage.setItem('acsaCatalogo', JSON.stringify(lista));
    localStorage.setItem('acsaCatalogoVersao', CATALOGO_VERSAO);
}

async function sincronizarCatalogoGlobal() {
    if (typeof buscarProdutosSupabase !== 'function') return getCatalogo();
    try {
        const remotos = await buscarProdutosSupabase();
        if (Array.isArray(remotos) && remotos.length > 0) {
            const mapa = new Map(produtosIniciais.map(p => [String(p.id), p]));
            remotos.forEach(p => mapa.set(String(p.id), { ...(mapa.get(String(p.id)) || {}), ...p }));
            const mesclado = Array.from(mapa.values());
            saveCatalogo(mesclado);
            renderVitrineDestaques();
            renderPaginaCatalogoCompleto();
            if (typeof renderVitrineBaby === 'function') renderVitrineBaby();
            return mesclado;
        }
    } catch (_) {}
    return getCatalogo();
}

function criarCardProdutoHTML(p) {
    const img = p.imagemPrincipal || (p.imagens && p.imagens[0]) || 'img/banner-loja-1.jpg';
    const precoFmt = Number(p.preco || 0).toFixed(2).replace('.', ',');
    const precoAntFmt = Number(p.precoAntigo || 0) > Number(p.preco || 0)
        ? `<span class="old-price">R$ ${Number(p.precoAntigo).toFixed(2).replace('.', ',')}</span>`
        : '';
    return `
        <article class="product-card" onclick="abrirProdutoPorId('${p.id}')">
            <div class="product-img-box">
                <img src="${img}" alt="${escaparHTML(p.nome)}" loading="lazy">
            </div>
            <div class="product-info">
                <span class="product-cat">${escaparHTML(p.categoria || '')}</span>
                <h3 class="product-title">${escaparHTML(p.nome)}</h3>
                <div class="product-price-row">
                    <span class="price">R$ ${precoFmt}${getSufixoVenda(p.tipoVenda)}</span>
                    ${precoAntFmt}
                </div>
            </div>
        </article>
    `;
}

function abrirProdutoPorId(id) {
    localStorage.setItem('acsaProdutoAtualId', id);
    window.location.href = `produto.html?id=${encodeURIComponent(id)}`;
}

function renderVitrineDestaques() {
    const grid = document.getElementById('featured-products-grid');
    if (!grid) return;
    const destaques = getCatalogo().filter(p => p.destaque).slice(0, 8);
    grid.innerHTML = destaques.map(criarCardProdutoHTML).join('');
}

function filtrarProdutosPagina(linha, categoria = 'Todas', subcategoria = null) {
    categoriaAtiva = categoria;
    subcategoriaAtiva = subcategoria;
    document.querySelectorAll('.category-bar .cat-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.cat === categoria);
    });
    renderPaginaCatalogoCompleto(linha);
}

function renderPaginaCatalogoCompleto(linhaForcada = null) {
    const grid = document.getElementById('dynamic-product-grid');
    if (!grid) return;
    const linha = linhaForcada || (window.location.pathname.includes('baby') ? 'baby' : 'home');
    let lista = getCatalogo().filter(p => (p.linha || 'home').toLowerCase() === linha);
    if (categoriaAtiva && categoriaAtiva !== 'Todas') {
        lista = lista.filter(p => (p.categoria || '').toLowerCase().includes(categoriaAtiva.toLowerCase()));
    }
    if (subcategoriaAtiva) {
        lista = lista.filter(p => (p.subcategoria || '').toLowerCase().includes(subcategoriaAtiva.toLowerCase()));
    }
    grid.innerHTML = lista.length
        ? lista.map(criarCardProdutoHTML).join('')
        : '<p style="grid-column:1/-1;text-align:center;color:#777;padding:40px 0;">Nenhum produto encontrado.</p>';
}

// =========================================================
// 2. CARRINHO, BUSCA E UI
// =========================================================
function getCarrinho() {
    try { return JSON.parse(localStorage.getItem('acsaCart') || '[]'); } catch (_) { return []; }
}

function saveCarrinho(cart) {
    localStorage.setItem('acsaCart', JSON.stringify(cart));
    atualizarCarrinhoUI();
}

function adicionarAoCarrinho(produto, qtd = 1, detalhes = '') {
    const cart = getCarrinho();
    const idx = cart.findIndex(item => String(item.id) === String(produto.id) && item.detalhes === detalhes);
    if (idx >= 0) cart[idx].qtd += qtd;
    else cart.push({ id: produto.id, nome: produto.nome, preco: Number(produto.preco || 0), imagem: produto.imagemPrincipal || '', qtd, detalhes });
    saveCarrinho(cart);
    toggleCart(true);
}

function atualizarCarrinhoUI() {
    const cart = getCarrinho();
    const totalItens = cart.reduce((acc, i) => acc + (i.qtd || 1), 0);
    const subtotal = cart.reduce((acc, i) => acc + (Number(i.preco || 0) * (i.qtd || 1)), 0);
    document.querySelectorAll('#cart-count').forEach(el => { el.textContent = totalItens; });
    const subEl = document.getElementById('cart-subtotal');
    if (subEl) subEl.textContent = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;
    const box = document.getElementById('cart-items');
    if (!box) return;
    if (!cart.length) {
        box.innerHTML = '<p class="empty-cart-msg">Sua sacola está vazia.</p>';
        return;
    }
    box.innerHTML = cart.map((item, i) => `
        <div class="cart-item">
            <img src="${item.imagem || 'img/banner-loja-1.jpg'}" alt="${escaparHTML(item.nome)}">
            <div style="flex:1;">
                <strong style="font-size:13px;display:block;">${escaparHTML(item.nome)}</strong>
                <span style="font-size:12px;color:#777;">${item.qtd}x • R$ ${(item.preco * item.qtd).toFixed(2).replace('.', ',')}</span>
            </div>
            <button type="button" onclick="removerDoCarrinho(${i})" style="background:none;border:none;cursor:pointer;font-size:16px;">&times;</button>
        </div>
    `).join('');
}

function removerDoCarrinho(idx) {
    const cart = getCarrinho();
    cart.splice(idx, 1);
    saveCarrinho(cart);
}

function toggleCart(forceOpen = null) {
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-overlay');
    if (!drawer || !overlay) return;
    const abrir = forceOpen !== null ? forceOpen : !drawer.classList.contains('open');
    drawer.classList.toggle('open', abrir);
    overlay.classList.toggle('open', abrir);
}

function toggleSearch() {
    const overlay = document.getElementById('search-overlay');
    if (!overlay) return;
    overlay.classList.toggle('open');
    if (overlay.classList.contains('open')) {
        const input = document.getElementById('global-search-input');
        if (input) input.focus();
    }
}

function executeSearch(event) {
    event.preventDefault();
    const termo = (document.getElementById('global-search-input')?.value || '').trim().toLowerCase();
    if (!termo) return;
    localStorage.setItem('acsaBuscaTermo', termo);
    window.location.href = `home.html?busca=${encodeURIComponent(termo)}`;
}

document.addEventListener('DOMContentLoaded', () => {
    atualizarCarrinhoUI();
    renderVitrineDestaques();
    setTimeout(sincronizarCatalogoGlobal, 150);
});
