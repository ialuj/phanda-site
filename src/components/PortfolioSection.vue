<template>
  <section id="portfolio" class="section portfolio-section">
    <div class="container">
      <!-- Cabeçalho -->
      <div class="text-center">
        <span class="eyebrow" data-aos="fade-up">{{
          $t("portfolioEyebrow")
        }}</span>
        <h2 class="section-title" data-aos="fade-up" data-aos-delay="100">
          {{ $t("portfolioTitle") }}
        </h2>
        <p class="section-subtitle" data-aos="fade-up" data-aos-delay="200">
          {{ $t("portfolioIntro") }}
        </p>

        <!-- Badge "em construção" -->
        <div class="draft-badge" data-aos="fade-up" data-aos-delay="300">
          <i class="bi bi-cone-striped"></i>
          {{ $t("portfolio.draftBadge") }}
        </div>
      </div>

      <!-- Filtros -->
      <div class="portfolio-filters text-center mb-5 mt-4" data-aos="fade-up">
        <button
          v-for="filter in filters"
          :key="filter"
          class="filter-btn"
          :class="{ active: activeFilter === filter }"
          @click="activeFilter = filter"
        >
          {{ $t(`portfolio.filters.${filter}`) }}
        </button>
      </div>

      <!-- Grelha de projetos -->
      <div class="row g-4">
        <div
          class="col-md-6 col-lg-3"
          v-for="projeto in projetosFiltrados"
          :key="projeto.id"
          data-aos="fade-up"
        >
          <article class="project-card">
            <div class="project-image" :class="`bg-${projeto.sector}`">
              <i :class="projeto.icone"></i>
              <span class="status-badge" :class="projeto.estado">
                {{ $t(`portfolio.status.${projeto.estado}`) }}
              </span>
            </div>

            <div class="project-body">
              <span class="project-sector">
                {{ $t(`sectors.${projeto.sector}.title`) }}
              </span>
              <h3 class="project-title">{{ $t(projeto.tituloKey) }}</h3>
              <p class="project-resumo">{{ $t(projeto.resumoKey) }}</p>

              <!-- NOVO: link para o produto, se existir -->
              <div v-if="projeto.link" class="project-link-wrapper">
                <a
                  :href="projeto.link"
                  target="_blank"
                  rel="noopener"
                  class="project-link"
                >
                  {{ $t("portfolio.visitProduct") }}
                  <i class="bi bi-box-arrow-up-right"></i>
                </a>
              </div>

              <!-- Estado: caso de estudo pendente (só se não houver link) -->
              <div v-else class="project-footer">
                <span class="case-pending">
                  <i class="bi bi-hourglass-split"></i>
                  {{ $t("portfolio.caseInPreparation") }}
                </span>
              </div>
            </div>
          </article>
        </div>
      </div>

      <!-- Bloco "Porque ainda não há casos finais?" -->
      <div class="why-no-cases mt-5" data-aos="fade-up">
        <div class="why-content">
          <div class="why-icon">
            <i class="bi bi-award-fill"></i>
          </div>
          <div>
            <h3 class="why-title">{{ $t("portfolio.whyNoCasesTitle") }}</h3>
            <p class="why-text">{{ $t("portfolio.whyNoCasesText") }}</p>
          </div>
        </div>
      </div>

      <!-- CTA "Seja um dos primeiros casos" -->
      <div class="portfolio-cta text-center mt-5" data-aos="fade-up">
        <h3 class="cta-title">{{ $t("portfolio.ctaTitle") }}</h3>
        <p class="cta-text">{{ $t("portfolio.ctaText") }}</p>
        <a href="#contacto" class="btn btn-gold">
          {{ $t("portfolio.ctaButton") }}
          <i class="bi bi-arrow-right ms-2"></i>
        </a>
      </div>

      <!-- Nota de rodapé -->
      <p class="portfolio-footnote text-center mt-4" data-aos="fade-up">
        <em>{{ $t("portfolio.footnote") }}</em>
      </p>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from "vue";

const activeFilter = ref("all");
const filters = ["all", "health", "education", "industry", "business"];

/**
 * Projetos placeholder — em diferentes fases de desenvolvimento.
 * Quando existirem projetos reais, substituir estes registos
 * (idealmente carregados de uma API ou CMS).
 */
const projetos = ref([
  {
    id: 1,
    sector: "business",
    estado: "producao",
    icone: "bi bi-shield-check",
    tituloKey: "portfolio.projects.risk.title",
    resumoKey: "portfolio.projects.risk.resumo",
    link: "https://phandarisco.phandatechsolutions.com",
  },
  {
    id: 2,
    sector: "education",
    estado: "producao", //
    icone: "bi bi-mortarboard-fill",
    tituloKey: "portfolio.projects.education.title",
    resumoKey: "portfolio.projects.education.resumo",
    link: "https://phandaedu.phandatechsolutions.com",
  },
  {
    id: 3,
    sector: "business",
    estado: "producao",
    icone: "bi bi-bar-chart-fill",
    tituloKey: "portfolio.projects.data.title",
    resumoKey: "portfolio.projects.data.resumo",
    link: "https://dadosclaros.phandatechsolutions.com",
  },
  {
    id: 4,
    sector: "health",
    estado: "desenvolvimento",
    icone: "bi bi-heart-pulse-fill",
    tituloKey: "portfolio.projects.health.title",
    resumoKey: "portfolio.projects.health.resumo",
  },
  {
    id: 5,
    sector: "industry",
    estado: "desenvolvimento",
    icone: "bi bi-gear-wide-connected",
    tituloKey: "portfolio.projects.industry.title",
    resumoKey: "portfolio.projects.industry.resumo",
  },
  {
    id: 6,
    sector: "business",
    estado: "desenvolvimento",
    icone: "bi bi-briefcase-fill",
    tituloKey: "portfolio.projects.business.title",
    resumoKey: "portfolio.projects.business.resumo",
  },
]);

const projetosFiltrados = computed(() => {
  if (activeFilter.value === "all") return projetos.value;
  return projetos.value.filter((p) => p.sector === activeFilter.value);
});
</script>

<style scoped>
.portfolio-section {
  background: var(--phanda-surface);
}

/* Badge "em construção" */
.draft-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #fef3c7;
  color: #92400e;
  font-size: 0.85rem;
  font-weight: 600;
  padding: 8px 18px;
  border-radius: 999px;
  border: 1px solid #fde68a;
}

/* Filtros */
.portfolio-filters {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
}

.filter-btn {
  background: #fff;
  border: 1px solid var(--phanda-border);
  color: var(--phanda-slate);
  font-weight: 500;
  font-size: 0.9rem;
  padding: 8px 20px;
  border-radius: 999px;
  transition: all 0.2s ease;
}

.filter-btn:hover {
  border-color: var(--phanda-green);
  color: var(--phanda-green);
}

.filter-btn.active {
  background: var(--phanda-green);
  border-color: var(--phanda-green);
  color: #fff;
}

/* Cards de projeto */
.project-card {
  background: #fff;
  border-radius: var(--radius-md);
  overflow: hidden;
  border: 1px solid var(--phanda-border);
  transition: all 0.3s ease;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.project-card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-6px);
}

.project-image {
  position: relative;
  height: 160px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.9);
  font-size: 3rem;
}

.project-image.bg-health {
  background: linear-gradient(135deg, #e11d48, #be123c);
}

.project-image.bg-education {
  background: linear-gradient(
    135deg,
    var(--phanda-green),
    var(--phanda-green-dark)
  );
}

.project-image.bg-industry {
  background: linear-gradient(135deg, #475569, #1e293b);
}

.project-image.bg-business {
  background: linear-gradient(135deg, var(--phanda-gold), #a67c00);
}

.status-badge {
  position: absolute;
  top: 14px;
  right: 14px;
  font-size: 0.72rem;
  font-weight: 700;
  padding: 5px 12px;
  border-radius: 999px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.status-badge.desenvolvimento {
  background: #fef3c7;
  color: #92400e;
}

.status-badge.piloto {
  background: #dbeafe;
  color: #1e40af;
}

.status-badge.producao {
  background: #dcfce7;
  color: #166534;
}

.project-body {
  padding: 22px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.project-sector {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--phanda-green);
  margin-bottom: 8px;
}

.project-title {
  font-size: 1.05rem;
  margin-bottom: 10px;
  font-weight: 700;
  line-height: 1.3;
}

.project-resumo {
  font-size: 0.88rem;
  color: var(--phanda-slate);
  line-height: 1.55;
  margin-bottom: 16px;
}

/* NOVO: link para o produto */
.project-link-wrapper {
  margin-top: auto;
  padding-top: 12px;
}

.project-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--phanda-green);
  text-decoration: none;
  transition: gap 0.2s ease, color 0.2s ease;
}

.project-link:hover {
  gap: 10px;
  color: var(--phanda-green-light);
}

.project-link i {
  font-size: 0.8rem;
}

/* Estado: caso de estudo pendente */
.project-footer {
  margin-top: auto;
}

.case-pending {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--phanda-muted);
  background: var(--phanda-surface);
  padding: 6px 12px;
  border-radius: var(--radius-sm);
}

/* Bloco "porque ainda não há casos" */
.why-no-cases {
  background: #fff;
  border: 1px solid var(--phanda-border);
  border-left: 4px solid var(--phanda-gold);
  border-radius: var(--radius-md);
  padding: 32px;
}

.why-content {
  display: flex;
  align-items: flex-start;
  gap: 24px;
}

.why-icon {
  width: 52px;
  height: 52px;
  flex-shrink: 0;
  border-radius: 50%;
  background: rgba(196, 155, 15, 0.15);
  color: var(--phanda-gold);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.4rem;
}

.why-title {
  font-size: 1.2rem;
  margin-bottom: 8px;
}

.why-text {
  font-size: 0.95rem;
  color: var(--phanda-slate);
  margin: 0;
  line-height: 1.6;
}

/* CTA */
.portfolio-cta {
  background: #fff;
  border-radius: var(--radius-lg);
  padding: 48px 32px;
  border: 1px solid var(--phanda-border);
  max-width: 720px;
  margin-left: auto;
  margin-right: auto;
}

.cta-title {
  font-size: 1.4rem;
  margin-bottom: 12px;
}

.cta-text {
  color: var(--phanda-slate);
  margin-bottom: 24px;
  max-width: 540px;
  margin-left: auto;
  margin-right: auto;
}

/* Nota de rodapé */
.portfolio-footnote {
  font-size: 0.8rem;
  color: var(--phanda-muted);
  max-width: 640px;
  margin-left: auto;
  margin-right: auto;
}

@media (max-width: 767px) {
  .why-content {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
}
</style>
