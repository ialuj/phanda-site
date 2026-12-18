<template>
  <div class="page-wrapper">
    <MenuBar />
    <main class="page-content">
      <section class="page-hero">
        <div class="container">
          <span class="eyebrow">{{ $t("privacyPage.eyebrow") }}</span>
          <h1 class="page-title">{{ $t("privacyPage.title") }}</h1>
          <p class="page-subtitle">{{ $t("privacyPage.lastUpdated") }}</p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="legal-content">
            <p class="legal-intro">{{ $t("privacyPage.intro") }}</p>

            <div
              v-for="(section, i) in sections"
              :key="i"
              class="legal-section"
            >
              <h2>{{ i + 1 }}. {{ $t(section.title) }}</h2>
              <p v-for="(p, j) in section.paragraphs" :key="j">{{ $t(p) }}</p>
              <ul v-if="section.list">
                <li v-for="(li, k) in section.list" :key="k">{{ $t(li) }}</li>
              </ul>
            </div>

            <div class="legal-footer">
              <p>{{ $t("privacyPage.contactNote") }}</p>
              <p>
                <strong>Email:</strong> contato@phandatechsolutions.com<br />
                <strong>Telefone:</strong> +258 85 93 88 333<br />
                <strong>Endereço:</strong> Cidade de Maputo, Bairro de Zimpeto,
                Avenida de Moçambique, Número 565, R/C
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
    title: "privacyPage.s1Title",
    paragraphs: ["privacyPage.s1P1", "privacyPage.s1P2"],
  },
  {
    title: "privacyPage.s2Title",
    paragraphs: ["privacyPage.s2P1"],
    list: [
      "privacyPage.s2L1",
      "privacyPage.s2L2",
      "privacyPage.s2L3",
      "privacyPage.s2L4",
      "privacyPage.s2L5",
    ],
  },
  {
    title: "privacyPage.s3Title",
    paragraphs: ["privacyPage.s3P1", "privacyPage.s3P2"],
  },
  {
    title: "privacyPage.s4Title",
    paragraphs: ["privacyPage.s4P1"],
    list: [
      "privacyPage.s4L1",
      "privacyPage.s4L2",
      "privacyPage.s4L3",
      "privacyPage.s4L4",
      "privacyPage.s4L5",
    ],
  },
  {
    title: "privacyPage.s5Title",
    paragraphs: ["privacyPage.s5P1", "privacyPage.s5P2"],
  },
  {
    title: "privacyPage.s6Title",
    paragraphs: ["privacyPage.s6P1"],
    list: [
      "privacyPage.s6L1",
      "privacyPage.s6L2",
      "privacyPage.s6L3",
      "privacyPage.s6L4",
    ],
  },
  {
    title: "privacyPage.s7Title",
    paragraphs: ["privacyPage.s7P1"],
  },
  {
    title: "privacyPage.s8Title",
    paragraphs: ["privacyPage.s8P1", "privacyPage.s8P2"],
  },
];
</script>

<style scoped>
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
.legal-section ul {
  padding-left: 20px;
  list-style: disc;
}
.legal-section li {
  color: var(--phanda-slate);
  font-size: 0.95rem;
  line-height: 1.7;
  margin-bottom: 6px;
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
