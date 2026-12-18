<template>
  <div class="page-wrapper">
    <MenuBar />
    <main class="page-content">
      <!-- Hero da página -->
      <section class="page-hero">
        <div class="container text-center">
          <span class="eyebrow">{{ $t("aboutPage.eyebrow") }}</span>
          <h1 class="page-title">{{ $t("aboutPage.title") }}</h1>
          <p class="page-subtitle">{{ $t("aboutPage.subtitle") }}</p>
        </div>
      </section>

      <!-- Missão / Visão / Valores -->
      <section class="section">
        <div class="container">
          <div class="row g-4">
            <div class="col-md-4" data-aos="fade-up">
              <div class="mvv-card">
                <i class="bi bi-bullseye"></i>
                <h3>{{ $t("aboutPage.missionTitle") }}</h3>
                <p>{{ $t("aboutPage.missionText") }}</p>
              </div>
            </div>
            <div class="col-md-4" data-aos="fade-up" data-aos-delay="100">
              <div class="mvv-card">
                <i class="bi bi-eye"></i>
                <h3>{{ $t("aboutPage.visionTitle") }}</h3>
                <p>{{ $t("aboutPage.visionText") }}</p>
              </div>
            </div>
            <div class="col-md-4" data-aos="fade-up" data-aos-delay="200">
              <div class="mvv-card">
                <i class="bi bi-heart"></i>
                <h3>{{ $t("aboutPage.valuesTitle") }}</h3>
                <p>{{ $t("aboutPage.valuesText") }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Incubação ONIT TechnoPlus / UNDP -->
      <section class="section-sm bg-phanda-surface">
        <div class="container text-center">
          <IncubationBadge />
        </div>
      </section>

      <!-- CEO / Diretor Geral -->
      <section class="section">
        <div class="container">
          <div class="row align-items-center g-5">
            <div class="col-lg-4" data-aos="fade-right">
              <div class="ceo-photo-wrapper">
                <img
                  src="../assets/ceo.jpg"
                  :alt="$t('aboutPage.ceoName')"
                  class="ceo-photo"
                />
                <div class="ceo-social">
                  <a
                    href="https://www.linkedin.com/in/jos%C3%A9-julai-ritsure-8b607873/"
                    target="_blank"
                    rel="noopener"
                    aria-label="LinkedIn do CEO"
                  >
                    <i class="fab fa-linkedin"></i>
                  </a>
                  <a
                    href="mailto:ritsu.julai.jose@gmail.com"
                    aria-label="Email do CEO"
                  >
                    <i class="bi bi-envelope-fill"></i>
                  </a>
                </div>
              </div>
            </div>

            <div class="col-lg-8" data-aos="fade-left">
              <span class="eyebrow">{{ $t("aboutPage.ceoEyebrow") }}</span>
              <h2 class="section-title">{{ $t("aboutPage.ceoName") }}</h2>
              <p class="ceo-role">{{ $t("aboutPage.ceoRole") }}</p>

              <p class="ceo-bio">{{ $t("aboutPage.ceoBio1") }}</p>
              <p class="ceo-bio">{{ $t("aboutPage.ceoBio2") }}</p>

              <div class="ceo-skills">
                <span v-for="skill in skills" :key="skill" class="skill-tag">{{
                  skill
                }}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Equipa -->
      <section class="section bg-phanda-surface">
        <div class="container text-center">
          <span class="eyebrow">{{ $t("aboutPage.teamEyebrow") }}</span>
          <h2 class="section-title">{{ $t("aboutPage.teamTitle") }}</h2>
          <p class="section-subtitle">{{ $t("aboutPage.teamSubtitle") }}</p>

          <!--<div class="row g-4 justify-content-center">
            <div
              v-for="member in team"
              :key="member.nameKey"
              class="col-md-4"
              data-aos="fade-up"
            >
              <div class="team-card">
                <div class="team-photo-placeholder">
                  <i class="bi bi-person-fill"></i>
                </div>
                <h4 class="team-name">{{ $t(member.nameKey) }}</h4>
                <p class="team-role">{{ $t(member.roleKey) }}</p>
              </div>
            </div>
          </div>-->
        </div>
      </section>

      <!-- Parcerias -->
      <PartnershipBanner />
    </main>
    <Footer />
    <WhatsAppButton />
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import MenuBar from "@/components/MenuBar.vue";
import Footer from "@/components/Footer.vue";
import WhatsAppButton from "@/components/WhatsAppButton.vue";
import PartnershipBanner from "@/components/PartnershipBanner.vue";
import IncubationBadge from "@/components/IncubationBadge.vue";
import AOS from "aos";

const skills = [
  "Java",
  "Spring Boot",
  "Micronaut",
  "Angular",
  "Vue.js",
  "React.js",
  "APIs RESTful",
  "Arquitetura de Microserviços",
  "Docker",
  "Google Cloud Platform",
  "Integração de Sistemas",
  "Análise de Sistemas",
  "Processos de Negócio",
];

const team = [
  {
    nameKey: "aboutPage.teamMember1Name",
    roleKey: "aboutPage.teamMember1Role",
  },
  {
    nameKey: "aboutPage.teamMember2Name",
    roleKey: "aboutPage.teamMember2Role",
  },
  {
    nameKey: "aboutPage.teamMember3Name",
    roleKey: "aboutPage.teamMember3Role",
  },
];

onMounted(() => AOS.refresh());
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

/* Missão / Visão / Valores */
.mvv-card {
  background: #fff;
  border: 1px solid var(--phanda-border);
  border-radius: var(--radius-md);
  padding: 32px;
  text-align: center;
  height: 100%;
  transition: all 0.3s ease;
}

.mvv-card:hover {
  border-color: var(--phanda-green);
  box-shadow: var(--shadow-lg);
  transform: translateY(-4px);
}

.mvv-card i {
  font-size: 2rem;
  color: var(--phanda-green);
  margin-bottom: 16px;
  display: block;
}

.mvv-card h3 {
  font-size: 1.15rem;
  margin-bottom: 12px;
}

.mvv-card p {
  color: var(--phanda-slate);
  font-size: 0.92rem;
  margin: 0;
}

/* CEO */
.ceo-photo-wrapper {
  position: relative;
}

.ceo-photo {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
}

.ceo-social {
  position: absolute;
  bottom: 16px;
  right: 16px;
  display: flex;
  gap: 10px;
}

.ceo-social a {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #fff;
  color: var(--phanda-green);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-md);
  font-size: 1rem;
}

.ceo-social a:hover {
  background: var(--phanda-green);
  color: #fff;
}

.ceo-role {
  color: var(--phanda-gold);
  font-weight: 600;
  font-size: 1rem;
  margin-bottom: 20px;
}

.ceo-bio {
  color: var(--phanda-slate);
  margin-bottom: 14px;
  line-height: 1.7;
}

.ceo-skills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 20px;
}

.skill-tag {
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--phanda-slate);
  background: var(--phanda-surface);
  border: 1px solid var(--phanda-border);
  padding: 5px 12px;
  border-radius: 999px;
}

/* Equipa */
.team-card {
  background: #fff;
  border: 1px solid var(--phanda-border);
  border-radius: var(--radius-md);
  padding: 32px 24px;
  text-align: center;
  transition: all 0.3s ease;
}

.team-card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-4px);
}

.team-photo-placeholder {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: var(--phanda-surface);
  border: 2px dashed var(--phanda-border);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
  font-size: 2.5rem;
  color: var(--phanda-muted);
}

.team-name {
  font-size: 1.05rem;
  margin-bottom: 4px;
}

.team-role {
  color: var(--phanda-slate);
  font-size: 0.9rem;
  margin: 0;
}
</style>
