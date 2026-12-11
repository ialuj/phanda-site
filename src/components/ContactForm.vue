<template>
  <section id="contacto" class="py-5 bg-light">
    <div class="container">
      <h2 class="text-center mb-5 fw-bold icons">{{ $t("contactUsTitle") }}</h2>

      <form class="row g-3" @submit.prevent="enviarContacto">
        <!-- Título -->
        <div class="col-md-12">
          <label for="titulo" class="form-label icons">{{
            $t("contactUsTitleField")
          }}</label>
          <div class="input-group">
            <span class="input-group-text"
              ><i class="fas fa-heading icons"></i
            ></span>
            <input
              type="text"
              class="form-control"
              id="titulo"
              v-model="form.titulo"
              :placeholder="$t('contactUsTitlePlaceholder')"
              required
            />
          </div>
        </div>

        <!-- E-mail -->
        <div class="col-md-12">
          <label for="email" class="form-label icons">{{
            $t("contactUsEmailField")
          }}</label>
          <div class="input-group">
            <span class="input-group-text"
              ><i class="fas fa-envelope icons"></i
            ></span>
            <input
              type="email"
              class="form-control"
              id="email"
              v-model="form.email"
              :placeholder="$t('contactUsEmailPlaceholder')"
              required
            />
          </div>
        </div>

        <!-- Descrição -->
        <div class="col-md-12">
          <label for="descricao" class="form-label icons">{{
            $t("contactUsDescriptionField")
          }}</label>
          <div class="input-group">
            <span class="input-group-text"
              ><i class="fas fa-comment-dots icons"></i
            ></span>
            <textarea
              class="form-control"
              id="descricao"
              rows="4"
              v-model="form.descricao"
              :placeholder="$t('contactUsDescriptionPlaceholder')"
              required
            ></textarea>
          </div>
        </div>

        <!-- Botão de Enviar -->
        <div class="col-12 text-center">
          <button type="submit" class="btn mt-3 px-5" :disabled="enviando">
            <i class="fas fa-paper-plane btn-text"></i>
            <span class="btn-text">{{
              enviando ? "A enviar..." : $t("sendOptionLabel")
            }}</span>
          </button>
        </div>
      </form>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";

// Objeto reativo com os dados do formulário
const form = ref({
  titulo: "",
  email: "",
  descricao: "",
});

// Estado para desativar o botão durante o envio
const enviando = ref(false);

// Função chamada ao submeter o formulário
async function enviarContacto() {
  enviando.value = true;

  try {
    const resposta = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form.value),
    });

    const dados = await resposta.json();

    if (dados.ok) {
      alert("Mensagem enviada com sucesso!");
      // Limpar o formulário após envio bem-sucedido
      form.value = { titulo: "", email: "", descricao: "" };
    } else {
      alert("Erro ao enviar: " + (dados.error || "Tente novamente."));
    }
  } catch (erro) {
    console.error("Erro de rede:", erro);
    alert("Erro de rede. Tente novamente.");
  } finally {
    enviando.value = false;
  }
}
</script>

<style scoped>
.btn {
  background-color: #027906; /* Cor primária ajustada para o tema */
}

.btn-text {
  color: white;
  font-weight: bold;
}

.icons {
  color: #027906;
}
</style>
