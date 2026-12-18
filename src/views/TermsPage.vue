<template>
  <div class="page-wrapper">
    <MenuBar />
    <main class="page-content">
      <section class="page-hero">
        <div class="container">
          <span class="eyebrow">{{ $t("termsPage.eyebrow") }}</span>
          <h1 class="page-title">{{ $t("termsPage.title") }}</h1>
          <p class="page-subtitle">{{ $t("termsPage.lastUpdated") }}</p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="legal-content">
            <p class="legal-intro">{{ $t("termsPage.intro") }}</p>

            <div
              v-for="(section, i) in sections"
              :key="i"
              class="legal-section"
            >
              <h2>{{ i + 1 }}. {{ $t(section.title) }}</h2>
              <p v-for="(p, j) in section.paragraphs" :key="j">{{ $t(p) }}</p>
            </div>

            <div class="legal-footer">
              <p>{{ $t("termsPage.contactNote") }}</p>
              <p>
                <strong>Email:</strong> contato@phandatechsolutions.com<br />
                <strong>Telefone:</strong> +258 85 93 88 333
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
    <Footer />
    <WhatsAppButton />
  </div>
</template>

<script setup>
import MenuBar from "@/components/MenuBar.vue";
import Footer from "@/components/Footer.vue";
import WhatsAppButton from "@/components/WhatsAppButton.vue";

const sections = [
  {
    title: "termsPage.s1Title",
    paragraphs: ["termsPage.s1P1", "termsPage.s1P2"],
  },
  { title: "termsPage.s2Title", paragraphs: ["termsPage.s2P1"] },
  { title: "termsPage.s3Title", paragraphs: ["termsPage.s3P1"] },
  {
    title: "termsPage.s4Title",
    paragraphs: ["termsPage.s4P1", "termsPage.s4P2"],
  },
  { title: "termsPage.s5Title", paragraphs: ["termsPage.s5P1"] },
  { title: "termsPage.s6Title", paragraphs: ["termsPage.s6P1"] },
  { title: "termsPage.s7Title", paragraphs: ["termsPage.s7P1"] },
];
</script>

<style scoped>
/* Reutiliza os mesmos estilos da PrivacyPage */
.page-wrapper {
  min-height: 100vh;
}
.page-content {
  padding-top: 100px;
}
.page-hero {
  background: linear-gradient(
    135deg,
    var(--phanda-green-dark),
    var(--phanda-green)
  );
  color: #fff;
  padding: 80px 0 64px;
}
.page-title {
  color: #fff;
  font-size: clamp(2rem, 4vw, 3rem);
  margin-bottom: 12px;
}
.page-subtitle {
  color: rgba(255, 255, 255, 0.75);
  font-size: 0.95rem;
  margin: 0;
}
.page-hero .eyebrow {
  background: rgba(255, 255, 255, 0.15);
  color: var(--phanda-gold-light);
}
.legal-content {
  max-width: 820px;
  margin: 0 auto;
}
.legal-intro {
  font-size: 1.05rem;
  color: var(--phanda-slate);
  margin-bottom: 32px;
}
.legal-section {
  margin-bottom: 32px;
}
.legal-section h2 {
  font-size: 1.15rem;
  margin-bottom: 12px;
  color: var(--phanda-ink);
}
.legal-section p {
  color: var(--phanda-slate);
  font-size: 0.95rem;
  line-height: 1.7;
  margin-bottom: 10px;
}
.legal-footer {
  border-top: 1px solid var(--phanda-border);
  padding-top: 24px;
  margin-top: 32px;
  font-size: 0.9rem;
  color: var(--phanda-slate);
  line-height: 1.8;
}
</style>
