const ORIGENS_PERMITIDAS = new Set([
  'https://www.acsadesign.com.br',
  'https://acsadesign.com.br',
  'https://acsa-design.vercel.app'
]);

export default async function handler(req, res) {
  const origem = req.headers.origin;
  if (origem && ORIGENS_PERMITIDAS.has(origem)) {
    res.setHeader('Access-Control-Allow-Origin', origem);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método não permitido' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'RESEND_API_KEY não configurada' });
  }

  try {
    const {
      nome,
      email,
      telefone,
      area,
      portfolio,
      resumo,
      arquivoNome,
      arquivoBase64
    } = req.body || {};

    if (!nome || !email || !telefone || !area || !resumo) {
      return res.status(400).json({ error: 'Campos obrigatórios ausentes' });
    }

    const html = `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e6dec8;border-radius:10px;overflow:hidden;">
        <div style="background:#141414;color:#d4af37;padding:18px 24px;font-size:16px;font-weight:700;">
          ACSA DESIGN — Nova Candidatura
        </div>
        <div style="padding:24px;color:#222;font-size:14px;line-height:1.6;">
          <p><strong>Candidato:</strong> ${escapeHtml(nome)}</p>
          <p><strong>E-mail:</strong> ${escapeHtml(email)}</p>
          <p><strong>WhatsApp / Telefone:</strong> ${escapeHtml(telefone)}</p>
          <p><strong>Área de interesse:</strong> ${escapeHtml(area)}</p>
          <p><strong>Portfólio / Drive:</strong> ${portfolio ? escapeHtml(portfolio) : 'Não informado'}</p>
          <p><strong>Currículo:</strong> ${arquivoNome ? escapeHtml(arquivoNome) : 'Não anexado'}</p>
          <hr style="border:none;border-top:1px solid #eee;margin:18px 0;">
          <p><strong>Resumo e disponibilidade:</strong></p>
          <p style="white-space:pre-line;background:#faf8f2;padding:12px;border-radius:6px;">${escapeHtml(resumo)}</p>
        </div>
      </div>
    `;

    const payload = {
      from: 'Acsa Design <vagas@acsadesign.com.br>',
      to: ['contato@acsadesign.com.br'],
      reply_to: email,
      subject: `Nova candidatura: ${nome} — ${area}`,
      html
    };

    if (arquivoNome && arquivoBase64) {
      payload.attachments = [
        {
          filename: arquivoNome,
          content: arquivoBase64
        }
      ];
    }

    const resposta = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const dados = await resposta.json();
    if (!resposta.ok) {
      return res.status(resposta.status).json({ error: dados.message || 'Falha no Resend' });
    }

    return res.status(200).json({ ok: true, id: dados.id });
  } catch (err) {
    return res.status(500).json({ error: 'Erro interno ao enviar candidatura' });
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
