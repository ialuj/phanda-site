<template>
  <div class="page-wrapper">
    <MenuBar />
    <main class="page-content">
      <section class="page-hero">
        <div class="container text-center">
          <span class="eyebrow">{{ $t("portfolioPage.eyebrow") }}</span>
          <h1 class="page-title">{{ $t("portfolioPage.title") }}</h1>
          <p class="page-subtitle">{{ $t("portfolioPage.subtitle") }}</p>
        </div>
      </section>

      <section class="section">
        <div class="container text-center">
          <div class="draft-hero">
            <div class="draft-icon">
              <i class="bi bi-hammer"></i>
            </div>
            <h2 class="draft-title">{{ $t("portfolioPage.draftTitle") }}</h2>
            <p class="draft-text">{{ $t("portfolioPage.draftText") }}</p>
            <a href="/#contacto" class="btn btn-gold mt-3">
              {{ $t("portfolioPage.ctaButton") }}
              <i class="bi bi-arrow-right ms-2"></i>
            </a>
          </div>

          <div class="row g-4 mt-5">
            <div
              v-for="(item, i) in draftCards"
              :key="i"
              class="col-md-6 col-lg-3"
              data-aos="fade-up"
              :data-aos-delay="100 * i"
            >
              <div class="draft-card">
                <i :class="item.icon"></i>
                <h4>{{ $t(item.titleKey) }}</h4>
                <span class="draft-badge">{{
                  $t("portfolioPage.comingSoon")
                }}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PartnershipBanner />
    </main>
    <Footer />
    <WhatsAppButton />
  </div>
</template>

<script setup>
import MenuBar from "@/components/MenuBar.vue";
import Footer from "@/components/Footer.vue";
import WhatsAppButton from "@/components/WhatsAppButton.vue";
import PartnershipBanner from "@/components/PartnershipBanner.vue";

const draftCards = [
  { icon: "bi bi-heart-pulse-fill", titleKey: "sectors.health.title" },
  { icon: "bi bi-mortarboard-fill", titleKey: "sectors.education.title" },
  { icon: "bi bi-gear-wide-connected", titleKey: "sectors.industry.title" },
  { icon: "bi bi-briefcase-fill", titleKey: "sectors.business.title" },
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

.draft-hero {
  background: #fff;
  border: 1px solid var(--phanda-border);
  border-radius: var(--radius-lg);
  padding: 48px 32px;
  max-width: 720px;
  margin: 0 auto;
}
.draft-icon {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: rgba(196, 155, 15, 0.15);
  color: var(--phanda-gold);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
  font-size: 2rem;
}
.draft-title {
  font-size: 1.5rem;
  margin-bottom: 12px;
}
.draft-text {
  color: var(--phanda-slate);
  margin: 0;
}

.draft-card {
  background: var(--phanda-surface);
  border: 1px dashed var(--phanda-border);
  border-radius: var(--radius-md);
  padding: 28px 20px;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.draft-card i {
  font-size: 2rem;
  color: var(--phanda-green);
}
.draft-card h4 {
  font-size: 1rem;
  margin: 0;
}
.draft-badge {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--phanda-gold);
  background: rgba(196, 155, 15, 0.1);
  padding: 4px 12px;
  border-radius: 999px;
}
</style>
