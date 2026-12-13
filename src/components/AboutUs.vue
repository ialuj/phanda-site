<template>
  <section id="sobre" class="section bg-white">
    <div class="container">
      <div class="row align-items-center g-5">
        <div class="col-lg-6" data-aos="fade-right">
          <span class="eyebrow">{{ $t("aboutUsEyebrow") }}</span>
          <h2 class="section-title">{{ $t("aboutUsTitle") }}</h2>
          <p class="about-lead">{{ $t("aboutUsMessage") }}</p>
          <p class="about-text">{{ $t("aboutUsExtra") }}</p>

          <div class="about-stats row g-3 mt-4">
            <div class="col-6">
              <div class="stat">
                <span class="stat-number">4+</span>
                <span class="stat-label">{{ $t("aboutUsStat1") }}</span>
              </div>
            </div>
            <div class="col-6">
              <div class="stat">
                <span class="stat-number">100%</span>
                <span class="stat-label">{{ $t("aboutUsStat2") }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="col-lg-6" data-aos="fade-left">
          <div class="about-visual">
            <div class="visual-card visual-card-primary">
              <i class="bi bi-lightbulb-fill"></i>
              <span>{{ $t("aboutUsCard1") }}</span>
            </div>
            <div class="visual-card visual-card-gold">
              <i class="bi bi-people-fill"></i>
              <span>{{ $t("aboutUsCard2") }}</span>
            </div>
            <div class="visual-card visual-card-green">
              <i class="bi bi-rocket-takeoff-fill"></i>
              <span>{{ $t("aboutUsCard3") }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-lead {
  font-size: 1.15rem;
  color: var(--phanda-ink);
  margin-bottom: 16px;
}

.about-text {
  color: var(--phanda-slate);
  margin-bottom: 0;
}

.about-stats {
  border-top: 1px solid var(--phanda-border);
  padding-top: 24px;
}

.stat {
  display: flex;
  flex-direction: column;
}

.stat-number {
  font-family: var(--font-display);
  font-size: 2rem;
  font-weight: 800;
  color: var(--phanda-green);
  line-height: 1;
}

.stat-label {
  font-size: 0.85rem;
  color: var(--phanda-muted);
  margin-top: 4px;
}

.about-visual {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 1fr 1fr;
  gap: 16px;
  min-height: 380px;
}

.visual-card {
  border-radius: var(--radius-lg);
  padding: 28px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  color: #fff;
  font-weight: 600;
  transition: transform 0.3s ease;
}

.visual-card:hover {
  transform: translateY(-4px);
}

.visual-card i {
  font-size: 2rem;
  opacity: 0.9;
}

.visual-card span {
  font-size: 0.95rem;
}

.visual-card-primary {
  background: linear-gradient(
    135deg,
    var(--phanda-green),
    var(--phanda-green-dark)
  );
  grid-row: span 2;
}

.visual-card-gold {
  background: linear-gradient(
    135deg,
    var(--phanda-gold),
    var(--phanda-gold-light)
  );
  color: var(--phanda-ink);
}

.visual-card-green {
  background: var(--phanda-surface);
  color: var(--phanda-green);
  border: 1px solid var(--phanda-border);
}

@media (max-width: 991px) {
  .about-visual {
    min-height: 300px;
  }
}
</style>
