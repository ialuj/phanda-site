export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // Processa apenas pedidos POST para /api/contact
    if (url.pathname === "/api/contact" && request.method === "POST") {
      try {
        // 1. Lê os dados enviados pelo formulário Vue
        const { titulo, email, descricao } = await request.json();

        // 2. Validação básica
        if (!titulo || !email || !descricao) {
          return new Response(
            JSON.stringify({
              ok: false,
              error: "Campos obrigatórios em falta.",
            }),
            { status: 400, headers: { "Content-Type": "application/json" } }
          );
        }

        // 3. Envia o e-mail
        // from: endereço do seu domínio verificado (obrigatório no Cloudflare)
        // to: destinatário verificado no painel Cloudflare (plano gratuito)
        // replyTo: e-mail do visitante, para que possa responder diretamente a ele
        const response = await env.EMAIL.send({
          from: {
            email: "site@phandatechsolutions.com",
            name: "Phanda Tech Solutions",
          },
          to: "contato@phandatechsolutions.com",
          replyTo: email,
          subject: `[Novo Contacto] ${titulo}`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px;">
              <h2 style="color: #027906;">Nova mensagem do site</h2>
              <p><strong>Título:</strong> ${titulo}</p>
              
              <!-- Destacar o e-mail de contacto -->
              <div style="background-color: #f0f8f0; padding: 12px; border-left: 4px solid #027906; margin: 16px 0;">
                <p style="margin: 0; font-size: 14px; color: #333;">
                  <strong>E-mail de contacto:</strong> 
                  <a href="mailto:${email}" style="color: #027906; font-weight: bold; font-size: 16px;">
                    ${email}
                  </a>
                </p>
              </div>
              
              <p><strong>Mensagem:</strong></p>
              <p style="background-color: #f9f9f9; padding: 12px; border-radius: 4px;">${descricao}</p>
            </div>
          `,
          // Manter uma versão em texto simples como fallback para clientes que não suportam HTML
          text: `Novo contacto do site\n\nTítulo: ${titulo}\nE-mail: ${email}\n\nMensagem:\n${descricao}`,
        });

        // 4. Devolve sucesso ao frontend
        return new Response(
          JSON.stringify({ ok: true, messageId: response.messageId }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        );
      } catch (err) {
        // 5. Em caso de erro, devolve a mensagem para o frontend
        console.error("Erro ao enviar e-mail:", err);
        return new Response(JSON.stringify({ ok: false, error: err.message }), {
          status: 500,
          headers: { "Content-Type": "application/json" },
        });
      }
    }

    // Qualquer outro pedido devolve 404 (os ficheiros estáticos do Vue são servidos pelo Cloudflare)
    return new Response("Not Found", { status: 404 });
  },
};
