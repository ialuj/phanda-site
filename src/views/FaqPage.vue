<template>
  <div class="page-wrapper">
    <MenuBar />
    <main class="page-content">
      <section class="page-hero">
        <div class="container text-center">
          <span class="eyebrow">{{ $t("faqPage.eyebrow") }}</span>
          <h1 class="page-title">{{ $t("faqPage.title") }}</h1>
          <p class="page-subtitle">{{ $t("faqPage.subtitle") }}</p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="accordion-wrapper">
            <div
              v-for="(item, i) in faqs"
              :key="i"
              class="faq-item"
              data-aos="fade-up"
            >
              <button
                class="faq-question"
                :class="{ open: openIndex === i }"
                @click="toggle(i)"
                :aria-expanded="openIndex === i"
              >
                <span>{{ $t(item.q) }}</span>
                <i
                  class="bi"
                  :class="openIndex === i ? 'bi-dash-lg' : 'bi-plus-lg'"
                ></i>
              </button>
              <div class="faq-answer" :class="{ open: openIndex === i }">
                <p>{{ $t(item.a) }}</p>
              </div>
            </div>
          </div>

          <div class="text-center mt-5" data-aos="fade-up">
            <p class="mb-3">{{ $t("faqPage.ctaText") }}</p>
            <a href="/#contacto" class="btn btn-gold">
              {{ $t("faqPage.ctaButton") }}
              <i class="bi bi-arrow-right ms-2"></i>
            </a>
          </div>
        </div>
      </section>
    </main>
    <Footer />
    <WhatsAppButton />
  </div>
</template>

<script setup>
import { ref } from "vue";
import MenuBar from "@/components/MenuBar.vue";
import Footer from "@/components/Footer.vue";
import WhatsAppButton from "@/components/WhatsAppButton.vue";

const openIndex = ref(0);

const toggle = (i) => {
  openIndex.value = openIndex.value === i ? -1 : i;
};

const faqs = [
  { q: "faqPage.q1", a: "faqPage.a1" },
  { q: "faqPage.q2", a: "faqPage.a2" },
  { q: "faqPage.q3", a: "faqPage.a3" },
  { q: "faqPage.q4", a: "faqPage.a4" },
  { q: "faqPage.q5", a: "faqPage.a5" },
  { q: "faqPage.q6", a: "faqPage.a6" },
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
  margin-bottom: 16px;
}
.page-subtitle {
  color: rgba(255, 255, 255, 0.85);
  max-width: 720px;
  margin: 0 auto;
  font-size: 1.1rem;
}
.page-hero .eyebrow {
  background: rgba(255, 255, 255, 0.15);
  color: var(--phanda-gold-light);
}

.accordion-wrapper {
  max-width: 800px;
  margin: 0 auto;
}

.faq-item {
  border-bottom: 1px solid var(--phanda-border);
}

.faq-question {
  width: 100%;
  background: none;
  border: none;
  text-align: left;
  padding: 22px 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  font-size: 1.02rem;
  font-weight: 600;
  color: var(--phanda-ink);
  cursor: pointer;
  transition: color 0.2s ease;
}

.faq-question:hover,
.faq-question.open {
  color: var(--phanda-green);
}

.faq-question i {
  font-size: 1.1rem;
  flex-shrink: 0;
}

.faq-answer {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s ease, padding 0.3s ease;
}

.faq-answer.open {
  max-height: 400px;
  padding-bottom: 22px;
}

.faq-answer p {
  color: var(--phanda-slate);
  font-size: 0.95rem;
  line-height: 1.7;
  margin: 0;
}
</style>
