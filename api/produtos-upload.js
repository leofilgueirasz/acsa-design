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
      sincronizarGitHub = true,
      payloadProduto = null
    } = req.body || {};

    if (!nomeArquivo || !base64) {
      return res.status(400).json({ ok: false, error: 'Arquivo ausente' });
    }

    const cleanName = nomeArquivo
      .toLowerCase()
      .replace(/[^a-z0-9._-]/g, '-')
      .replace(/-+/g, '-');
    const caminhoRepo = `img/${cleanName}`;
    const buffer = Buffer.from(base64, 'base64');

    const supabaseUrl = process.env.SUPABASE_URL;
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    // 1) Upload no Supabase Storage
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

    const publicUrl = `${supabaseUrl}/storage/v1/object/public/produtos/${cleanName}`;

    // 2) Atualiza produto no Supabase Database (se houver produtoId/payload)
    if (produtoId || payloadProduto) {
      const dbRes = await fetch(`${supabaseUrl}/rest/v1/produtos?id=eq.${encodeURIComponent(produtoId)}`, {
        method: 'PATCH',
        headers: {
          apikey: serviceRoleKey,
          Authorization: `Bearer ${serviceRoleKey}`,
          'Content-Type': 'application/json',
          Prefer: 'return=representation'
        },
        body: JSON.stringify({
          imagem_principal: publicUrl,
          ...(payloadProduto || {})
        })
      });

      if (!dbRes.ok) {
        const errText = await dbRes.text();
        throw new Error(`Supabase DB falhou: ${errText}`);
      }
    }

    // 3) Commit automático no GitHub (opcional para espelhar em img/)
    let githubCommit = null;
    if (sincronizarGitHub && process.env.GITHUB_TOKEN && process.env.GITHUB_REPO) {
      const [owner, repo] = process.env.GITHUB_REPO.split('/');
      const branch = process.env.GITHUB_BRANCH || 'main';
      const apiUrl = `https://api.github.com/repos/${owner}/${repo}/contents/${caminhoRepo}`;

      // Busca SHA se o arquivo já existir para permitir sobrescrita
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
          message: `chore(img): atualiza ${caminhoRepo} via gestão ACSA`,
          content: base64,
          branch,
          ...(sha ? { sha } : {})
        })
      });

      if (!ghRes.ok) {
        const errText = await ghRes.text();
        throw new Error(`GitHub API falhou: ${errText}`);
      }
      githubCommit = await ghRes.json();
    }

    return res.status(200).json({
      ok: true,
      url: publicUrl,
      caminhoRepo,
      githubCommit: githubCommit?.commit?.sha || null
    });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err.message });
  }
}
