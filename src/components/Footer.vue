<template>
  <footer class="footer">
    <div class="container">
      <div class="row g-4">
        <!-- Marca -->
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

        <!-- Navegação -->
        <div class="col-lg-2 col-6">
          <h6 class="footer-heading">{{ $t("footerLinksTitle") }}</h6>
          <ul class="footer-links">
            <li>
              <RouterLink to="/">{{ $t("home") }}</RouterLink>
            </li>
            <li>
              <RouterLink to="/sobre">{{ $t("about") }}</RouterLink>
            </li>
            <li>
              <RouterLink to="/portfolio">{{
                $t("portfolioMenuLabel")
              }}</RouterLink>
            </li>
            <li><RouterLink to="/faq">FAQ</RouterLink></li>
          </ul>
        </div>

        <!-- Sectores -->
        <div class="col-lg-2 col-6">
          <h6 class="footer-heading">{{ $t("footerServicesTitle") }}</h6>
          <ul class="footer-links">
            <li>
              <RouterLink to="/#sectores">{{
                $t("sectors.health.title")
              }}</RouterLink>
            </li>
            <li>
              <RouterLink to="/#sectores">{{
                $t("sectors.education.title")
              }}</RouterLink>
            </li>
            <li>
              <RouterLink to="/#sectores">{{
                $t("sectors.industry.title")
              }}</RouterLink>
            </li>
            <li>
              <RouterLink to="/#sectores">{{
                $t("sectors.business.title")
              }}</RouterLink>
            </li>
          </ul>
        </div>

        <!-- Contacto -->
        <div class="col-lg-4">
          <h6 class="footer-heading">{{ $t("footerContactTitle") }}</h6>
          <ul class="footer-contact">
            <li>
              <i class="bi bi-geo-alt-fill"></i>
              <span>{{ $t("contactInfo.address") }}</span>
            </li>
            <li>
              <i class="bi bi-envelope-fill"></i>
              <a href="mailto:contato@phandatechsolutions.com">
                contato@phandatechsolutions.com
              </a>
            </li>
            <li>
              <i class="bi bi-telephone-fill"></i>
              <a href="tel:+258847097334">+258 85 93 88 333</a>
            </li>
            <li>
              <i class="fab fa-whatsapp"></i>
              <a
                href="https://wa.me/258847097334?text=Ol%C3%A1%20Phanda%20Tech%20Solutions!"
                target="_blank"
                rel="noopener"
              >
                +258 85 93 88 333
              </a>
            </li>
            <li>
              <i class="bi bi-clock-fill"></i>
              <span>{{ $t("contactInfo.hours") }}</span>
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

      <!-- Legal -->
      <div class="footer-bottom">
        <p class="mb-0">&copy; {{ currentYear }} {{ $t("copyRight") }}</p>
        <div class="footer-legal-links">
          <RouterLink to="/privacidade">{{ $t("footerPrivacy") }}</RouterLink>
          <span class="divider">·</span>
          <RouterLink to="/termos">{{ $t("footerTerms") }}</RouterLink>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { RouterLink } from "vue-router";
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

/* Marca com três cores */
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
  align-items: flex-start;
  gap: 10px;
  line-height: 1.5;
}
.footer-contact i {
  color: var(--phanda-gold);
  margin-top: 3px;
  flex-shrink: 0;
}
.footer-contact a {
  color: rgba(255, 255, 255, 0.8);
  word-break: break-word;
}
.footer-contact a:hover {
  color: var(--phanda-gold);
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
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.5);
}

.footer-legal-links {
  display: flex;
  align-items: center;
  gap: 8px;
}
.footer-legal-links a {
  color: rgba(255, 255, 255, 0.6);
}
.footer-legal-links a:hover {
  color: var(--phanda-gold);
}
.footer-legal-links .divider {
  color: rgba(255, 255, 255, 0.3);
}
</style>
