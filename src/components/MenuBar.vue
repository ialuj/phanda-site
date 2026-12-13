<template>
  <nav
    class="navbar navbar-expand-lg position-fixed w-100 phanda-navbar"
    :class="{ scrolled: isScrolled }"
    style="top: 0; z-index: 1050"
  >
    <div class="container">
      <a class="navbar-brand d-flex align-items-center" href="#inicio">
        <img
          src="../assets/logo.png"
          alt="Phanda Tech Solutions"
          width="52"
          height="52"
          class="me-2 brand-logo"
        />
        <span class="brand-text">
          <span class="brand-phanda">Phanda</span>
          <span class="brand-tech">Tech</span>
          <span class="brand-solutions">Solutions</span>
        </span>
      </a>

      <button
        class="navbar-toggler border-0"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Alternar navegação"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse justify-content-end" id="navbarNav">
        <ul class="navbar-nav align-items-lg-center gap-lg-1">
          <li class="nav-item">
            <RouterLink class="nav-link" to="/">{{ $t("home") }}</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink class="nav-link" to="/sobre">{{
              $t("about")
            }}</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink class="nav-link" to="/#sectores">{{
              $t("sectorsMenuLabel")
            }}</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink class="nav-link" to="/portfolio">{{
              $t("portfolioMenuLabel")
            }}</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink class="nav-link" to="/faq">FAQ</RouterLink>
          </li>
          <li class="nav-item">
            <RouterLink class="nav-link" to="/#contacto">{{
              $t("contact")
            }}</RouterLink>
          </li>

          <!-- Idiomas -->
          <li class="nav-item dropdown ms-lg-2">
            <a
              class="nav-link dropdown-toggle"
              href="#"
              role="button"
              data-bs-toggle="dropdown"
            >
              {{ currentLanguage.toUpperCase() }}
            </a>
            <ul class="dropdown-menu dropdown-menu-end shadow-sm border-0">
              <li>
                <a class="dropdown-item" @click="changeLanguage('pt')"
                  >Português</a
                >
              </li>
              <li>
                <a class="dropdown-item" @click="changeLanguage('en')"
                  >English</a
                >
              </li>
              <li>
                <a class="dropdown-item" @click="changeLanguage('es')"
                  >Español</a
                >
              </li>
              <li>
                <a class="dropdown-item" @click="changeLanguage('fr')"
                  >Français</a
                >
              </li>
            </ul>
          </li>

          <li class="nav-item ms-lg-3">
            <RouterLink to="/#contacto" class="btn btn-phanda btn-sm px-3">
              {{ $t("contactCta") }}
            </RouterLink>
          </li>

          <li class="nav-item d-flex align-items-center ms-lg-3 social-links">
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
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useI18n } from "vue-i18n";
import { ref, onMounted, onUnmounted } from "vue";
import { RouterLink } from "vue-router";

const { locale } = useI18n();
const currentLanguage = ref(locale.value);
const isScrolled = ref(false);

const changeLanguage = (lang) => {
  locale.value = lang;
  currentLanguage.value = lang;
};

const handleScroll = () => {
  isScrolled.value = window.scrollY > 40;
};

onMounted(() => window.addEventListener("scroll", handleScroll));
onUnmounted(() => window.removeEventListener("scroll", handleScroll));
</script>

<style scoped>
.phanda-navbar {
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  transition: all 0.3s ease;
  padding: 16px 0;
  border-bottom: 1px solid transparent;
}

.phanda-navbar.scrolled {
  padding: 8px 0;
  background: rgba(255, 255, 255, 0.96);
  border-bottom: 1px solid var(--phanda-border);
  box-shadow: var(--shadow-sm);
}

.brand-logo {
  border-radius: 50%;
  object-fit: cover;
}

.brand-text {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.15rem;
  letter-spacing: -0.02em;
  line-height: 1.1;
  display: inline-flex;
  flex-wrap: wrap;
  gap: 0 6px;
}

.brand-phanda {
  color: var(--phanda-ink);
}

.brand-tech {
  color: var(--phanda-gold);
}

.brand-solutions {
  color: var(--phanda-green);
}

.brand-accent {
  color: var(--phanda-gold);
}

.nav-link {
  color: var(--phanda-ink) !important;
  font-weight: 500;
  font-size: 0.95rem;
  padding: 8px 14px !important;
  border-radius: var(--radius-sm);
  transition: all 0.2s ease;
}

.nav-link:hover {
  color: var(--phanda-green) !important;
  background: rgba(4, 77, 40, 0.06);
}

.social-links a {
  color: var(--phanda-slate);
  margin-left: 12px;
  font-size: 1rem;
  transition: color 0.2s;
}

.social-links a:hover {
  color: var(--phanda-green);
}

.navbar-toggler {
  padding: 4px 8px;
}

.navbar-toggler-icon {
  background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3e%3cpath stroke='%23044d28' stroke-linecap='round' stroke-miterlimit='10' stroke-width='2.5' d='M4 7h22M4 15h22M4 23h22'/%3e%3c/svg%3e");
}

@media (max-width: 991px) {
  .phanda-navbar {
    background: rgba(255, 255, 255, 0.98);
  }
  .nav-link {
    padding: 10px 0 !important;
  }
}
</style>
