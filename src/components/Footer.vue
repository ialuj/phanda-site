<template>
  <footer class="footer">
    <div class="container">
      <div class="row g-4">
        <div class="col-lg-4">
          <div class="d-flex align-items-center mb-3">
            <img
              src="../assets/logo.png"
              alt="Phanda Tech Solutions"
              width="48"
              height="48"
              class="me-2 footer-logo"
            />
            <span class="footer-brand">
              <span class="footer-phanda">Phanda</span>
              <span class="footer-tech">Tech</span>
              <span class="footer-solutions">Solutions</span>
            </span>
          </div>
          <p class="footer-desc">{{ $t("footerDescription") }}</p>
        </div>

        <div class="col-lg-2 col-6">
          <h6 class="footer-heading">{{ $t("footerLinksTitle") }}</h6>
          <ul class="footer-links">
            <li>
              <a href="#inicio">{{ $t("home") }}</a>
            </li>
            <li>
              <a href="#sobre">{{ $t("about") }}</a>
            </li>
            <li>
              <a href="#sectores">{{ $t("sectorsMenuLabel") }}</a>
            </li>
            <li>
              <a href="#portfolio">{{ $t("portfolioMenuLabel") }}</a>
            </li>
          </ul>
        </div>

        <div class="col-lg-2 col-6">
          <h6 class="footer-heading">{{ $t("footerServicesTitle") }}</h6>
          <ul class="footer-links">
            <li>
              <a href="#sectores">{{ $t("sectors.education.title") }}</a>
            </li>
            <li>
              <a href="#sectores">{{ $t("sectors.health.title") }}</a>
            </li>
            <li>
              <a href="#sectores">{{ $t("sectors.industry.title") }}</a>
            </li>
            <li>
              <a href="#sectores">{{ $t("sectors.business.title") }}</a>
            </li>
          </ul>
        </div>

        <div class="col-lg-4">
          <h6 class="footer-heading">{{ $t("footerContactTitle") }}</h6>
          <ul class="footer-contact">
            <li>
              <i class="bi bi-envelope-fill"></i>
              <a href="mailto:contato@phandatechsolutions.com">
                contato@phandatechsolutions.com
              </a>
            </li>
            <li>
              <i class="bi bi-globe"></i>
              <span>phandatechsolutions.com</span>
            </li>
          </ul>

          <div class="footer-social">
            <a
              href="https://www.linkedin.com/company/phanda-tech-solutions"
              target="_blank"
              rel="noopener"
              aria-label="LinkedIn"
            >
              <i class="fab fa-linkedin"></i>
            </a>
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener"
              aria-label="Facebook"
            >
              <i class="fab fa-facebook"></i>
            </a>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener"
              aria-label="Instagram"
            >
              <i class="fab fa-instagram"></i>
            </a>
            <a
              href="https://www.twitter.com"
              target="_blank"
              rel="noopener"
              aria-label="Twitter"
            >
              <i class="fab fa-twitter"></i>
            </a>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p class="mb-0">&copy; {{ currentYear }} {{ $t("copyRight") }}</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
const currentYear = new Date().getFullYear();
</script>

<style scoped>
.footer {
  background: var(--phanda-green-dark);
  color: rgba(255, 255, 255, 0.75);
  padding: 64px 0 0;
}

.footer-logo {
  border-radius: 50%;
  object-fit: cover;
}

.footer-brand {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.15rem;
  letter-spacing: -0.02em;
  line-height: 1.1;
  display: inline-flex;
  flex-wrap: wrap;
  gap: 0 6px;
}

.footer-phanda {
  color: var(--phanda-gold);
}

.footer-tech {
  color: var(--phanda-gold);
}

.footer-solutions {
  color: var(--phanda-gold);
}

.footer-accent {
  color: var(--phanda-gold);
}

.footer-desc {
  font-size: 0.9rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.65);
}

.footer-heading {
  font-family: var(--font-display);
  color: #fff;
  font-size: 0.95rem;
  margin-bottom: 16px;
}

.footer-links li,
.footer-contact li {
  margin-bottom: 10px;
  font-size: 0.9rem;
}

.footer-links a {
  color: rgba(255, 255, 255, 0.7);
}

.footer-links a:hover {
  color: var(--phanda-gold);
}

.footer-contact li {
  display: flex;
  align-items: center;
  gap: 8px;
}

.footer-contact i {
  color: var(--phanda-gold);
}

.footer-contact a {
  color: rgba(255, 255, 255, 0.8);
}

.footer-social {
  margin-top: 16px;
  display: flex;
  gap: 14px;
}

.footer-social a {
  color: rgba(255, 255, 255, 0.7);
  font-size: 1.1rem;
  transition: color 0.2s;
}

.footer-social a:hover {
  color: var(--phanda-gold);
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  margin-top: 48px;
  padding: 24px 0;
  text-align: center;
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.5);
}
</style>
