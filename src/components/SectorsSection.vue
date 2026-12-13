<template>
  <section id="sectores" class="section bg-white">
    <div class="container">
      <!-- Cabeçalho -->
      <div class="text-center">
        <span class="eyebrow" data-aos="fade-up">{{
          $t("sectorsEyebrow")
        }}</span>
        <h2 class="section-title" data-aos="fade-up" data-aos-delay="100">
          {{ $t("sectorsTitle") }}
        </h2>
        <p class="section-subtitle" data-aos="fade-up" data-aos-delay="200">
          {{ $t("sectorsIntro") }}
        </p>
      </div>

      <!-- Cards de sector -->
      <div class="row g-4">
        <div
          class="col-md-6 col-lg-3"
          v-for="(sector, index) in sectors"
          :key="sector.key"
          data-aos="fade-up"
          :data-aos-delay="100 * index"
        >
          <div class="sector-card">
            <div class="sector-icon">
              <i :class="sector.icon"></i>
            </div>
            <h3 class="sector-title">
              {{ $t(`sectors.${sector.key}.title`) }}
            </h3>
            <p class="sector-tagline">
              {{ $t(`sectors.${sector.key}.tagline`) }}
            </p>
            <p class="sector-description">
              {{ $t(`sectors.${sector.key}.description`) }}
            </p>

            <ul class="sector-bullets">
              <li v-for="(bullet, i) in sector.bullets" :key="i">
                <i class="bi bi-check-circle-fill"></i>
                <span>{{ $t(`sectors.${sector.key}.bullets.${bullet}`) }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Bloco "Outros Sectores" -->
      <div class="other-sectors mt-5" data-aos="fade-up">
        <div class="other-sectors-content">
          <div class="other-sectors-icon">
            <i class="bi bi-globe2"></i>
          </div>
          <div>
            <h3 class="other-sectors-title">{{ $t("sectors.other.title") }}</h3>
            <p class="other-sectors-tagline">
              {{ $t("sectors.other.tagline") }}
            </p>
            <p class="other-sectors-description">
              {{ $t("sectors.other.description") }}
            </p>
          </div>
        </div>
      </div>

      <!-- Bloco de encerramento transversal -->
      <div class="sectors-closing mt-5" data-aos="fade-up">
        <h3 class="closing-title">{{ $t("sectorsClosingTitle") }}</h3>
        <p class="closing-text">{{ $t("sectorsClosingText") }}</p>
        <a href="#contacto" class="btn btn-gold">
          {{ $t("sectorsClosingCta") }}
          <i class="bi bi-arrow-right ms-2"></i>
        </a>
      </div>

      <!-- "Como entregamos" — capacidades técnicas -->
      <div class="capabilities mt-5 pt-5" data-aos="fade-up">
        <p class="capabilities-label">{{ $t("capabilitiesLabel") }}</p>
        <div class="capabilities-tags">
          <span v-for="cap in capabilities" :key="cap" class="cap-tag">{{
            cap
          }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const sectors = [
  {
    key: "health",
    icon: "bi bi-heart-pulse-fill",
    bullets: ["processes", "costs", "patient"],
  },
  {
    key: "education",
    icon: "bi bi-mortarboard-fill",
    bullets: ["management", "communication", "tracking"],
  },
  {
    key: "industry",
    icon: "bi bi-gear-wide-connected",
    bullets: ["control", "monitoring", "integration"],
  },
  {
    key: "business",
    icon: "bi bi-briefcase-fill",
    bullets: ["visibility", "api", "infrastructure"],
  },
];

const capabilities = [
  "Web & Mobile",
  "Sistemas à Medida",
  "Consultoria TI",
  "Infraestrutura",
  "Hospedagem",
  "Formação TIC",
  "Equipamentos",
];
</script>

<style scoped>
.sector-card {
  background: #fff;
  border: 1px solid var(--phanda-border);
  border-radius: var(--radius-md);
  padding: 32px 28px;
  height: 100%;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
}

.sector-card:hover {
  border-color: var(--phanda-green);
  box-shadow: var(--shadow-lg);
  transform: translateY(-6px);
}

.sector-icon {
  width: 60px;
  height: 60px;
  margin-bottom: 20px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(4, 77, 40, 0.08);
  color: var(--phanda-green);
  font-size: 1.6rem;
  transition: all 0.3s ease;
}

.sector-card:hover .sector-icon {
  background: var(--phanda-green);
  color: #fff;
}

.sector-title {
  font-size: 1.2rem;
  margin-bottom: 6px;
  font-weight: 700;
}

.sector-tagline {
  font-size: 0.88rem;
  font-style: italic;
  color: var(--phanda-gold);
  font-weight: 600;
  margin-bottom: 12px;
}

.sector-description {
  font-size: 0.9rem;
  color: var(--phanda-slate);
  line-height: 1.6;
  margin-bottom: 16px;
}

.sector-bullets {
  margin-top: auto;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sector-bullets li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 0.85rem;
  color: var(--phanda-ink);
  line-height: 1.4;
}

.sector-bullets i {
  color: var(--phanda-green);
  font-size: 0.85rem;
  margin-top: 2px;
  flex-shrink: 0;
}

/* Outros sectores */
.other-sectors {
  background: var(--phanda-surface);
  border: 1px solid var(--phanda-border);
  border-radius: var(--radius-lg);
  padding: 32px;
}

.other-sectors-content {
  display: flex;
  align-items: flex-start;
  gap: 24px;
}

.other-sectors-icon {
  width: 56px;
  height: 56px;
  flex-shrink: 0;
  border-radius: var(--radius-md);
  background: var(--phanda-green);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
}

.other-sectors-title {
  font-size: 1.15rem;
  margin-bottom: 6px;
}

.other-sectors-tagline {
  font-size: 0.9rem;
  font-style: italic;
  color: var(--phanda-gold);
  font-weight: 600;
  margin-bottom: 10px;
}

.other-sectors-description {
  font-size: 0.92rem;
  color: var(--phanda-slate);
  margin: 0;
  line-height: 1.6;
}

/* Encerramento */
.sectors-closing {
  text-align: center;
  background: linear-gradient(
    135deg,
    var(--phanda-green),
    var(--phanda-green-dark)
  );
  border-radius: var(--radius-lg);
  padding: 48px 32px;
  color: #fff;
}

.closing-title {
  color: #fff;
  font-size: 1.5rem;
  margin-bottom: 12px;
}

.closing-text {
  color: rgba(255, 255, 255, 0.85);
  max-width: 620px;
  margin: 0 auto 24px;
  font-size: 1rem;
}

/* Capacidades */
.capabilities {
  border-top: 1px solid var(--phanda-border);
}

.capabilities-label {
  text-align: center;
  font-size: 0.85rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--phanda-muted);
  margin-bottom: 20px;
}

.capabilities-tags {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
}

.cap-tag {
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--phanda-slate);
  background: var(--phanda-surface);
  border: 1px solid var(--phanda-border);
  padding: 6px 14px;
  border-radius: 999px;
}

@media (max-width: 767px) {
  .other-sectors-content {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
}
</style>
