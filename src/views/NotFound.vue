<template>
  <div class="page-wrapper">
    <MenuBar />
    <main class="notfound-content">
      <div class="container text-center">
        <div class="notfound-code" data-aos="fade-up">404</div>
        <h1 class="notfound-title" data-aos="fade-up" data-aos-delay="100">
          {{ $t("notFound.title") }}
        </h1>
        <p class="notfound-text" data-aos="fade-up" data-aos-delay="200">
          {{ $t("notFound.text") }}
        </p>
        <div class="notfound-actions" data-aos="fade-up" data-aos-delay="300">
          <RouterLink to="/" class="btn btn-gold">
            <i class="bi bi-house-door-fill me-2"></i>
            {{ $t("notFound.homeButton") }}
          </RouterLink>
          <RouterLink to="/faq" class="btn btn-phanda-outline">
            <i class="bi bi-question-circle me-2"></i>
            {{ $t("notFound.faqButton") }}
          </RouterLink>
        </div>
      </div>
    </main>
    <Footer />
    <WhatsAppButton />
  </div>
</template>

<script setup>
import { RouterLink } from "vue-router";
import MenuBar from "@/components/MenuBar.vue";
import Footer from "@/components/Footer.vue";
import WhatsAppButton from "@/components/WhatsAppButton.vue";
</script>

<style scoped>
.page-wrapper {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
.notfound-content {
  flex: 1;
  display: flex;
  align-items: center;
  padding: 140px 0 80px;
  background: radial-gradient(
      circle at 30% 30%,
      rgba(196, 155, 15, 0.08),
      transparent 50%
    ),
    radial-gradient(circle at 70% 70%, rgba(4, 77, 40, 0.08), transparent 50%);
}
.notfound-code {
  font-family: var(--font-display);
  font-size: clamp(6rem, 18vw, 12rem);
  font-weight: 800;
  line-height: 1;
  background: linear-gradient(135deg, var(--phanda-green), var(--phanda-gold));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  letter-spacing: -0.04em;
}
.notfound-title {
  font-size: clamp(1.5rem, 3vw, 2rem);
  margin: 16px 0;
}
.notfound-text {
  color: var(--phanda-slate);
  max-width: 480px;
  margin: 0 auto 32px;
  font-size: 1rem;
}
.notfound-actions {
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
}
</style>
