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

    const nomeLimpo = escapeHtml(nome.trim());
    const emailLimpo = escapeHtml(email.trim());
    const telefoneLimpo = escapeHtml(telefone.trim());
    const areaLimpa = escapeHtml(area.trim());
    const portfolioUrl = normalizarUrl(portfolio);
    const portfolioTexto = portfolioUrl ? escapeHtml(portfolioUrl) : 'Não informado';
    const curriculoTexto = arquivoNome ? escapeHtml(arquivoNome) : 'Não anexado';
    const resumoHtml = escapeHtml(resumo.trim()).replace(/\r?\n/g, '<br>');

    const digitosTelefone = String(telefone).replace(/\D/g, '');
    const waDigits = digitosTelefone.startsWith('55') ? digitosTelefone : `55${digitosTelefone}`;
    const waLink = digitosTelefone.length >= 10 ? `https://wa.me/${waDigits}` : '';

    const dataFormatada = new Intl.DateTimeFormat('pt-BR', {
      dateStyle: 'short',
      timeStyle: 'short',
      timeZone: 'America/Sao_Paulo'
    }).format(new Date());

    const badgeCurriculo = arquivoNome
      ? `<span style="display:inline-block;padding:5px 12px;border-radius:999px;background:#e8f5e9;color:#1b5e20;font-size:12px;font-weight:700;vertical-align:middle;">Currículo anexado</span>`
      : `<span style="display:inline-block;padding:5px 12px;border-radius:999px;background:#f3f1ec;color:#666666;font-size:12px;font-weight:600;vertical-align:middle;">Sem anexo</span>`;

    const botoesAcao = `
      <table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:24px;">
        <tr>
          <td style="padding-right:12px;">
            <a href="mailto:${emailLimpo}?subject=${encodeURIComponent(`Entrevista ACSA DESIGN — ${nome.trim()}`)}" style="display:inline-block;background:#141414;color:#d4af37;text-decoration:none;font-size:13px;font-weight:700;padding:12px 20px;border-radius:999px;border:1.5px solid #d4af37;">
              Responder por e-mail
            </a>
          </td>
          ${waLink ? `
          <td style="padding-right:12px;">
            <a href="${waLink}" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:#faf8f2;color:#141414;text-decoration:none;font-size:13px;font-weight:700;padding:12px 20px;border-radius:999px;border:1.5px solid #d4af37;">
              Chamar no WhatsApp
            </a>
          </td>` : ''}
          ${portfolioUrl ? `
          <td>
            <a href="${portfolioUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:#ffffff;color:#141414;text-decoration:none;font-size:13px;font-weight:600;padding:12px 18px;border-radius:999px;border:1px solid #dfd7c2;">
              Ver portfólio
            </a>
          </td>` : ''}
        </tr>
      </table>
    `;

    const html = `
      <!DOCTYPE html>
      <html lang="pt-BR">
      <body style="margin:0;padding:28px 14px;background:#f4f2ec;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#1b1b1b;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e5dec9;box-shadow:0 12px 32px rgba(0,0,0,0.06);">
          <tr>
            <td style="background:#121212;padding:28px 30px;border-bottom:4px solid #d4af37;">
              <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#d4af37;font-weight:700;margin-bottom:8px;">
                ACSA DESIGN • BANCO DE TALENTOS
              </div>
              <div style="font-size:24px;font-weight:700;color:#ffffff;line-height:1.2;">
                Nova candidatura recebida
              </div>
              <div style="font-size:13px;color:#b8b2a6;margin-top:6px;">
                Recebido em ${escapeHtml(dataFormatada)} (Brasília)
              </div>
            </td>
          </tr>

          <tr>
            <td style="padding:28px 30px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#faf8f2;border:1px solid #ece5d0;border-radius:12px;padding:18px 20px;margin-bottom:24px;">
                <tr>
                  <td>
                    <div style="font-size:12px;color:#7a7262;font-weight:600;margin-bottom:4px;">Candidato</div>
                    <div style="font-size:22px;font-weight:700;color:#141414;margin-bottom:12px;">${nomeLimpo}</div>
                    <div>
                      <span style="display:inline-block;padding:5px 12px;border-radius:999px;background:#141414;color:#d4af37;font-size:12px;font-weight:700;margin-right:8px;vertical-align:middle;">
                        ${areaLimpa}
                      </span>
                      ${badgeCurriculo}
                    </div>
                  </td>
                </tr>
              </table>

              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-size:14px;">
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #f0ece1;color:#7a7262;width:170px;">E-mail</td>
                  <td style="padding:12px 0;border-bottom:1px solid #f0ece1;font-weight:600;">
                    <a href="mailto:${emailLimpo}" style="color:#141414;text-decoration:underline;">${emailLimpo}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #f0ece1;color:#7a7262;">WhatsApp / Telefone</td>
                  <td style="padding:12px 0;border-bottom:1px solid #f0ece1;font-weight:600;color:#141414;">${telefoneLimpo}</td>
                </tr>
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #f0ece1;color:#7a7262;">Portfólio / Drive</td>
                  <td style="padding:12px 0;border-bottom:1px solid #f0ece1;color:#141414;">
                    ${portfolioUrl ? `<a href="${portfolioUrl}" target="_blank" rel="noopener noreferrer" style="color:#8f6d13;font-weight:600;">${portfolioTexto}</a>` : portfolioTexto}
                  </td>
                </tr>
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #f0ece1;color:#7a7262;">Currículo</td>
                  <td style="padding:12px 0;border-bottom:1px solid #f0ece1;color:#141414;font-weight:600;">
                    ${arquivoNome ? `&#128206; ${curriculoTexto}` : curriculoTexto}
                  </td>
                </tr>
              </table>

              <div style="margin-top:22px;">
                <div style="font-size:12px;color:#7a7262;font-weight:600;margin-bottom:8px;">
                  Resumo profissional e disponibilidade
                </div>
                <div style="background:#fcfbf8;border:1px solid #ece5d0;border-left:4px solid #d4af37;padding:15px 18px;border-radius:10px;font-size:14px;line-height:1.65;color:#262626;">
                  ${resumoHtml}
                </div>
              </div>

              ${botoesAcao}
            </td>
          </tr>

          <tr>
            <td style="background:#faf8f2;padding:16px 30px;border-top:1px solid #eae4d3;font-size:12px;color:#7c7669;text-align:center;">
              ACSA DESIGN • BABY • DESIGN • HOME • Mensagem enviada via Trabalhe Conosco
            </td>
          </tr>
        </table>
      </body>
      </html>
    `;

    const payload = {
      from: 'Acsa Design <vagas@acsadesign.com.br>',
      to: ['contato@acsadesign.com.br'],
      reply_to: email.trim(),
      subject: `Nova candidatura: ${nome.trim()} — ${area.trim()}`,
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

function normalizarUrl(valor) {
  if (!valor) return '';
  const limpo = String(valor).trim();
  if (!/^https?:\/\//i.test(limpo)) return '';
  return limpo;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
