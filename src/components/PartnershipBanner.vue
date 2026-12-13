<template>
  <section class="partnership-banner" data-aos="fade-up">
    <div class="container">
      <div class="partnership-content">
        <div class="partnership-icon">
          <i class="bi bi-hand-thumbs-up-fill"></i>
        </div>
        <div class="partnership-text">
          <h3 class="partnership-title">{{ $t("partnership.title") }}</h3>
          <p class="partnership-desc">{{ $t("partnership.description") }}</p>
        </div>
        <a href="#contacto" class="btn btn-gold">
          {{ $t("partnership.cta") }}
          <i class="bi bi-arrow-right ms-2"></i>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.partnership-banner {
  background: linear-gradient(
    135deg,
    var(--phanda-green),
    var(--phanda-green-dark)
  );
  color: #fff;
  padding: 48px 0;
}

.partnership-content {
  display: flex;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
}

.partnership-icon {
  width: 64px;
  height: 64px;
  flex-shrink: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.15);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.6rem;
  color: var(--phanda-gold-light);
}

.partnership-text {
  flex: 1;
  min-width: 240px;
}

.partnership-title {
  color: #fff;
  font-size: 1.2rem;
  margin-bottom: 6px;
}

.partnership-desc {
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.92rem;
  margin: 0;
}

@media (max-width: 767px) {
  .partnership-content {
    flex-direction: column;
    text-align: center;
  }
}
</style>
