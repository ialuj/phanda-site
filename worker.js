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
          from: "site@phandatechsolutions.com",
          to: "contato@phandatechsolutions.com",
          replyTo: email,
          subject: `Novo contacto do site: ${titulo}`,
          text: `Recebeste uma nova mensagem do formulário de contacto.\n\nDe: ${email}\n\nMensagem:\n${descricao}`,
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
