// ==========================================
// 1. CATÁLOGO OFICIAL ACSA DESIGN (PRODUTOS REAIS)
// ==========================================
const CATALOGO_VERSAO = "v3.4";

const produtosIniciais = [
    {
        id: "papel-xadrez-marrom",
        nome: "Papel de Parede Vinílico Xadrez Marrom Claro",
        linha: "home",
        categoria: "Papel de Parede",
        subcategoria: "Xadrez",
        preco: 331.80,
        precoAntigo: 389.90,
        tipoVenda: "rolo",
        coberturaRolo: 4.3,
        imagemPrincipal: "img/papel-xadrez-marrom.webp",
        imagens: [
            "img/papel-xadrez-marrom.webp",
            "img/papel-xadrez-marrom.webp",
            "img/papel-xadrez-marrom.webp"
        ],
        descricao: "Um modelo importado que agrega estilo e sofisticação. A cola já está inclusa no valor do rolo. Indicado para ambientes residenciais e comerciais.",
        fichaTecnica: {
            "Coleção": "Biarritz",
            "Padrão": "Decorativo",
            "Cor": "Marrom Claro",
            "Acabamento": "Vinílico, lavável, em alto relevo",
            "Rolo": "9,5 m × 0,53 m (cobertura de 4,3 m²)",
            "Incluso": "Cola para aplicação inclusa no valor",
            "Garantia": "2 anos contra defeitos de fabricação"
        },
        destaque: true
    },
    {
        id: "papel-cimento-queimado-cinza-verde",
        nome: "Papel de Parede Vinílico Cimento Queimado Cinza com Verde",
        linha: "home",
        categoria: "Papel de Parede",
        subcategoria: "Cimento Queimado",
        preco: 331.80,
        precoAntigo: 389.90,
        tipoVenda: "rolo",
        coberturaRolo: 4.3,
        imagemPrincipal: "img/papel-cimento-queimado.webp",
        imagens: [
            "img/papel-cimento-queimado.webp",
            "img/papel-cimento-queimado.webp",
            "img/papel-cimento-queimado.webp"
        ],
        descricao: "O efeito cimento queimado traz um visual industrial e contemporâneo. A cola já está inclusa no valor do rolo. Indicado para salas, lofts e ambientes comerciais.",
        fichaTecnica: {
            "Coleção": "Biarritz",
            "Padrão": "Cimento queimado",
            "Cor": "Cinza e Verde",
            "Acabamento": "Vinílico, lavável, em alto relevo",
            "Rolo": "9,5 m × 0,53 m (cobertura de 4,3 m²)",
            "Incluso": "Cola para aplicação inclusa no valor",
            "Garantia": "2 anos contra defeitos de fabricação"
        },
        destaque: true
    },
    {
        id: "papel-folhas-floral-verde",
        nome: "Papel de Parede Folhas Floral Verde c/ Off White e Brilho",
        linha: "home",
        categoria: "Papel de Parede",
        subcategoria: "Floral",
        preco: 331.80,
        precoAntigo: 389.90,
        tipoVenda: "rolo",
        coberturaRolo: 4.3,
        imagemPrincipal: "img/papel-floral-verde.webp",
        imagens: [
            "img/papel-floral-verde.webp",
            "img/papel-floral-verde.webp",
            "img/papel-floral-verde.webp"
        ],
        descricao: "O padrão floral traz leveza, natureza e delicadeza. A cola já está inclusa no valor do rolo. Indicado para quartos, salas e áreas de estar.",
        fichaTecnica: {
            "Coleção": "Valence",
            "Padrão": "Floral",
            "Cor": "Verde e Off White",
            "Acabamento": "Vinílico, lavável, com brilho, em alto relevo",
            "Rolo": "9,5 m × 0,53 m (cobertura de 4,3 m²)",
            "Incluso": "Cola para aplicação inclusa no valor",
            "Garantia": "2 anos contra defeitos de fabricação"
        },
        destaque: true
    },
    {
        id: "papel-floral-damask-rosa",
        nome: "Papel de Parede Floral Damask Rosa c/ Flores",
        linha: "home",
        categoria: "Papel de Parede",
        subcategoria: "Arabesco/Damask",
        preco: 331.80,
        precoAntigo: 389.90,
        tipoVenda: "rolo",
        coberturaRolo: 4.3,
        imagemPrincipal: "img/papel-damask-rosa.webp",
        imagens: [
            "img/papel-damask-rosa.webp",
            "img/papel-damask-rosa.webp",
            "img/papel-damask-rosa.webp"
        ],
        descricao: "O padrão arabesco damask traz sofisticação clássica e imponência. A cola já está inclusa no valor do rolo. Indicado para salas e ambientes sofisticados.",
        fichaTecnica: {
            "Coleção": "Valence",
            "Padrão": "Arabesco/Damask",
            "Cor": "Rosa",
            "Acabamento": "Vinílico, lavável, em alto relevo",
            "Rolo": "9,5 m × 0,53 m (cobertura de 4,3 m²)",
            "Incluso": "Cola para aplicação inclusa no valor",
            "Garantia": "2 anos contra defeitos de fabricação"
        },
        destaque: true
    },
    {
        id: "piso-vinilico-carvalho",
        nome: "Piso Vinílico Autocolante Régua - Carvalho",
        linha: "home",
        categoria: "Piso Vinílico",
        subcategoria: "Autocolante Régua",
        preco: 144.69,
        precoAntigo: 179.90,
        tipoVenda: "caixa",
        coberturaRolo: 2.09,
        imagemPrincipal: "img/piso-carvalho.webp",
        imagens: [
            "img/piso-carvalho.webp",
            "img/piso-carvalho.webp",
            "img/piso-carvalho.webp"
        ],
        descricao: "Cobre o piso existente imitando tábuas de madeira natural no padrão Carvalho, com instalação rápida e limpa.",
        fichaTecnica: {
            "Material": "Vinílico",
            "Cor / Padrão": "Carvalho",
            "Dimensões da Régua": "91,44 × 15,24 × 0,15",
            "Venda": "Caixa fechada",
            "Instalação": "Autocolante, rápida e limpa"
        },
        destaque: true
    },
    {
        id: "piso-vinilico-madeira-demolicao",
        nome: "Piso Vinílico Autocolante Régua - Madeira de Demolição",
        linha: "home",
        categoria: "Piso Vinílico",
        subcategoria: "Autocolante Régua",
        preco: 144.69,
        precoAntigo: 179.90,
        tipoVenda: "caixa",
        coberturaRolo: 2.09,
        imagemPrincipal: "img/piso-demolicao.webp",
        imagens: [
            "img/piso-demolicao.webp",
            "img/piso-demolicao.webp",
            "img/piso-demolicao.webp"
        ],
        descricao: "Cobre o piso existente imitando tábuas de madeira de demolição, com instalação rápida e limpa.",
        fichaTecnica: {
            "Material": "Vinílico",
            "Cor / Padrão": "Madeira de Demolição",
            "Dimensões da Régua": "91,44 × 15,24 × 0,15",
            "Venda": "Caixa fechada",
            "Instalação": "Autocolante, rápida e limpa"
        },
        destaque: false
    },
    {
        id: "ripado-interno-preto-amadeirado",
        nome: "Painel Ripado Interno WPC - Preto Amadeirado - 2,90m x 0,16m",
        linha: "home",
        categoria: "Painel Ripado",
        subcategoria: "Interno",
        preco: 269.80,
        precoAntigo: 319.90,
        tipoVenda: "placa",
        coberturaRolo: 0.464,
        imagemPrincipal: "img/ripado-interno-preto.webp",
        imagens: [
            "img/ripado-interno-preto.webp",
            "img/ripado-interno-preto.webp",
            "img/ripado-interno-preto.webp"
        ],
        descricao: "Transforma painel de TV, cabeceira e paredes internas com efeito ripado moderno.",
        fichaTecnica: {
            "Uso": "Interno (Painel de TV, cabeceiras e paredes)",
            "Material": "WPC (Wood Plastic Composite)",
            "Cor": "Preto Amadeirado",
            "Medida": "2,90m x 0,16m (0,464 m² por placa)"
        },
        destaque: false
    },
    {
        id: "ripado-interno-meia-grade-cedro",
        nome: "Painel Ripado Interno WPC Meia Grade - Cedro - 1,40m x 0,16m",
        linha: "home",
        categoria: "Painel Ripado",
        subcategoria: "Interno",
        preco: 269.80,
        precoAntigo: 319.90,
        tipoVenda: "placa",
        coberturaRolo: 0.224,
        imagemPrincipal: "img/ripado-interno-cedro.webp",
        imagens: [
            "img/ripado-interno-cedro.webp",
            "img/ripado-interno-cedro.webp",
            "img/ripado-interno-cedro.webp"
        ],
        descricao: "Transforma painel de TV, cabeceira e paredes internas com efeito ripado moderno.",
        fichaTecnica: {
            "Uso": "Interno (Meia parede, cabeceiras e detalhes)",
            "Material": "WPC (Wood Plastic Composite)",
            "Cor": "Cedro",
            "Medida": "1,40m x 0,16m (0,224 m² por placa)"
        },
        destaque: false
    },
    {
        id: "ripado-externo-preto",
        nome: "Painel Ripado Externo WPC - Preto 2,90m x 22cm",
        linha: "home",
        categoria: "Painel Ripado",
        subcategoria: "Externo",
        preco: 269.80,
        precoAntigo: 319.90,
        tipoVenda: "placa",
        coberturaRolo: 0.638,
        imagemPrincipal: "img/ripado-externo-preto.webp",
        imagens: [
            "img/ripado-externo-preto.webp",
            "img/ripado-externo-preto.webp",
            "img/ripado-externo-preto.webp"
        ],
        descricao: "Reveste fachadas, áreas gourmet, muros e varandas com resistência às intempéries.",
        fichaTecnica: {
            "Uso": "Externo (Fachadas, áreas gourmet, muros e varandas)",
            "Material": "WPC de alta resistência às intempéries",
            "Cor": "Preto",
            "Medida": "2,90m x 22cm (0,638 m² por placa)"
        },
        destaque: false
    },
    {
        id: "ripado-externo-marrom",
        nome: "Painel Ripado Externo WPC - Marrom 2,90m x 22cm",
        linha: "home",
        categoria: "Painel Ripado",
        subcategoria: "Externo",
        preco: 269.80,
        precoAntigo: 319.90,
        tipoVenda: "placa",
        coberturaRolo: 0.638,
        imagemPrincipal: "img/ripado-externo-marrom.webp",
        imagens: [
            "img/ripado-externo-marrom.webp",
            "img/ripado-externo-marrom.webp",
            "img/ripado-externo-marrom.webp"
        ],
        descricao: "Reveste fachadas, áreas gourmet, muros e varandas com resistência às intempéries.",
        fichaTecnica: {
            "Uso": "Externo (Fachadas, áreas gourmet, muros e varandas)",
            "Material": "WPC de alta resistência às intempéries",
            "Cor": "Marrom",
            "Medida": "2,90m x 22cm (0,638 m² por placa)"
        },
        destaque: false
    },
    {
        id: "jardim-artificial-palma",
        nome: "Jardim Artificial Palma - Placa 40x60cm",
        linha: "home",
        categoria: "Jardim Artificial",
        subcategoria: "Placas 40x60cm",
        preco: 199.80,
        precoAntigo: 239.90,
        tipoVenda: "placa",
        coberturaRolo: 0.24,
        imagemPrincipal: "img/jardim-palma.webp",
        imagens: [
            "img/jardim-palma.webp",
            "img/jardim-palma.webp",
            "img/jardim-palma.webp"
        ],
        descricao: "Cria paredes verdes e muros ingleses em áreas internas e externas, sem rega.",
        fichaTecnica: {
            "Modelo": "Palma",
            "Aplicação": "Áreas internas e externas (sem necessidade de rega)",
            "Medida": "Placa 40x60cm (cobertura de 0,24 m²)"
        },
        destaque: false
    },
    {
        id: "jardim-artificial-lume",
        nome: "Jardim Artificial Lume - Placa 40x60cm",
        linha: "home",
        categoria: "Jardim Artificial",
        subcategoria: "Placas 40x60cm",
        preco: 199.80,
        precoAntigo: 239.90,
        tipoVenda: "placa",
        coberturaRolo: 0.24,
        imagemPrincipal: "img/jardim-lume.webp",
        imagens: [
            "img/jardim-lume.webp",
            "img/jardim-lume.webp",
            "img/jardim-lume.webp"
        ],
        descricao: "Cria paredes verdes e muros ingleses em áreas internas e externas, sem rega.",
        fichaTecnica: {
            "Modelo": "Lume",
            "Aplicação": "Áreas internas e externas (sem necessidade de rega)",
            "Medida": "Placa 40x60cm (cobertura de 0,24 m²)"
        },
        destaque: false
    },
    {
        id: "jardim-artificial-serena",
        nome: "Jardim Artificial Serena - Placa 40x60cm",
        linha: "home",
        categoria: "Jardim Artificial",
        subcategoria: "Placas 40x60cm",
        preco: 199.80,
        precoAntigo: 239.90,
        tipoVenda: "placa",
        coberturaRolo: 0.24,
        imagemPrincipal: "img/jardim-serena.webp",
        imagens: [
            "img/jardim-serena.webp",
            "img/jardim-serena.webp",
            "img/jardim-serena.webp"
        ],
        descricao: "Cria paredes verdes e muros ingleses em áreas internas e externas, sem rega.",
        fichaTecnica: {
            "Modelo": "Serena",
            "Aplicação": "Áreas internas e externas (sem necessidade de rega)",
            "Medida": "Placa 40x60cm (cobertura de 0,24 m²)"
        },
        destaque: false
    },
    // --- PRODUTOS LINHA ACSA BABY ---
    {
        id: "baby-nuvens-azul",
        nome: "Papel de Parede Vinílico Nuvens Suaves Azul Céu",
        linha: "baby",
        categoria: "Papel de Parede",
        subcategoria: "Nuvens & Céu",
        preco: 331.80,
        precoAntigo: 389.90,
        tipoVenda: "rolo",
        coberturaRolo: 4.3,
        estoque: 25,
        imagemPrincipal: "",
        imagens: [],
        descricao: "Estampa delicada de nuvens em aquarela sobre fundo azul pastel, ideal para quartos de recém-nascidos e ambientes serenos. Cola inclusa no valor.",
        fichaTecnica: {
            "Coleção": "Acsa Baby Dreams",
            "Padrão": "Infantil / Lúdico",
            "Cor": "Azul Céu e Branco",
            "Acabamento": "Vinílico fosco, lavável e atóxico (sem cheiro)",
            "Medida / Rolo": "9,5 m × 0,53 m (cobertura de 4,3 m²)",
            "Incluso": "Cola para aplicação inclusa no valor",
            "Garantia": "2 anos contra defeitos de fabricação"
        },
        destaque: false
    },
    {
        id: "baby-safari-aquarela",
        nome: "Papel de Parede Vinílico Safári Aquarela Bege",
        linha: "baby",
        categoria: "Papel de Parede",
        subcategoria: "Safári & Animais",
        preco: 331.80,
        precoAntigo: 389.90,
        tipoVenda: "rolo",
        coberturaRolo: 4.3,
        estoque: 20,
        imagemPrincipal: "",
        imagens: [],
        descricao: "Ilustrações suaves de animais do safári em tons terrosos e neutros, perfeito para composições montessorianas unissex. Cola inclusa no valor.",
        fichaTecnica: {
            "Coleção": "Acsa Baby Nature",
            "Padrão": "Infantil / Safári",
            "Cor": "Bege Areia e Verde Sálvia",
            "Acabamento": "Vinílico texturizado, lavável e sem odor",
            "Medida / Rolo": "9,5 m × 0,53 m (cobertura de 4,3 m²)",
            "Incluso": "Cola para aplicação inclusa no valor",
            "Garantia": "2 anos contra defeitos de fabricação"
        },
        destaque: false
    },
    {
        id: "baby-poa-rose",
        nome: "Papel de Parede Vinílico Poá Delicado Rosé",
        linha: "baby",
        categoria: "Papel de Parede",
        subcategoria: "Poá & Geométrico",
        preco: 331.80,
        precoAntigo: 389.90,
        tipoVenda: "rolo",
        coberturaRolo: 4.3,
        estoque: 30,
        imagemPrincipal: "",
        imagens: [],
        descricao: "Bolinhas minimalistas em tom rosé suave sobre base off-white, trazendo leveza e elegância atemporal ao quarto infantil. Cola inclusa no valor.",
        fichaTecnica: {
            "Coleção": "Acsa Baby Classic",
            "Padrão": "Poá Minimalista",
            "Cor": "Off-White e Rosé",
            "Acabamento": "Vinílico fosco lavável",
            "Medida / Rolo": "9,5 m × 0,53 m (cobertura de 4,3 m²)",
            "Incluso": "Cola para aplicação inclusa no valor",
            "Garantia": "2 anos contra defeitos de fabricação"
        },
        destaque: false
    },
    {
        id: "baby-boiserie-verde",
        nome: "Boiserie Autoadesivo em EVA para Quarto Infantil (Barra 2,5m)",
        linha: "baby",
        categoria: "Molduras & Boiserie",
        subcategoria: "Acabamento Clássico",
        preco: 49.90,
        precoAntigo: 64.90,
        tipoVenda: "unidade",
        coberturaRolo: 1,
        estoque: 40,
        imagemPrincipal: "",
        imagens: [],
        descricao: "Moldura flexível de fácil aplicação sem sujeira, ideal para criar meia-parede ou quadros decorativos combinando com papel de parede.",
        fichaTecnica: {
            "Coleção": "Acsa Baby Arquitetura",
            "Material": "EVA de alta densidade (aceita pintura)",
            "Dimensões": "2,50 m de comprimento × 4 cm de largura",
            "Instalação": "Autoadesiva de alta fixação",
            "Garantia": "2 anos contra defeitos de fabricação"
        },
        destaque: false
    }
];

function getCatalogo() {
    const versaoSalva = localStorage.getItem('acsaCatalogoVersao');
    const salvo = localStorage.getItem('acsaCatalogo');
    if (!salvo || versaoSalva !== CATALOGO_VERSAO) {
        const comEstoque = produtosIniciais.map(p => ({
            ...p,
            estoque: p.estoque !== undefined ? p.estoque : 25
        }));
        localStorage.setItem('acsaCatalogo', JSON.stringify(comEstoque));
        localStorage.setItem('acsaCatalogoVersao', CATALOGO_VERSAO);
        return comEstoque;
    }
    return JSON.parse(salvo);
}

function saveCatalogo(lista) {
    localStorage.setItem('acsaCatalogo', JSON.stringify(lista));
}

function getSufixoVenda(tipoVenda) {
    if (tipoVenda === 'rolo') return ' / rolo';
    if (tipoVenda === 'barra') return ' / barra';
    if (tipoVenda === 'placa') return ' / placa';
    if (tipoVenda === 'caixa') return ' / caixa';
    if (tipoVenda === 'm2') return ' / m²';
    return '';
}

// ==========================================
// 2. BARRA DE BUSCA GLOBAL EM TEMPO REAL
// ==========================================
function toggleSearch() {
    const searchBar = document.getElementById('search-overlay');
    const searchInput = document.getElementById('global-search-input');
    if (!searchBar) return;

    searchBar.classList.toggle('open');
    if (searchBar.classList.contains('open') && searchInput) {
        searchInput.value = '';
        renderSearchResults('');
        searchInput.focus();
    }
}

function executeSearch(event) {
    if (event) event.preventDefault();
    const query = document.getElementById('global-search-input').value.trim();
    renderSearchResults(query);
}

function renderSearchResults(termo) {
    let resultsBox = document.getElementById('search-results-dropdown');
    const searchBar = document.getElementById('search-overlay');

    if (!resultsBox && searchBar) {
        resultsBox = document.createElement('div');
        resultsBox.id = 'search-results-dropdown';
        resultsBox.className = 'search-results-dropdown';
        searchBar.appendChild(resultsBox);
    }
    if (!resultsBox) return;

    const filtro = termo.toLowerCase();
    if (!filtro) {
        resultsBox.style.display = 'none';
        return;
    }

    const catalogo = getCatalogo();
    const encontrados = catalogo.filter(p =>
        p.nome.toLowerCase().includes(filtro) ||
        p.categoria.toLowerCase().includes(filtro) ||
        p.subcategoria.toLowerCase().includes(filtro) ||
        (p.descricao && p.descricao.toLowerCase().includes(filtro))
    );

    resultsBox.style.display = 'block';

    if (encontrados.length === 0) {
        resultsBox.innerHTML = `<div class="search-empty">Nenhum produto encontrado para "${termo}".</div>`;
        return;
    }

    resultsBox.innerHTML = encontrados.map(p => {
        const imgUrl = p.imagemPrincipal || (p.imagens && p.imagens[0]) || '';
        const sufixo = getSufixoVenda(p.tipoVenda);
        return `
            <div class="search-result-item" onclick="abrirProdutoPorId('${p.id}')">
                <div style="display: flex; align-items: center; gap: 14px;">
                    ${imgUrl ? `<img src="${imgUrl}" style="width: 48px; height: 48px; object-fit: cover; border: 1px solid var(--border-gray);">` : ''}
                    <div>
                        <span class="search-item-cat">${p.categoria.toUpperCase()} • ${p.subcategoria.toUpperCase()}</span>
                        <strong>${p.nome}</strong>
                    </div>
                </div>
                <span class="search-item-price">R$ ${Number(p.preco).toFixed(2).replace('.', ',')}${sufixo}</span>
            </div>
        `;
    }).join('');
}

// ==========================================
// 3. REDIRECIONAMENTO PARA PÁGINA DO PRODUTO
// ==========================================
function abrirProdutoPorId(id) {
    const catalogo = getCatalogo();
    const produto = catalogo.find(p => p.id === id) || catalogo[0];
    localStorage.setItem('produtoSelecionado', JSON.stringify(produto));
    window.location.href = 'detalhe-produto.html';
}

function abrirProduto(nome, categoria, preco, precoAntigo, precisaMetragem) {
    const catalogo = getCatalogo();
    const encontrado = catalogo.find(p => p.nome === nome);
    if (encontrado) {
        abrirProdutoPorId(encontrado.id);
        return;
    }
    const dados = {
        nome: nome,
        categoria: categoria,
        subcategoria: "",
        preco: preco,
        precoAntigo: precoAntigo,
        tipoVenda: precisaMetragem ? "m2" : "unidade",
        imagemPrincipal: "",
        imagens: [],
        descricao: "Peça exclusiva com curadoria Acsa Design.",
        fichaTecnica: {}
    };
    localStorage.setItem('produtoSelecionado', JSON.stringify(dados));
    window.location.href = 'detalhe-produto.html';
}

// ==========================================
// 4. CARDS, VITRINE E FILTROS DE CATEGORIA / SUBCATEGORIA
// ==========================================
const HEART_SVG = `
<svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
</svg>`;

function criarCardProdutoHTML(p) {
    const sufixo = getSufixoVenda(p.tipoVenda);
    const imgUrl = p.imagemPrincipal || (p.imagens && p.imagens[0]) || '';
    const semEstoque = Number(p.estoque ?? 0) <= 0;
    const badgeTexto = semEstoque
        ? 'ESGOTADO'
        : ((p.fichaTecnica && p.fichaTecnica['Coleção']) ? p.fichaTecnica['Coleção'].toUpperCase() : p.subcategoria.toUpperCase());
    const favoritado = isProductFavorited(p.id);

    return `
        <article class="product-card" data-id="${p.id}" style="${semEstoque ? 'opacity: 0.78;' : ''}">
            <div class="product-img" style="cursor:pointer; overflow: hidden;" onclick="abrirProdutoPorId('${p.id}')">
                <span class="badge" style="${semEstoque ? 'background: #8b2626; color: #fff;' : ''}">${badgeTexto}</span>
                <button type="button" class="fav-card-btn ${favoritado ? 'active' : ''}" data-fav-id="${p.id}" onclick="toggleFavorite(event, '${p.id}')" title="Salvar nos Favoritos">
                    ${HEART_SVG}
                </button>
                ${imgUrl
                    ? `<img src="${imgUrl}" alt="${p.nome}" style="width: 100%; height: 100%; object-fit: cover;">`
                    : `<span>[ Foto ${p.categoria} ]</span>`}
            </div>
            <div class="product-details">
                <span style="font-size: 11px; color: #888; text-transform: uppercase;">${p.categoria} • ${p.subcategoria}</span>
                <h3>${p.nome}</h3>
                <span class="price">R$ ${Number(p.preco).toFixed(2).replace('.', ',')}${sufixo}</span>
                <button type="button" class="btn-outline" style="width:100%;" onclick="abrirProdutoPorId('${p.id}')">
                    ${semEstoque ? 'Indisponível' : 'Ver Produto'}
                </button>
            </div>
        </article>
    `;
}

function renderVitrineDestaques() {
    const grid = document.getElementById('vitrine-destaques-grid');
    if (!grid) return;

    const catalogo = getCatalogo();
    const ordenados = [
        ...catalogo.filter(p => p.destaque),
        ...catalogo.filter(p => !p.destaque)
    ];

    grid.innerHTML = ordenados.map(p => criarCardProdutoHTML(p)).join('');
}

let categoriaAtiva = 'Todas';
let subcategoriaAtiva = 'Todas';

function filtrarProdutosPagina(linhaDesejada, categoria, subcategoria) {
    if (categoria !== null) {
        categoriaAtiva = categoria;
        subcategoriaAtiva = 'Todas';
    }
    if (subcategoria !== null) {
        subcategoriaAtiva = subcategoria;
    }

    const grid = document.getElementById('dynamic-product-grid');
    const subFilterBar = document.getElementById('subcategory-bar');
    if (!grid) return;

    document.querySelectorAll('.cat-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.cat === categoriaAtiva);
    });

    const catalogo = getCatalogo();
    const produtosDaLinha = catalogo.filter(p => !linhaDesejada || p.linha === linhaDesejada);

    if (subFilterBar) {
        if (categoriaAtiva === 'Todas') {
            subFilterBar.style.display = 'none';
        } else {
            const subcategoriasUnicas = ['Todas', ...new Set(
                produtosDaLinha
                    .filter(p => p.categoria === categoriaAtiva)
                    .map(p => p.subcategoria)
            )];

            if (subcategoriasUnicas.length > 1) {
                subFilterBar.style.display = 'flex';
                subFilterBar.innerHTML = `<span class="sub-label">Estilo / Padrão:</span>` + subcategoriasUnicas.map(sub => `
                    <button type="button" class="sub-btn ${sub === subcategoriaAtiva ? 'active' : ''}"
                        onclick="filtrarProdutosPagina('${linhaDesejada}', null, '${sub}')">
                        ${sub}
                    </button>
                `).join('');
            } else {
                subFilterBar.style.display = 'none';
            }
        }
    }

    const filtrados = produtosDaLinha.filter(p => {
        const matchCat = (categoriaAtiva === 'Todas') || (p.categoria === categoriaAtiva);
        const matchSub = (subcategoriaAtiva === 'Todas') || (p.subcategoria === subcategoriaAtiva);
        return matchCat && matchSub;
    });

    if (filtrados.length === 0) {
        grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #888; padding: 40px 0;">Nenhum produto cadastrado nesta categoria ainda.</p>`;
        return;
    }

    grid.innerHTML = filtrados.map(p => criarCardProdutoHTML(p)).join('');
}

// ==========================================
// 5. SACOLA (CARRINHO) GLOBAL PERSISTENTE
// ==========================================
function getCart() {
    return JSON.parse(localStorage.getItem('acsaCart')) || [];
}

function saveCart(cart) {
    localStorage.setItem('acsaCart', JSON.stringify(cart));
    renderCartUI();
}

function addItemToGlobalCart(nome, detalhe, precoTotal) {
    const cart = getCart();
    cart.push({
        id: Date.now(),
        nome: nome,
        detalhe: detalhe,
        preco: precoTotal
    });
    saveCart(cart);

    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-overlay');
    if (drawer && !drawer.classList.contains('open')) {
        drawer.classList.add('open');
        if (overlay) overlay.classList.add('open');
    }
}

function removeFromCart(id) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== id);
    saveCart(cart);
}

function toggleCart() {
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-overlay');
    if (drawer) drawer.classList.toggle('open');
    if (overlay) overlay.classList.toggle('open');
}

function renderCartUI() {
    const cart = getCart();
    const countEl = document.getElementById('cart-count');
    if (countEl) countEl.innerText = cart.length;

    const itemsContainer = document.getElementById('cart-items');
    const subtotalEl = document.getElementById('cart-subtotal');
    if (!itemsContainer || !subtotalEl) return;

    if (cart.length === 0) {
        itemsContainer.innerHTML = '<p class="empty-cart-msg" style="color: #888; font-size: 14px;">Sua sacola está vazia.</p>';
        subtotalEl.innerText = 'R$ 0,00';
        return;
    }

    let subtotal = 0;
    itemsContainer.innerHTML = '';

    cart.forEach(item => {
        subtotal += item.preco;
        itemsContainer.innerHTML += `
            <div class="cart-item-row" style="display: flex; justify-content: space-between; align-items: flex-start; padding-bottom: 14px; margin-bottom: 14px; border-bottom: 1px solid var(--border-gray);">
                <div style="padding-right: 12px;">
                    <strong style="font-size: 14px; display: block;">${item.nome}</strong>
                    <span style="font-size: 12px; color: #777; display: block; margin-top: 2px;">${item.detalhe}</span>
                    <button type="button" onclick="removeFromCart(${item.id})" style="background: none; border: none; color: #b54b4b; font-size: 11px; text-decoration: underline; cursor: pointer; margin-top: 6px; padding: 0;">Remover</button>
                </div>
                <span style="font-weight: 600; font-size: 14px; white-space: nowrap;">R$ ${item.preco.toFixed(2).replace('.', ',')}</span>
            </div>
        `;
    });

    subtotalEl.innerText = 'R$ ' + subtotal.toFixed(2).replace('.', ',');
}

// ==========================================
// INICIALIZAÇÃO AUTOMÁTICA
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    renderCartUI();
    renderVitrineDestaques();
    atualizarHeaderUsuario();
    const searchInput = document.getElementById('global-search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => renderSearchResults(e.target.value));
    }
});

// ==========================================
// 6. CONTROLE DE ACESSO (SUPABASE AUTH) & PEDIDOS
// ==========================================
function getSupabaseClientSeguro() {
    return window.supabaseClient || window._supabase || window.sb || null;
}

function getUsuarioLogado() {
    try {
        const raw = localStorage.getItem('acsaUsuarioLogado');
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (parsed && (parsed.email || parsed.id || parsed.nome)) return parsed;
        return null;
    } catch (_) {
        return null;
    }
}

async function sincronizarSessaoSupabase() {
    const client = getSupabaseClientSeguro();
    if (!client || !client.auth) return getUsuarioLogado();

    try {
        const { data: { session } } = await client.auth.getSession();
        if (!session || !session.user) {
            return getUsuarioLogado();
        }

        const supaUser = session.user;
        let perfilUsuario = 'cliente';
        let nomeUsuario =
            supaUser.user_metadata?.full_name ||
            supaUser.user_metadata?.name ||
            (supaUser.email ? supaUser.email.split('@')[0] : 'Cliente');

        const { data: perfilRow } = await client
            .from('perfis')
            .select('nome, perfil')
            .eq('id', supaUser.id)
            .maybeSingle();

        if (perfilRow) {
            if (perfilRow.nome) nomeUsuario = perfilRow.nome;
            if (perfilRow.perfil) perfilUsuario = perfilRow.perfil;
        }

        const userObj = {
            id: supaUser.id,
            nome: nomeUsuario,
            email: supaUser.email || '',
            perfil: perfilUsuario
        };

        localStorage.setItem('acsaUsuarioLogado', JSON.stringify(userObj));
        return userObj;
    } catch (err) {
        console.warn('Erro ao sincronizar sessão do Supabase:', err);
        return getUsuarioLogado();
    }
}

async function obterUsuarioAtualSeguro() {
    const localUser = getUsuarioLogado();
    if (localUser) return localUser;

    const synced = await sincronizarSessaoSupabase();
    if (synced) return synced;

    const client = getSupabaseClientSeguro();
    if (client && client.auth && typeof client.auth.getUser === 'function') {
        try {
            const { data } = await client.auth.getUser();
            const supaUser = data && data.user ? data.user : null;
            if (supaUser) {
                const userObj = {
                    id: supaUser.id,
                    nome:
                        supaUser.user_metadata?.full_name ||
                        supaUser.user_metadata?.name ||
                        (supaUser.email ? supaUser.email.split('@')[0] : 'Cliente'),
                    email: supaUser.email || '',
                    perfil: 'cliente'
                };
                localStorage.setItem('acsaUsuarioLogado', JSON.stringify(userObj));
                return userObj;
            }
        } catch (err) {
            console.warn('Falha ao obter usuário autenticado no Supabase:', err);
        }
    }
    return null;
}

function cadastrarNovoCliente(nome, email, senha, perfil = "cliente") {
    const novo = { nome, email: email.trim(), perfil };
    localStorage.setItem('acsaUsuarioLogado', JSON.stringify(novo));
    return novo;
}

async function sairDaConta() {
    const client = getSupabaseClientSeguro();
    if (client && client.auth) {
        try {
            await client.auth.signOut();
        } catch (err) {
            console.warn('Erro ao encerrar sessão no Supabase:', err);
        }
    }
    localStorage.removeItem('acsaUsuarioLogado');
    window.location.href = 'login.html';
}

function cadastrarUsuarioEquipe(dadosVendedor) {
    const contasSalvas = JSON.parse(localStorage.getItem('acsaContasExtras')) || [];
    if (contasSalvas.some(u => u.email.toLowerCase() === dadosVendedor.email.toLowerCase().trim())) {
        return { erro: "Este e-mail já está cadastrado no sistema." };
    }

    const novo = {
        nome: dadosVendedor.nome.trim(),
        cpf: dadosVendedor.cpf.trim(),
        email: dadosVendedor.email.toLowerCase().trim(),
        comissao: parseFloat(dadosVendedor.comissao) || 0,
        perfil: "vendedor"
    };

    contasSalvas.push(novo);
    localStorage.setItem('acsaContasExtras', JSON.stringify(contasSalvas));
    return novo;
}

function getEquipeCadastrada() {
    const contasSalvas = JSON.parse(localStorage.getItem('acsaContasExtras')) || [];
    return contasSalvas.filter(u => u.perfil === 'vendedor');
}

function removerMembroEquipe(email) {
    let contasSalvas = JSON.parse(localStorage.getItem('acsaContasExtras')) || [];
    contasSalvas = contasSalvas.filter(u => u.email.toLowerCase() !== email.toLowerCase());
    localStorage.setItem('acsaContasExtras', JSON.stringify(contasSalvas));
}

function getPedidosRegistrados() {
    return JSON.parse(localStorage.getItem('acsaPedidos')) || [];
}

function salvarPedidoSistema(pedido) {
    const pedidos = getPedidosRegistrados();
    pedidos.unshift(pedido);
    localStorage.setItem('acsaPedidos', JSON.stringify(pedidos));
}

function darBaixaEstoque(produtoId, quantidadeBaixar) {
    if (!produtoId) return;
    const catalogo = getCatalogo();
    const index = catalogo.findIndex(p => p.id === produtoId);
    if (index === -1) return;

    const estoqueAtual = Number(catalogo[index].estoque ?? 0);
    catalogo[index].estoque = Math.max(0, estoqueAtual - Number(quantidadeBaixar || 1));
    saveCatalogo(catalogo);
}

function atualizarEstoqueManual(produtoId, novoSaldo) {
    const catalogo = getCatalogo();
    const index = catalogo.findIndex(p => p.id === produtoId);
    if (index === -1) return;

    catalogo[index].estoque = Math.max(0, parseInt(novoSaldo) || 0);
    saveCatalogo(catalogo);
}

async function atualizarHeaderUsuario() {
    const user = await sincronizarSessaoSupabase();
    const loginLinks = document.querySelectorAll('a[href="login.html"]');

    loginLinks.forEach(link => {
        if (user) {
            const primeiroNome = (user.nome || 'Cliente').split(' ')[0];
            link.innerText = `Olá, ${primeiroNome}`;
            if (user.perfil === 'admin') {
                link.href = 'admin.html';
            } else if (user.perfil === 'vendedor') {
                link.href = 'vendedor.html';
            } else {
                link.href = 'minha-conta.html';
            }
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const client = getSupabaseClientSeguro();
    if (client && client.auth && typeof client.auth.onAuthStateChange === 'function') {
        client.auth.onAuthStateChange(async (event) => {
            if (event === 'SIGNED_OUT') {
                localStorage.removeItem('acsaUsuarioLogado');
            } else {
                await atualizarHeaderUsuario();
                if (document.getElementById('favorites-page-root')) {
                    renderFavoritesPage();
                }
            }
        });
    }
});

// ==========================================
// 7. COTAÇÃO MULTI-TRANSPORTADORAS (ORIGEM: 24455-340)
// ==========================================
const CEP_ORIGEM_ACSA = "24455340";

async function cotarFreteMultiTransportadoras(cepDestino, listaItens, subtotalValor = 0) {
    const cepLimpo = (cepDestino || '').replace(/\D/g, '');
    if (cepLimpo.length !== 8) {
        throw new Error('Digite um CEP válido com 8 números.');
    }

    try {
        const resposta = await fetch('/api/frete', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ cepDestino: cepLimpo, produtos: listaItens, subtotal: subtotalValor })
        });

        if (resposta.ok) {
            const data = await resposta.json();
            if (data.opcoes && data.opcoes.length > 0) {
                return data.opcoes;
            }
        }
    } catch (e) {
        // Segue para simulação local
    }

    const prefixo = parseInt(cepLimpo.substring(0, 2), 10);
    let fatorDistancia = 1.0;
    let prazoBase = 3;

    if (prefixo >= 20 && prefixo <= 28) {
        fatorDistancia = 0.85;
        prazoBase = 2;
    } else if (prefixo >= 1 && prefixo <= 39) {
        fatorDistancia = 1.15;
        prazoBase = 4;
    } else if (prefixo >= 80 && prefixo <= 99) {
        fatorDistancia = 1.45;
        prazoBase = 6;
    } else if (prefixo >= 70 && prefixo <= 79) {
        fatorDistancia = 1.55;
        prazoBase = 7;
    } else {
        fatorDistancia = 1.95;
        prazoBase = 9;
    }

    const totalPecas = listaItens.reduce((acc, i) => acc + (Number(i.quantidade) || 1), 0);
    const adicionalPeso = Math.max(0, totalPecas - 1) * 4.50;
    const freteGratisAtivo = subtotalValor >= 299;

    return [
        {
            id: 'jadlog-package',
            transportadora: 'Jadlog',
            servico: '.Package',
            preco: freteGratisAtivo ? 0 : Number(((21.90 * fatorDistancia) + adicionalPeso).toFixed(2)),
            prazoDias: prazoBase + 1
        },
        {
            id: 'correios-pac',
            transportadora: 'Correios',
            servico: 'PAC',
            preco: freteGratisAtivo ? 0 : Number(((24.50 * fatorDistancia) + adicionalPeso).toFixed(2)),
            prazoDias: prazoBase + 2
        },
        {
            id: 'jet-standard',
            transportadora: 'JeT Express',
            servico: 'Standard',
            preco: Number(((26.80 * fatorDistancia) + adicionalPeso).toFixed(2)),
            prazoDias: prazoBase
        },
        {
            id: 'correios-sedex',
            transportadora: 'Correios',
            servico: 'SEDEX',
            preco: Number(((38.90 * fatorDistancia) + adicionalPeso * 1.4).toFixed(2)),
            prazoDias: Math.max(1, prazoBase - 1)
        }
    ];
}

// ==========================================
// 8. CARROSSEL ROTATIVO MULTI-ABA + BANNERS EDITÁVEIS (SUPABASE + LOCAL)
// ==========================================
const HERO_BANNERS_STORAGE_KEY = 'acsaHeroBannersPorAba';

const HERO_BANNERS_PADRAO = {
    inicio: [
        {
            img: 'img/banner-loja-1.jpg',
            alt: 'Showroom Acsa Design',
            tag: 'NOVAS COLEÇÕES 2027',
            titulo: 'Design atemporal para cada detalhe do seu lar.',
            descricao: 'Projetos, papéis de parede vinílicos, painéis ripados em WPC e revestimentos exclusivos com envio para todo o Brasil.',
            btnPrimarioTexto: 'Explorar Catálogo',
            btnPrimarioLink: 'home.html',
            btnSecundarioTexto: 'Conhecer Showroom',
            btnSecundarioLink: 'marca.html'
        },
        {
            img: 'img/banner-loja-2.jpg',
            alt: 'Coleções Acsa Home e Acsa Baby',
            tag: 'HOME & BABY CONCEPT',
            titulo: 'Dois universos criados para acolher e transformar.',
            descricao: 'Do acabamento sofisticado da linha Acsa Home à suavidade lavável e atóxica da linha infantil Acsa Baby.',
            btnPrimarioTexto: 'Linha Acsa Home',
            btnPrimarioLink: 'home.html',
            btnSecundarioTexto: 'Linha Acsa Baby',
            btnSecundarioLink: 'baby.html'
        },
        {
            img: 'img/banner-loja-3.jpg',
            alt: 'Ambientes Planejados e Revestimentos Acsa Design',
            tag: '5% OFF NO PIX • FRETE GRÁTIS ACIMA DE R$ 299',
            titulo: 'Ambientes corporativos e residenciais sem obra.',
            descricao: 'Painéis ripados, cortinas, persianas e papéis de parede de alto relevo com cálculo exato por parede.',
            btnPrimarioTexto: 'Ver Ofertas e Ripados',
            btnPrimarioLink: 'home.html',
            btnSecundarioTexto: 'Área do Arquiteto (10% OFF)',
            btnSecundarioLink: 'marca.html#programa-parceiros'
        }
    ],
    home: [
        {
            img: 'img/banner-loja-1.jpg',
            alt: 'Linha Acsa Home',
            tag: 'ACSA HOME',
            titulo: 'Sofisticação e resistência para salas e fachadas.',
            descricao: 'Papéis de parede vinílicos, pisos autocolantes, painéis ripados WPC e jardins artificiais.',
            btnPrimarioTexto: 'Ver Catálogo Home',
            btnPrimarioLink: '#catalogo',
            btnSecundarioTexto: 'Falar no WhatsApp',
            btnSecundarioLink: 'https://wa.me/5521976846510'
        }
    ],
    baby: [
        {
            img: 'img/banner-loja-2.jpg',
            alt: 'Linha Acsa Baby',
            tag: 'ACSA BABY',
            titulo: 'Aconchego, segurança e estética para o quarto infantil.',
            descricao: 'Revestimentos laváveis, atóxicos e composições suaves para acompanhar cada fase.',
            btnPrimarioTexto: 'Ver Catálogo Baby',
            btnPrimarioLink: '#catalogo',
            btnSecundarioTexto: 'Minhas Listas',
            btnSecundarioLink: 'favoritos.html'
        }
    ],
    marca: [
        {
            img: 'img/banner-loja-3.jpg',
            alt: 'A Marca Acsa Design',
            tag: 'SHOWROOM & PARCERIAS',
            titulo: 'Curadoria técnica e atendimento consultivo em Niterói.',
            descricao: 'Conheça nossa história, equipe especializada e programa para arquitetos e designers.',
            btnPrimarioTexto: 'Explorar Produtos',
            btnPrimarioLink: 'home.html',
            btnSecundarioTexto: 'Voltar ao Início',
            btnSecundarioLink: 'index.html'
        }
    ]
};

let slideAtualIndex = 0;
let intervaloCarrossel = null;

function escaparHTML(texto) {
    return String(texto || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function getHeroBannersLocal() {
    try {
        const raw = localStorage.getItem(HERO_BANNERS_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : null;
        if (!parsed || typeof parsed !== 'object') return HERO_BANNERS_PADRAO;
        return {
            inicio: Array.isArray(parsed.inicio) && parsed.inicio.length ? parsed.inicio : HERO_BANNERS_PADRAO.inicio,
            home: Array.isArray(parsed.home) && parsed.home.length ? parsed.home : HERO_BANNERS_PADRAO.home,
            baby: Array.isArray(parsed.baby) && parsed.baby.length ? parsed.baby : HERO_BANNERS_PADRAO.baby,
            marca: Array.isArray(parsed.marca) && parsed.marca.length ? parsed.marca : HERO_BANNERS_PADRAO.marca
        };
    } catch (_) {
        return HERO_BANNERS_PADRAO;
    }
}

function detectarAbaHeroAtual() {
    const carousel = document.getElementById('hero-carousel');
    if (carousel && carousel.dataset.heroPage) {
        return carousel.dataset.heroPage.toLowerCase();
    }
    const path = window.location.pathname.toLowerCase();
    if (path.includes('home.html')) return 'home';
    if (path.includes('baby.html')) return 'baby';
    if (path.includes('marca.html')) return 'marca';
    return 'inicio';
}

function renderHeroBannersAba(aba, slides) {
    const track = document.getElementById('hero-slides-track');
    const dots = document.getElementById('carousel-dots');
    if (!track || !Array.isArray(slides) || slides.length === 0) return;

    track.innerHTML = slides.map((s, idx) => {
        const headingTag = idx === 0 ? 'h1' : 'h2';
        const btnPrim = (s.btnPrimarioTexto && s.btnPrimarioLink)
            ? `<a href="${escaparHTML(s.btnPrimarioLink)}" class="btn-primary">${escaparHTML(s.btnPrimarioTexto)}</a>`
            : '';
        const btnSec = (s.btnSecundarioTexto && s.btnSecundarioLink)
            ? `<a href="${escaparHTML(s.btnSecundarioLink)}" class="hero-btn-light">${escaparHTML(s.btnSecundarioTexto)}</a>`
            : '';
        const temTexto = s.tag || s.titulo || s.descricao || btnPrim || btnSec;

        return `
            <div class="hero-slide">
                <img src="${escaparHTML(s.img)}" alt="${escaparHTML(s.alt || `Banner ${aba} ${idx + 1}`)}">
                ${temTexto ? `
                    <div class="container">
                        <div class="hero-slide-content">
                            ${s.tag ? `<span class="hero-slide-tag">${escaparHTML(s.tag)}</span>` : ''}
                            ${s.titulo ? `<${headingTag}>${escaparHTML(s.titulo)}</${headingTag}>` : ''}
                            ${s.descricao ? `<p>${escaparHTML(s.descricao)}</p>` : ''}
                            <div class="hero-slide-actions">${btnPrim}${btnSec}</div>
                        </div>
                    </div>
                ` : ''}
            </div>
        `;
    }).join('');

    if (dots) {
        dots.innerHTML = slides.map((_, idx) => `
            <button type="button" class="carousel-dot ${idx === 0 ? 'active' : ''}" onclick="irParaSlide(${idx})" aria-label="Slide ${idx + 1}"></button>
        `).join('');
    }

    slideAtualIndex = 0;
    atualizarPosicaoCarrossel();
}

async function carregarHeroBannersDoBanco() {
    const aba = detectarAbaHeroAtual();
    const mapaLocal = getHeroBannersLocal();
    renderHeroBannersAba(aba, mapaLocal[aba] || HERO_BANNERS_PADRAO.inicio);

    const client = getSupabaseClientSeguro();
    if (!client) return mapaLocal;

    try {
        const { data, error } = await client
            .from('configuracoes_site')
            .select('valor')
            .eq('chave', 'hero_banners')
            .maybeSingle();

        if (!error && data && data.valor && typeof data.valor === 'object') {
            const mesclado = {
                inicio: Array.isArray(data.valor.inicio) && data.valor.inicio.length ? data.valor.inicio : mapaLocal.inicio,
                home: Array.isArray(data.valor.home) && data.valor.home.length ? data.valor.home : mapaLocal.home,
                baby: Array.isArray(data.valor.baby) && data.valor.baby.length ? data.valor.baby : mapaLocal.baby,
                marca: Array.isArray(data.valor.marca) && data.valor.marca.length ? data.valor.marca : mapaLocal.marca
            };
            localStorage.setItem(HERO_BANNERS_STORAGE_KEY, JSON.stringify(mesclado));
            renderHeroBannersAba(aba, mesclado[aba] || HERO_BANNERS_PADRAO.inicio);
            return mesclado;
        }
    } catch (err) {
        console.warn('Falha ao carregar banners do Supabase:', err);
    }
    return mapaLocal;
}

async function salvarHeroBannersNoBanco(mapaCompleto) {
    const normalizado = {};
    ['inicio', 'home', 'baby', 'marca'].forEach(aba => {
        const lista = Array.isArray(mapaCompleto[aba]) ? mapaCompleto[aba] : [];
        normalizado[aba] = lista
            .map((s, idx) => ({
                img: String(s.img || '').trim(),
                alt: String(s.alt || `Banner ${aba} ${idx + 1}`).trim(),
                tag: String(s.tag || '').trim(),
                titulo: String(s.titulo || '').trim(),
                descricao: String(s.descricao || '').trim(),
                btnPrimarioTexto: String(s.btnPrimarioTexto || '').trim(),
                btnPrimarioLink: String(s.btnPrimarioLink || '').trim(),
                btnSecundarioTexto: String(s.btnSecundarioTexto || '').trim(),
                btnSecundarioLink: String(s.btnSecundarioLink || '').trim()
            }))
            .filter(s => s.img.length > 0);
    });

    if (normalizado.inicio.length === 0) {
        normalizado.inicio = HERO_BANNERS_PADRAO.inicio;
    }

    localStorage.setItem(HERO_BANNERS_STORAGE_KEY, JSON.stringify(normalizado));

    const client = getSupabaseClientSeguro();
    if (!client) return { ok: true, localOnly: true };

    const { error } = await client
        .from('configuracoes_site')
        .upsert(
            { chave: 'hero_banners', valor: normalizado, atualizado_em: new Date().toISOString() },
            { onConflict: 'chave' }
        );

    if (error) throw error;
    return { ok: true, localOnly: false };
}

function atualizarPosicaoCarrossel() {
    const track = document.getElementById('hero-slides-track');
    const dots = document.querySelectorAll('#carousel-dots .carousel-dot');
    if (!track) return;

    track.style.transform = `translateX(-${slideAtualIndex * 100}%)`;
    dots.forEach((dot, idx) => dot.classList.toggle('active', idx === slideAtualIndex));
}

function mudarSlide(direcao) {
    const totalSlides = document.querySelectorAll('#hero-slides-track .hero-slide').length;
    if (totalSlides === 0) return;
    slideAtualIndex = (slideAtualIndex + direcao + totalSlides) % totalSlides;
    atualizarPosicaoCarrossel();
}

function irParaSlide(index) {
    slideAtualIndex = index;
    atualizarPosicaoCarrossel();
}

function iniciarCarrossel() {
    if (!document.getElementById('hero-slides-track')) return;
    clearInterval(intervaloCarrossel);
    intervaloCarrossel = setInterval(() => mudarSlide(1), 5000);
}

function pausarCarrossel() {
    clearInterval(intervaloCarrossel);
}

function ativarSwipeCarrossel() {
    const carousel = document.getElementById('hero-carousel');
    if (!carousel) return;

    let touchStartX = 0;
    let touchEndX = 0;

    carousel.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        pausarCarrossel();
    }, { passive: true });

    carousel.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diferenca = touchStartX - touchEndX;
        if (Math.abs(diferenca) > 45) {
            mudarSlide(diferenca > 0 ? 1 : -1);
        }
        iniciarCarrossel();
    }, { passive: true });
}

document.addEventListener('DOMContentLoaded', () => {
    carregarHeroBannersDoBanco().finally(() => {
        iniciarCarrossel();
        ativarSwipeCarrossel();
    });
});

// ==========================================
// 9. BOTÃO FLUTUANTE WHATSAPP CONSULTIVO (GLOBAL)
// ==========================================
function inicializarBotaoWhatsApp() {
    const paginaAtual = window.location.pathname.toLowerCase();
    if (paginaAtual.includes('admin.html') || paginaAtual.includes('vendedor.html')) return;
    if (document.getElementById('acsa-whatsapp-float')) return;

    const numeroWhatsApp = '5521976846510';
    let mensagem = 'Olá! Vim pelo site da Acsa Design e gostaria de tirar uma dúvida sobre revestimentos e medidas.';

    if (paginaAtual.includes('detalhe-produto.html')) {
        const prod = JSON.parse(localStorage.getItem('produtoSelecionado') || 'null');
        if (prod && prod.nome) {
            mensagem = `Olá! Estou vendo o produto "${prod.nome}" no site da Acsa Design e gostaria de ajuda com medidas/orçamento.`;
        }
    }

    const link = document.createElement('a');
    link.id = 'acsa-whatsapp-float';
    link.className = 'whatsapp-float-btn';
    link.href = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', 'Falar no WhatsApp com a Acsa Design');

    link.innerHTML = `
        <svg class="whatsapp-float-icon" viewBox="0 0 32 32" aria-hidden="true">
            <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.458 1.71 6.398L3.09 29.04l6.814-1.788A12.74 12.74 0 0 0 16.004 28.8c7.06 0 12.8-5.74 12.8-12.8s-5.74-12.8-12.8-12.8zm0 23.434a10.6 10.6 0 0 1-5.406-1.48l-.388-.23-4.044 1.06 1.08-3.942-.252-.404a10.58 10.58 0 0 1-1.624-5.638c0-5.864 4.772-10.634 10.634-10.634 2.84 0 5.51 1.106 7.518 3.116a10.56 10.56 0 0 1 3.116 7.518c0 5.864-4.77 10.634-10.634 10.634zm5.834-7.966c-.32-.16-1.892-.934-2.186-1.04-.292-.106-.506-.16-.72.16-.214.32-.826 1.04-1.012 1.254-.186.214-.374.24-.694.08-.32-.16-1.35-.498-2.572-1.588-.95-.848-1.592-1.894-1.778-2.214-.186-.32-.02-.494.14-.654.144-.144.32-.374.48-.56.16-.186.214-.32.32-.534.106-.214.054-.4-.026-.56-.08-.16-.72-1.734-.986-2.374-.26-.624-.524-.54-.72-.55l-.614-.01c-.214 0-.56.08-.854.4-.294.32-1.12 1.094-1.12 2.668s1.146 3.094 1.306 3.308c.16.214 2.256 3.444 5.466 4.83.764.33 1.36.526 1.824.674.766.244 1.464.21 2.016.128.614-.092 1.892-.774 2.158-1.52.266-.746.266-1.386.186-1.52-.08-.134-.294-.214-.614-.374z"/>
        </svg>
        <span class="whatsapp-float-text">Consultoria WhatsApp</span>
    `;

    document.body.appendChild(link);
}

document.addEventListener('DOMContentLoaded', inicializarBotaoWhatsApp);

// ==========================================
// 10. MENU MOBILE AUTOMÁTICO (TODAS AS PÁGINAS)
// ==========================================
function inicializarMenuMobile() {
    const header = document.querySelector('.header');
    const headerContent = document.querySelector('.header-content');
    const navLinks = headerContent ? headerContent.querySelector('.nav-links') : null;
    if (!header || !headerContent || !navLinks) return;
    if (document.getElementById('acsa-mobile-menu-btn')) return;

    let backdrop = document.getElementById('acsa-mobile-nav-backdrop');
    if (!backdrop) {
        backdrop = document.createElement('div');
        backdrop.id = 'acsa-mobile-nav-backdrop';
        backdrop.className = 'mobile-nav-backdrop';
        document.body.appendChild(backdrop);
    }

    const btn = document.createElement('button');
    btn.id = 'acsa-mobile-menu-btn';
    btn.type = 'button';
    btn.className = 'mobile-menu-btn';
    btn.setAttribute('aria-label', 'Abrir menu de navegação');
    btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '&#9776;';

    const posicionarMenu = () => {
        const rect = header.getBoundingClientRect();
        const topPx = Math.max(64, Math.round(rect.bottom + 6));
        document.documentElement.style.setProperty('--header-mobile-top', `${topPx}px`);
    };

    const fecharMenu = () => {
        navLinks.classList.remove('mobile-open');
        backdrop.classList.remove('open');
        btn.innerHTML = '&#9776;';
        btn.setAttribute('aria-expanded', 'false');
    };

    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        posicionarMenu();
        const aberto = navLinks.classList.toggle('mobile-open');
        backdrop.classList.toggle('open', aberto);
        btn.innerHTML = aberto ? '&times;' : '&#9776;';
        btn.setAttribute('aria-expanded', String(aberto));
    });

    backdrop.addEventListener('click', fecharMenu);

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', fecharMenu);
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 900) fecharMenu();
        else if (navLinks.classList.contains('mobile-open')) posicionarMenu();
    });

    headerContent.insertBefore(btn, navLinks);
}

document.addEventListener('DOMContentLoaded', inicializarMenuMobile);

// ==========================================
// 11. CALCULADORA DE MÃO DE OBRA (EXCLUSIVA ADM & VENDEDOR)
// ==========================================
const TABELA_MAO_DE_OBRA_PADRAO = {
    papel_parede: { nome: 'Instalação de Papel de Parede', unidade: 'm²', valorUnit: 45.00, minimo: 180.00 },
    piso_vinilico: { nome: 'Instalação de Piso Vinílico', unidade: 'm²', valorUnit: 55.00, minimo: 250.00 },
    jardim_artificial: { nome: 'Instalação de Jardim Artificial (Placas)', unidade: 'm²', valorUnit: 65.00, minimo: 200.00 },
    painel_ripado: { nome: 'Instalação de Painel Ripado WPC', unidade: 'm²', valorUnit: 75.00, minimo: 220.00 },
    boiserie: { nome: 'Instalação de Moldura / Boiserie', unidade: 'm linear', valorUnit: 25.00, minimo: 150.00 }
};

function getTabelaMaoDeObra() {
    const salva = JSON.parse(localStorage.getItem('acsaTabelaMaoDeObra'));
    return salva ? { ...TABELA_MAO_DE_OBRA_PADRAO, ...salva } : TABELA_MAO_DE_OBRA_PADRAO;
}

function inicializarCalculadoraMaoDeObra() {
    const user = typeof getUsuarioLogado === 'function' ? getUsuarioLogado() : null;
    if (!user || (user.perfil !== 'admin' && user.perfil !== 'vendedor')) return;
    if (document.getElementById('acsa-calc-mo-btn')) return;

    const btn = document.createElement('button');
    btn.id = 'acsa-calc-mo-btn';
    btn.type = 'button';
    btn.innerHTML = '&#9874; Calculadora Mão de Obra';
    btn.style.cssText = `
        position: fixed; bottom: 22px; left: 22px; z-index: 995;
        background: #1a1816; color: #E6C068; border: 1px solid #E6C068;
        padding: 11px 18px; border-radius: 50px; font-family: inherit;
        font-size: 12px; font-weight: 600; letter-spacing: 0.5px;
        cursor: pointer; box-shadow: 0 8px 24px rgba(0,0,0,0.25);
    `;
    btn.onclick = abrirModalMaoDeObra;
    document.body.appendChild(btn);

    const modal = document.createElement('div');
    modal.id = 'acsa-modal-mao-obra';
    modal.style.cssText = `
        position: fixed; inset: 0; background: rgba(18,16,14,0.6);
        z-index: 1200; display: none; align-items: center; justify-content: center; padding: 16px;
    `;

    const isAdminUser = user.perfil === 'admin';

    modal.innerHTML = `
        <div style="background: #FFFFFF; border: 1px solid #CFCFCF; max-width: 520px; width: 100%; padding: 28px; position: relative; max-height: 92vh; overflow-y: auto;">
            <button type="button" onclick="fecharModalMaoDeObra()" style="position: absolute; top: 12px; right: 16px; background: none; border: none; font-size: 26px; cursor: pointer; color: #777;">&times;</button>
            <span class="subtitle">USO INTERNO • EQUIPE ACSA DESIGN</span>
            <h2 style="font-size: 24px; margin-bottom: 6px;">Calculadora de Mão de Obra</h2>
            <p style="font-size: 12px; color: #777; margin-bottom: 18px;">Simule o valor exato de instalação por metragem para passar ao cliente.</p>

            <div class="form-group" style="margin-bottom: 12px;">
                <label>Tipo de Serviço *</label>
                <select id="mo-servico-select" onchange="atualizarCamposMaoDeObra()" style="padding: 11px; border: 1px solid #CFCFCF; font-family: inherit; font-size: 13px; background: #FFF;">
                    <option value="papel_parede">Instalação de Papel de Parede (por m²)</option>
                    <option value="piso_vinilico">Instalação de Piso Vinílico (por m²)</option>
                    <option value="jardim_artificial">Instalação de Jardim Artificial / Placas (por m²)</option>
                    <option value="painel_ripado">Instalação de Painel Ripado WPC (por m²)</option>
                    <option value="boiserie">Instalação de Moldura / Boiserie (metro linear)</option>
                </select>
            </div>

            <div id="mo-medidas-area" class="form-row-2" style="margin-bottom: 12px;">
                <div class="form-group">
                    <label>Largura (m)</label>
                    <input type="number" id="mo-largura" value="3.00" min="0.1" step="0.1" oninput="calcularMaoDeObraInterna()">
                </div>
                <div class="form-group">
                    <label>Altura / Comprimento (m)</label>
                    <input type="number" id="mo-altura" value="4.00" min="0.1" step="0.1" oninput="calcularMaoDeObraInterna()">
                </div>
            </div>

            <div id="mo-medida-linear-box" class="form-group" style="display: none; margin-bottom: 12px;">
                <label>Metragem Linear Total (m)</label>
                <input type="number" id="mo-linear" value="10.00" min="0.5" step="0.5" oninput="calcularMaoDeObraInterna()">
            </div>

            <div class="form-row-2" style="margin-bottom: 16px;">
                <div class="form-group">
                    <label>Valor Base / m² ou m (R$)</label>
                    <input type="number" id="mo-valor-unit" step="0.50" ${isAdminUser ? '' : 'readonly'} oninput="calcularMaoDeObraInterna()" style="${isAdminUser ? '' : 'background: #F4F4F4;'}">
                </div>
                <div class="form-group">
                    <label>Taxa Mínima de Visita (R$)</label>
                    <input type="number" id="mo-valor-minimo" step="1.00" ${isAdminUser ? '' : 'readonly'} oninput="calcularMaoDeObraInterna()" style="${isAdminUser ? '' : 'background: #F4F4F4;'}">
                </div>
            </div>

            <div style="margin-bottom: 16px;">
                <label style="display: flex; align-items: center; gap: 8px; font-size: 12px; cursor: pointer;">
                    <input type="checkbox" id="mo-adicional-altura" onchange="calcularMaoDeObraInterna()">
                    Pé-direito duplo / andaime (+20% de complexidade)
                </label>
            </div>

            <div id="mo-resultado-box" style="background: #F9F9F9; border: 1px solid #E6C068; padding: 18px; margin-bottom: 16px;"></div>

            <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                <button type="button" class="btn-primary" style="flex: 1; border: none; cursor: pointer; padding: 12px;" onclick="copiarOrcamentoMaoDeObra()">Copiar Resumo p/ WhatsApp</button>
                ${isAdminUser ? `<button type="button" class="btn-outline" style="padding: 12px 14px; font-size: 11px;" onclick="salvarTabelaMaoDeObraADM()">Salvar Tabela Base</button>` : ''}
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    atualizarCamposMaoDeObra();
}

function abrirModalMaoDeObra() {
    const modal = document.getElementById('acsa-modal-mao-obra');
    if (modal) {
        modal.style.display = 'flex';
        atualizarCamposMaoDeObra();
    }
}

function fecharModalMaoDeObra() {
    const modal = document.getElementById('acsa-modal-mao-obra');
    if (modal) modal.style.display = 'none';
}

function atualizarCamposMaoDeObra() {
    const tipo = document.getElementById('mo-servico-select').value;
    const tabela = getTabelaMaoDeObra();
    const item = tabela[tipo];

    document.getElementById('mo-medidas-area').style.display = (tipo === 'boiserie') ? 'none' : 'grid';
    document.getElementById('mo-medida-linear-box').style.display = (tipo === 'boiserie') ? 'block' : 'none';

    document.getElementById('mo-valor-unit').value = item.valorUnit.toFixed(2);
    document.getElementById('mo-valor-minimo').value = item.minimo.toFixed(2);
    calcularMaoDeObraInterna();
}

function calcularMaoDeObraInterna() {
    const tipo = document.getElementById('mo-servico-select').value;
    const tabela = getTabelaMaoDeObra();
    const item = tabela[tipo];

    let metragem = 0;
    if (tipo === 'boiserie') {
        metragem = Math.max(0.1, parseFloat(document.getElementById('mo-linear').value) || 0);
    } else {
        const l = Math.max(0.1, parseFloat(document.getElementById('mo-largura').value) || 0);
        const a = Math.max(0.1, parseFloat(document.getElementById('mo-altura').value) || 0);
        metragem = l * a;
    }

    const valorUnit = parseFloat(document.getElementById('mo-valor-unit').value) || 0;
    const valorMinimo = parseFloat(document.getElementById('mo-valor-minimo').value) || 0;
    const extraAltura = document.getElementById('mo-adicional-altura').checked ? 1.20 : 1.00;

    const bruto = metragem * valorUnit * extraAltura;
    const finalCobrar = Math.max(valorMinimo, bruto);
    const aplicouMinimo = bruto < valorMinimo;

    const box = document.getElementById('mo-resultado-box');
    box.dataset.resumoCopiar = `*Orçamento Mão de Obra — Acsa Design*\nServiço: ${item.nome}\nÁrea/Medida: ${metragem.toFixed(2).replace('.', ',')} ${item.unidade}\nValor da Instalação: *R$ ${finalCobrar.toFixed(2).replace('.', ',')}*`;

    box.innerHTML = `
        <div style="display: flex; justify-content: space-between; font-size: 13px; margin-bottom: 6px;">
            <span>Área / Medida Total:</span>
            <strong>${metragem.toFixed(2).replace('.', ',')} ${item.unidade}</strong>
        </div>
        <div style="display: flex; justify-content: space-between; font-size: 13px; margin-bottom: 8px;">
            <span>Cálculo por metragem:</span>
            <span>R$ ${bruto.toFixed(2).replace('.', ',')} ${aplicouMinimo ? '(ajustado p/ taxa mínima)' : ''}</span>
        </div>
        <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 10px; border-top: 1px dashed #CFCFCF;">
            <strong style="font-size: 14px;">Valor a Cobrar do Cliente:</strong>
            <strong style="font-size: 22px; color: #1a1816;">R$ ${finalCobrar.toFixed(2).replace('.', ',')}</strong>
        </div>
    `;
}

function copiarOrcamentoMaoDeObra() {
    const texto = document.getElementById('mo-resultado-box')?.dataset?.resumoCopiar || '';
    navigator.clipboard.writeText(texto).then(() => {
        alert('Orçamento de mão de obra copiado! Cole direto no WhatsApp do cliente.');
    });
}

function salvarTabelaMaoDeObraADM() {
    const tipo = document.getElementById('mo-servico-select').value;
    const tabela = getTabelaMaoDeObra();
    tabela[tipo].valorUnit = parseFloat(document.getElementById('mo-valor-unit').value) || tabela[tipo].valorUnit;
    tabela[tipo].minimo = parseFloat(document.getElementById('mo-valor-minimo').value) || tabela[tipo].minimo;
    localStorage.setItem('acsaTabelaMaoDeObra', JSON.stringify(tabela));
    alert('Valores base atualizados para toda a equipe!');
}

document.addEventListener('DOMContentLoaded', inicializarCalculadoraMaoDeObra);

// ==========================================
// 12. OFERTAS RELÂMPAGO COM CRONÔMETRO & ROTAÇÃO REAL
// ==========================================
const CICLO_OFERTA_MS = 8 * 60 * 60 * 1000;
let indiceLoteFlashAtual = -1;

function renderOfertasRelampagoLote(indiceCiclo) {
    const grid = document.getElementById('flash-deals-grid');
    if (!grid) return;

    const catalogo = getCatalogo().filter(p => (p.imagemPrincipal || (p.imagens && p.imagens[0])));
    if (catalogo.length === 0) return;

    const tamanhoLote = 4;
    const totalLotes = Math.max(1, Math.ceil(catalogo.length / tamanhoLote));
    const loteIndex = indiceCiclo % totalLotes;

    const selecionados = [];
    for (let i = 0; i < Math.min(tamanhoLote, catalogo.length); i++) {
        const pos = (loteIndex * tamanhoLote + i) % catalogo.length;
        selecionados.push(catalogo[pos]);
    }

    const descontosCiclo = [15, 20, 18, 25];

    grid.innerHTML = selecionados.map((p, idx) => {
        const percOff = descontosCiclo[idx % descontosCiclo.length];
        const precoBase = Number(p.preco);
        const precoPromo = Number((precoBase * (1 - percOff / 100)).toFixed(2));
        const imgUrl = p.imagemPrincipal || p.imagens[0];
        const favoritado = isProductFavorited(p.id);

        return `
            <article class="flash-card" data-id="${p.id}">
                <div class="flash-card-img" onclick="abrirProdutoPorId('${p.id}')">
                    <button type="button" class="fav-card-btn ${favoritado ? 'active' : ''}" data-fav-id="${p.id}" onclick="toggleFavorite(event, '${p.id}')" title="Salvar nos Favoritos">
                        ${HEART_SVG}
                    </button>
                    <img src="${imgUrl}" alt="${p.nome}">
                </div>
                <div class="flash-tag-bar">
                    <span>OFERTA</span>
                    <span>-${percOff}%</span>
                </div>
                <div class="flash-card-body">
                    <h3>${p.nome}</h3>
                    <span class="flash-old-price">R$ ${precoBase.toFixed(2).replace('.', ',')}</span>
                    <span class="flash-new-price">R$ ${precoPromo.toFixed(2).replace('.', ',')}</span>
                    <button type="button" class="flash-buy-btn" onclick="addItemToGlobalCart('${p.nome.replace(/'/g, "\\'")} (Oferta Relâmpago -${percOff}%)', '1 un. promocional', ${precoPromo})">
                        Adicionar à Sacola
                    </button>
                </div>
            </article>
        `;
    }).join('');
}

function iniciarCronometroOfertasRelampago() {
    const hEl = document.getElementById('flash-hours');
    const mEl = document.getElementById('flash-minutes');
    const sEl = document.getElementById('flash-seconds');
    if (!hEl || !mEl || !sEl) return;

    function atualizarRelogio() {
        const agora = Date.now();
        const indiceCiclo = Math.floor(agora / CICLO_OFERTA_MS);
        const restanteMs = CICLO_OFERTA_MS - (agora % CICLO_OFERTA_MS);

        if (indiceCiclo !== indiceLoteFlashAtual) {
            indiceLoteFlashAtual = indiceCiclo;
            renderOfertasRelampagoLote(indiceCiclo);
        }

        const totalSegundos = Math.floor(restanteMs / 1000);
        const horas = Math.floor(totalSegundos / 3600);
        const minutos = Math.floor((totalSegundos % 3600) / 60);
        const segundos = totalSegundos % 60;

        hEl.innerText = String(horas).padStart(2, '0');
        mEl.innerText = String(minutos).padStart(2, '0');
        sEl.innerText = String(segundos).padStart(2, '0');
    }

    atualizarRelogio();
    setInterval(atualizarRelogio, 1000);
}

document.addEventListener('DOMContentLoaded', iniciarCronometroOfertasRelampago);

// ==========================================
// 13. SISTEMA DE FAVORITOS & MINHAS LISTAS (COM LOGIN)
// ==========================================
function getFavoritesStorageKey(user) {
    if (!user) return null;
    return 'acsa_favorites_' + (user.email || user.id || user.nome || 'cliente');
}

function getUserFavoritesData(userOverride = null) {
    const user = userOverride || getUsuarioLogado();
    if (!user) return { activeList: 'Meus Favoritos', lists: { 'Meus Favoritos': [] } };
    const key = getFavoritesStorageKey(user);
    const saved = JSON.parse(localStorage.getItem(key) || 'null');
    if (!saved || !saved.lists) {
        return { activeList: 'Meus Favoritos', lists: { 'Meus Favoritos': [] } };
    }
    return saved;
}

function saveUserFavoritesData(data, userOverride = null) {
    const user = userOverride || getUsuarioLogado();
    if (!user) return;
    const key = getFavoritesStorageKey(user);
    localStorage.setItem(key, JSON.stringify(data));
}

function isProductFavorited(productId) {
    const user = getUsuarioLogado();
    if (!user) return false;
    const data = getUserFavoritesData(user);
    return Object.values(data.lists).some(arr => arr.includes(String(productId)));
}

async function toggleFavorite(event, productId) {
    if (event) {
        event.preventDefault();
        event.stopPropagation();
    }

    const user = await obterUsuarioAtualSeguro();
    if (!user) {
        alert('Faça login ou cadastre-se para salvar produtos em suas Listas de Favoritos.');
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        window.location.href = 'login.html?redirect=' + encodeURIComponent(currentPage);
        return;
    }

    const idStr = String(productId);
    const data = getUserFavoritesData(user);
    const targetList = data.activeList || 'Meus Favoritos';
    if (!data.lists[targetList]) data.lists[targetList] = [];

    let removed = false;
    Object.keys(data.lists).forEach(listName => {
        const idx = data.lists[listName].indexOf(idStr);
        if (idx > -1) {
            data.lists[listName].splice(idx, 1);
            removed = true;
        }
    });

    if (!removed) {
        data.lists[targetList].push(idStr);
    }

    saveUserFavoritesData(data, user);

    document.querySelectorAll(`.fav-card-btn[data-fav-id="${idStr}"]`).forEach(btn => {
        btn.classList.toggle('active', !removed);
    });

    if (document.getElementById('favorites-page-root')) {
        renderFavoritesPage(user);
    }
}

function injectFavoriteButtonsOnCards() {
    document.querySelectorAll('.product-card, .flash-card').forEach(card => {
        const imgBox = card.querySelector('.product-img, .flash-card-img');
        if (!imgBox || imgBox.querySelector('.fav-card-btn')) return;

        let prodId = card.getAttribute('data-id') || '';
        if (!prodId) {
            const titleEl = card.querySelector('h3');
            if (titleEl) {
                const found = getCatalogo().find(p => p.nome.trim() === titleEl.textContent.trim());
                if (found) prodId = found.id;
            }
        }
        if (!prodId) return;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'fav-card-btn' + (isProductFavorited(prodId) ? ' active' : '');
        btn.setAttribute('data-fav-id', prodId);
        btn.setAttribute('title', 'Salvar nos Favoritos');
        btn.innerHTML = HEART_SVG;
        btn.addEventListener('click', (e) => toggleFavorite(e, prodId));

        imgBox.appendChild(btn);
    });
}

async function createFavoriteList(event) {
    event.preventDefault();
    const user = await obterUsuarioAtualSeguro();
    if (!user) {
        alert('Faça login ou cadastre-se para criar listas de favoritos.');
        window.location.href = 'login.html?redirect=favoritos.html';
        return;
    }

    const input = document.getElementById('new-fav-list-name');
    const name = (input.value || '').trim();
    if (!name) return;

    const data = getUserFavoritesData(user);
    if (!data.lists[name]) {
        data.lists[name] = [];
    }
    data.activeList = name;
    saveUserFavoritesData(data, user);
    input.value = '';
    renderFavoritesPage(user);
}

async function selectFavoriteList(listName) {
    const user = await obterUsuarioAtualSeguro();
    if (!user) return;

    const data = getUserFavoritesData(user);
    data.activeList = listName;
    saveUserFavoritesData(data, user);
    renderFavoritesPage(user);
}

async function renderFavoritesPage(userOverride = null) {
    const root = document.getElementById('favorites-page-root');
    if (!root) return;

    const user = userOverride || await obterUsuarioAtualSeguro();
    if (!user) {
        root.innerHTML = `
            <div class="fav-login-gate">
                <span class="subtitle">ACESSO RESTRITO A CLIENTES</span>
                <h2>Entre na sua conta para acessar suas listas</h2>
                <p>Para visualizar, criar listas personalizadas por ambiente e salvar seus produtos favoritos da ACSA DESIGN, faça login ou crie seu cadastro gratuito.</p>
                <a href="login.html?redirect=favoritos.html" class="btn-primary">Entrar ou Cadastrar-se</a>
            </div>
        `;
        return;
    }

    const data = getUserFavoritesData(user);
    const listNames = Object.keys(data.lists);
    const activeList = data.lists[data.activeList] ? data.activeList : listNames[0];
    const savedIds = data.lists[activeList] || [];

    const catalogo = getCatalogo();
    const listProducts = catalogo.filter(p => savedIds.includes(String(p.id)));

    const tabsHtml = listNames.map(name => `
        <button type="button" class="filter-btn ${name === activeList ? 'active' : ''}" onclick="selectFavoriteList('${name.replace(/'/g, "\\'")}')">
            ${name} (${data.lists[name].length})
        </button>
    `).join('');

    const cardsHtml = listProducts.length > 0
        ? `<div class="product-grid">${listProducts.map(p => criarCardProdutoHTML(p)).join('')}</div>`
        : `<div class="fav-login-gate" style="max-width: 100%;">
            <h3>Nenhum produto salvo na lista "${activeList}"</h3>
            <p>Clique no coração no canto superior direito de qualquer produto do catálogo para salvá-lo aqui.</p>
            <a href="index.html#catalogo" class="btn-primary">Explorar Catálogo</a>
           </div>`;

    root.innerHTML = `
        <div class="fav-toolbar">
            <div class="fav-lists-tabs">${tabsHtml}</div>
            <form class="fav-new-list-form" onsubmit="createFavoriteList(event)">
                <input type="text" id="new-fav-list-name" placeholder="Nova lista (ex: Quarto Bebê)" required>
                <button type="submit" class="btn-outline" style="margin-top:0;">+ Criar Lista</button>
            </form>
        </div>
        ${cardsHtml}
    `;
}

document.addEventListener('DOMContentLoaded', () => {
    injectFavoriteButtonsOnCards();
    renderFavoritesPage();

    const observer = new MutationObserver(() => {
        injectFavoriteButtonsOnCards();
    });
    observer.observe(document.body, { childList: true, subtree: true });
});

// ==========================================
// 14. PÁGINA DO CATÁLOGO COMPLETO (5 POR LINHA + TOTAL À DIREITA)
// ==========================================
let filtroPaginaCatalogoAtual = 'todos';

function redirecionarLinksCatalogo() {
    document.querySelectorAll('a[href="#catalogo"], a[href="index.html#catalogo"]').forEach(link => {
        link.setAttribute('href', 'catalogo.html');
    });
}

function filtrarPaginaCatalogo(filtro) {
    filtroPaginaCatalogoAtual = filtro || 'todos';

    document.querySelectorAll('#catalogo-filtros .filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filtro === filtroPaginaCatalogoAtual);
    });

    renderPaginaCatalogoCompleto();
}

function renderPaginaCatalogoCompleto() {
    const grid = document.getElementById('pagina-catalogo-grid');
    const totalEl = document.getElementById('catalogo-total-count');
    if (!grid) return;

    const catalogo = getCatalogo();
    const filtrados = catalogo.filter(p => {
        if (!filtroPaginaCatalogoAtual || filtroPaginaCatalogoAtual === 'todos') return true;
        return p.linha === filtroPaginaCatalogoAtual || p.categoria === filtroPaginaCatalogoAtual;
    });

    if (totalEl) {
        totalEl.innerText = `${filtrados.length} ${filtrados.length === 1 ? 'produto' : 'produtos'}`;
    }

    if (filtrados.length === 0) {
        grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #888; padding: 40px 0;">Nenhum produto encontrado neste filtro.</p>`;
        return;
    }

    grid.innerHTML = filtrados.map(p => criarCardProdutoHTML(p)).join('');
}

document.addEventListener('DOMContentLoaded', () => {
    redirecionarLinksCatalogo();
    renderPaginaCatalogoCompleto();
});

// ==========================================
// 15. VISIBILIDADE DO BOTÃO "GERAR ORÇAMENTO EM PDF"
//     (VISÍVEL APENAS PARA ADMIN E VENDEDOR)
// ==========================================
function controlarVisibilidadeBotaoOrcamentoPDF() {
    const user = typeof getUsuarioLogado === 'function' ? getUsuarioLogado() : null;
    const podeGerarPDF = Boolean(user && (user.perfil === 'admin' || user.perfil === 'vendedor'));

    document.querySelectorAll('button, a').forEach(el => {
        const texto = (el.textContent || '').toUpperCase();
        if (texto.includes('ORÇAMENTO EM PDF') || texto.includes('ORCAMENTO EM PDF')) {
            el.style.display = podeGerarPDF ? '' : 'none';
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    controlarVisibilidadeBotaoOrcamentoPDF();

    const pdfObserver = new MutationObserver(() => {
        controlarVisibilidadeBotaoOrcamentoPDF();
    });
    pdfObserver.observe(document.body, { childList: true, subtree: true });
});

/* ========================================================== */
/* 16. ALTERNADOR DE MODO ESCURO (DARK MODE)                  */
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
