export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Método não permitido' });
  }

  try {
    const {
      produtoId,
      nomeArquivo,
      mimeType,
      base64,
      sincronizarGitHub = false,
      payloadProduto = null,
      acao = 'salvar_produto' // 'upload_foto' | 'salvar_produto' | 'excluir_produto'
    } = req.body || {};

    const supabaseUrl = process.env.SUPABASE_URL;
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !serviceRoleKey) {
      return res.status(500).json({ ok: false, error: 'Variáveis SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY ausentes na Vercel.' });
    }

    const headersDb = {
      apikey: serviceRoleKey,
      Authorization: `Bearer ${serviceRoleKey}`,
      'Content-Type': 'application/json',
      Prefer: 'return=representation'
    };

    if (acao === 'excluir_produto') {
      if (!produtoId) return res.status(400).json({ ok: false, error: 'produtoId obrigatório' });
      const delRes = await fetch(`${supabaseUrl}/rest/v1/produtos?id=eq.${encodeURIComponent(produtoId)}`, {
        method: 'DELETE',
        headers: headersDb
      });
      if (!delRes.ok) {
        const errText = await delRes.text();
        throw new Error(`Supabase DELETE falhou: ${errText}`);
      }
      return res.status(200).json({ ok: true, excluido: produtoId });
    }

    let publicUrl = '';
    let caminhoRepo = '';
    let githubCommit = null;

    if (nomeArquivo && base64) {
      const cleanName = `${Date.now()}-${String(nomeArquivo).toLowerCase().replace(/[^a-z0-9._-]/g, '-').replace(/-+/g, '-')}`;
      caminhoRepo = `img/produtos/${cleanName}`;
      const buffer = Buffer.from(base64, 'base64');

      const storageRes = await fetch(
        `${supabaseUrl}/storage/v1/object/produtos/${cleanName}`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${serviceRoleKey}`,
            'Content-Type': mimeType || 'application/octet-stream',
            'x-upsert': 'true'
          },
          body: buffer
        }
      );

      if (!storageRes.ok) {
        const errText = await storageRes.text();
        throw new Error(`Supabase Storage falhou: ${errText}`);
      }

      publicUrl = `${supabaseUrl}/storage/v1/object/public/produtos/${cleanName}`;

      if (sincronizarGitHub && process.env.GITHUB_TOKEN && process.env.GITHUB_REPO) {
        const [owner, repo] = process.env.GITHUB_REPO.split('/');
        const branch = process.env.GITHUB_BRANCH || 'main';
        const apiUrl = `https://api.github.com/repos/${owner}/${repo}/contents/${caminhoRepo}`;

        let sha;
        const getRes = await fetch(`${apiUrl}?ref=${branch}`, {
          headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
        });
        if (getRes.ok) {
          const existing = await getRes.json();
          sha = existing.sha;
        }

        const ghRes = await fetch(apiUrl, {
          method: 'PUT',
          headers: {
            Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            message: `chore(img): sincroniza ${caminhoRepo} via gestão ACSA`,
            content: base64,
            branch,
            ...(sha ? { sha } : {})
          })
        });

        if (ghRes.ok) {
          const ghJson = await ghRes.json();
          githubCommit = ghJson?.commit?.sha || null;
        }
      }
    }

    let produtoSalvo = null;
    if (payloadProduto && payloadProduto.id) {
      const imagensFinal = Array.isArray(payloadProduto.imagens)
        ? payloadProduto.imagens.filter(Boolean)
        : [];
      if (publicUrl && !imagensFinal.includes(publicUrl)) {
        imagensFinal.unshift(publicUrl);
      }

      const registroDb = {
        id: String(payloadProduto.id),
        nome: String(payloadProduto.nome || ''),
        linha: String(payloadProduto.linha || 'home'),
        categoria: String(payloadProduto.categoria || ''),
        subcategoria: String(payloadProduto.subcategoria || ''),
        tipo_venda: String(payloadProduto.tipoVenda || payloadProduto.tipo_venda || 'rolo'),
        preco: Number(payloadProduto.preco || 0),
        preco_antigo: Number(payloadProduto.precoAntigo ?? payloadProduto.preco_antigo ?? 0),
        cobertura_rolo: Number(payloadProduto.coberturaRolo ?? payloadProduto.cobertura_rolo ?? 4.3),
        estoque: Math.max(0, parseInt(payloadProduto.estoque ?? 0, 10) || 0),
        imagem_principal: publicUrl || payloadProduto.imagemPrincipal || payloadProduto.imagem_principal || imagensFinal[0] || '',
        imagens: imagensFinal,
        descricao: String(payloadProduto.descricao || ''),
        ficha_tecnica: payloadProduto.fichaTecnica || payloadProduto.ficha_tecnica || {},
        destaque: Boolean(payloadProduto.destaque),
        atualizado_em: new Date().toISOString()
      };

      const dbRes = await fetch(`${supabaseUrl}/rest/v1/produtos?on_conflict=id`, {
        method: 'POST',
        headers: {
          ...headersDb,
          Prefer: 'resolution=merge-duplicates,return=representation'
        },
        body: JSON.stringify(registroDb)
      });

      if (!dbRes.ok) {
        const errText = await dbRes.text();
        throw new Error(`Supabase DB falhou: ${errText}`);
      }

      const rows = await dbRes.json();
      produtoSalvo = Array.isArray(rows) ? rows[0] : registroDb;
    }

    return res.status(200).json({
      ok: true,
      url: publicUrl || null,
      caminhoRepo: caminhoRepo || null,
      githubCommit,
      produto: produtoSalvo
    });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err.message });
  }
}
