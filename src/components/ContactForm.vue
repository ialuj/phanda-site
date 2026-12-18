<template>
  <section id="contacto" class="section bg-white">
    <div class="container">
      <!-- Cabeçalho -->
      <div class="text-center">
        <span class="eyebrow" data-aos="fade-up">{{
          $t("contactEyebrow")
        }}</span>
        <h2 class="section-title" data-aos="fade-up" data-aos-delay="100">
          {{ $t("contactUsTitle") }}
        </h2>
        <p class="section-subtitle" data-aos="fade-up" data-aos-delay="200">
          {{ $t("contactSubtitle") }}
        </p>
      </div>

      <!-- Cards de contacto -->
      <div class="row g-4 mb-5 justify-content-center" data-aos="fade-up">
        <div class="col-md-4">
          <div class="contact-info-card">
            <i class="bi bi-geo-alt-fill"></i>
            <h5>{{ $t("contactInfo.addressTitle") }}</h5>
            <p>{{ $t("contactInfo.address") }}</p>
          </div>
        </div>
        <div class="col-md-4">
          <div class="contact-info-card">
            <i class="bi bi-telephone-fill"></i>
            <h5>{{ $t("contactInfo.phoneTitle") }}</h5>
            <p>
              <a href="tel:+258847097334">+258 85 93 88 333</a><br />
              <a
                href="https://wa.me/258847097334?text=Ol%C3%A1%20Phanda%20Tech%20Solutions!"
                target="_blank"
                rel="noopener"
              >
                WhatsApp: +258 85 93 88 333
              </a>
            </p>
          </div>
        </div>
        <div class="col-md-4">
          <div class="contact-info-card">
            <i class="bi bi-clock-fill"></i>
            <h5>{{ $t("contactInfo.hoursTitle") }}</h5>
            <p>{{ $t("contactInfo.hours") }}</p>
          </div>
        </div>
      </div>

      <!-- Formulário -->
      <div class="row justify-content-center">
        <div class="col-lg-8" data-aos="fade-up">
          <form class="contact-form" @submit.prevent="enviarContacto">
            <div class="row g-3">
              <div class="col-md-6">
                <label for="titulo" class="form-label-modern">
                  {{ $t("contactUsTitleField") }}
                </label>
                <input
                  type="text"
                  class="form-control-modern"
                  id="titulo"
                  v-model="form.titulo"
                  :placeholder="$t('contactUsTitlePlaceholder')"
                  required
                />
              </div>

              <div class="col-md-6">
                <label for="email" class="form-label-modern">
                  {{ $t("contactUsEmailField") }}
                </label>
                <input
                  type="email"
                  class="form-control-modern"
                  id="email"
                  v-model="form.email"
                  :placeholder="$t('contactUsEmailPlaceholder')"
                  required
                />
              </div>

              <div class="col-12">
                <label for="descricao" class="form-label-modern">
                  {{ $t("contactUsDescriptionField") }}
                </label>
                <textarea
                  class="form-control-modern"
                  id="descricao"
                  rows="5"
                  v-model="form.descricao"
                  :placeholder="$t('contactUsDescriptionPlaceholder')"
                  required
                ></textarea>
              </div>

              <div class="col-12 text-center mt-4">
                <button
                  type="submit"
                  class="btn-phanda px-5"
                  :disabled="enviando"
                >
                  <i class="fas fa-paper-plane"></i>
                  <span>{{
                    enviando ? $t("sending") : $t("sendOptionLabel")
                  }}</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";

const form = ref({ titulo: "", email: "", descricao: "" });
const enviando = ref(false);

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
/* ===== Cards de contacto ===== */
.contact-info-card {
  background: #fff;
  border: 1px solid var(--phanda-border);
  border-radius: var(--radius-md);
  padding: 24px;
  text-align: center;
  height: 100%;
  transition: all 0.3s ease;
}

.contact-info-card:hover {
  border-color: var(--phanda-green);
  box-shadow: var(--shadow-md);
}

.contact-info-card i {
  font-size: 1.8rem;
  color: var(--phanda-green);
  margin-bottom: 12px;
  display: block;
}

.contact-info-card h5 {
  font-size: 1rem;
  margin-bottom: 8px;
}

.contact-info-card p {
  font-size: 0.9rem;
  color: var(--phanda-slate);
  margin: 0;
  line-height: 1.6;
}

.contact-info-card a {
  color: var(--phanda-green);
  font-weight: 500;
}

.contact-info-card a:hover {
  color: var(--phanda-green-light);
}

/* ===== Formulário ===== */
.contact-form {
  background: var(--phanda-surface);
  border: 1px solid var(--phanda-border);
  border-radius: var(--radius-lg);
  padding: 40px;
}

.form-label-modern {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--phanda-ink);
  margin-bottom: 8px;
  display: block;
}

.form-control-modern {
  width: 100%;
  border: 1px solid var(--phanda-border);
  border-radius: var(--radius-sm);
  padding: 12px 16px;
  font-size: 0.95rem;
  font-family: var(--font-body);
  background: #fff;
  color: var(--phanda-ink);
  transition: all 0.2s ease;
}

.form-control-modern:focus {
  outline: none;
  border-color: var(--phanda-green);
  box-shadow: 0 0 0 3px rgba(4, 77, 40, 0.12);
}

.form-control-modern::placeholder {
  color: var(--phanda-muted);
}

.btn-phanda:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

@media (max-width: 576px) {
  .contact-form {
    padding: 24px;
  }
}
</style>
