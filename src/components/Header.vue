<template>
  <header id="inicio" class="hero-section">
    <div class="hero-overlay"></div>

    <div class="container hero-content">
      <span class="eyebrow-light" data-aos="fade-up">
        {{ $t("heroEyebrow") }}
      </span>

      <h1 class="hero-title" data-aos="fade-up" data-aos-delay="100">
        {{ $t("headerTitle") }}
      </h1>

      <p class="hero-subtitle" data-aos="fade-up" data-aos-delay="200">
        {{ $t("headerMessage") }}
      </p>

      <!-- Ações principais -->
      <div class="hero-actions" data-aos="fade-up" data-aos-delay="300">
        <a href="#sectores" class="btn btn-gold">
          <i class="bi bi-grid-1x2-fill me-2"></i>
          {{ $t("heroSectorsCta") }}
        </a>
        <a href="#portfolio" class="btn btn-outline-light">
          <i class="bi bi-collection-fill me-2"></i>
          {{ $t("heroPortfolioCta") }}
        </a>
      </div>

      <!-- Navegação rápida secundária -->
      <div class="hero-quicklinks" data-aos="fade-up" data-aos-delay="400">
        <a href="#sobre" class="quicklink">
          <i class="bi bi-info-circle"></i>
          {{ $t("about") }}
        </a>
        <span class="quicklink-divider"></span>
        <a href="#contacto" class="quicklink">
          <i class="bi bi-envelope"></i>
          {{ $t("contact") }}
        </a>
      </div>
    </div>

    <!-- Ornamento inferior -->
    <div class="hero-wave"></div>
  </header>
</template>

<style scoped>
.hero-section {
  position: relative;
  min-height: 88vh;
  display: flex;
  align-items: center;
  background: radial-gradient(
      circle at 20% 30%,
      rgba(196, 155, 15, 0.25),
      transparent 50%
    ),
    radial-gradient(circle at 80% 70%, rgba(10, 122, 64, 0.4), transparent 50%),
    linear-gradient(
      135deg,
      var(--phanda-green-dark) 0%,
      var(--phanda-green) 100%
    );
  overflow: hidden;
  padding-top: 80px;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background-image: linear-gradient(
      rgba(255, 255, 255, 0.04) 1px,
      transparent 1px
    ),
    linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
  background-size: 48px 48px;
  pointer-events: none;
}

.hero-content {
  position: relative;
  z-index: 2;
  text-align: center;
  color: #fff;
  max-width: 900px;
}

.eyebrow-light {
  display: inline-block;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--phanda-gold-light);
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 8px 18px;
  border-radius: 999px;
  margin-bottom: 24px;
}

.hero-title {
  font-size: clamp(2.2rem, 5.5vw, 4rem);
  font-weight: 800;
  line-height: 1.1;
  color: #fff;
  margin-bottom: 20px;
  letter-spacing: -0.03em;
}

.hero-subtitle {
  font-size: clamp(1.05rem, 2vw, 1.35rem);
  color: rgba(255, 255, 255, 0.85);
  max-width: 640px;
  margin: 0 auto 36px;
  font-weight: 400;
}

.hero-actions {
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
}

.hero-actions .btn {
  display: inline-flex;
  align-items: center;
  padding: 14px 30px;
  font-weight: 600;
  border-radius: var(--radius-sm);
}

.hero-actions .btn-outline-light {
  border: 2px solid rgba(255, 255, 255, 0.7);
  color: #fff;
  font-weight: 600;
}

.hero-actions .btn-outline-light:hover {
  background: #fff;
  color: var(--phanda-green-dark);
}

/* Navegação secundária */
.hero-quicklinks {
  margin-top: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;
}

.quicklink {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.9rem;
  font-weight: 500;
  transition: color 0.2s ease;
}

.quicklink:hover {
  color: #fff;
}

.quicklink i {
  font-size: 0.85rem;
}

.quicklink-divider {
  width: 1px;
  height: 14px;
  background: rgba(255, 255, 255, 0.3);
}

/* Ornamento */
.hero-wave {
  position: absolute;
  bottom: -1px;
  left: 0;
  right: 0;
  height: 80px;
  background: #fff;
  clip-path: ellipse(70% 100% at 50% 100%);
}

@media (max-width: 576px) {
  .hero-section {
    min-height: 80vh;
    padding-top: 100px;
  }
  .hero-actions {
    flex-direction: column;
    align-items: stretch;
  }
  .hero-actions .btn {
    width: 100%;
    justify-content: center;
  }
  .hero-quicklinks {
    gap: 12px;
  }
}
</style>
