<template>
  <section id="servicos" class="section bg-phanda-surface">
    <div class="container">
      <div class="text-center">
        <span class="eyebrow" data-aos="fade-up">{{
          $t("servicesEyebrow")
        }}</span>
        <h2 class="section-title" data-aos="fade-up" data-aos-delay="100">
          {{ $t("serviceSectionTitle") }}
        </h2>
        <p class="section-subtitle" data-aos="fade-up" data-aos-delay="200">
          {{ $t("servicesSubtitle") }}
        </p>
      </div>

      <div class="scroll-wrapper position-relative" data-aos="fade-up">
        <button
          class="scroll-btn left"
          @click="scroll('left')"
          aria-label="Anterior"
        >
          <i class="bi bi-chevron-left"></i>
        </button>

        <div class="scroll-container" ref="scrollContainer">
          <div
            class="service-item"
            v-for="(servico, index) in servicos"
            :key="index"
          >
            <div class="service-card-modern">
              <div class="service-icon-modern">
                <i :class="servico.icone"></i>
              </div>
              <h5 class="service-title-modern">
                {{ $t(`services.${servico.key}.title`) }}
              </h5>
              <p class="service-desc-modern">
                {{ $t(`services.${servico.key}.description`) }}
              </p>
            </div>
          </div>
        </div>

        <button
          class="scroll-btn right"
          @click="scroll('right')"
          aria-label="Próximo"
        >
          <i class="bi bi-chevron-right"></i>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";

const scrollContainer = ref(null);

const scroll = (direction) => {
  const container = scrollContainer.value;
  const scrollAmount = 320;
  container.scrollBy({
    left: direction === "left" ? -scrollAmount : scrollAmount,
    behavior: "smooth",
  });
};

const servicos = [
  { key: "web", icone: "bi bi-code-slash" },
  { key: "mobile", icone: "bi bi-phone" },
  { key: "custom", icone: "bi bi-gear-fill" },
  { key: "consulting", icone: "bi bi-lightbulb-fill" },
  { key: "training", icone: "bi bi-easel-fill" },
  { key: "network", icone: "bi bi-hdd-network-fill" },
  { key: "hosting", icone: "bi bi-server" },
  { key: "hardware", icone: "bi bi-laptop" },
];
</script>

<style scoped>
.service-card-modern {
  background: #fff;
  border: 1px solid var(--phanda-border);
  border-radius: var(--radius-md);
  padding: 32px 24px;
  height: 100%;
  transition: all 0.3s ease;
}

.service-card-modern:hover {
  border-color: var(--phanda-green);
  box-shadow: var(--shadow-lg);
  transform: translateY(-6px);
}

.service-icon-modern {
  width: 56px;
  height: 56px;
  border-radius: var(--radius-md);
  background: rgba(4, 77, 40, 0.08);
  color: var(--phanda-green);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.6rem;
  margin-bottom: 20px;
  transition: all 0.3s ease;
}

.service-card-modern:hover .service-icon-modern {
  background: var(--phanda-green);
  color: #fff;
}

.service-title-modern {
  font-size: 1.05rem;
  font-weight: 700;
  margin-bottom: 10px;
}

.service-desc-modern {
  font-size: 0.9rem;
  color: var(--phanda-slate);
  line-height: 1.6;
  margin: 0;
}
</style>
