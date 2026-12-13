<template>
  <a
    :href="whatsappUrl"
    class="whatsapp-float"
    target="_blank"
    rel="noopener"
    aria-label="Falar no WhatsApp"
  >
    <i class="fab fa-whatsapp"></i>
    <span class="whatsapp-tooltip">Fale connosco no WhatsApp</span>
  </a>
</template>

<script setup>
const phone = "258847097334"; // sem + nem espaços
const message = encodeURIComponent(
  "Olá Phanda Tech Solutions! Gostaria de saber mais sobre os vossos serviços."
);
const whatsappUrl = `https://wa.me/${phone}?text=${message}`;
</script>

<style scoped>
.whatsapp-float {
  position: fixed;
  bottom: 24px;
  right: 24px;
  width: 60px;
  height: 60px;
  background: #25d366;
  color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.9rem;
  box-shadow: 0 6px 20px rgba(37, 211, 102, 0.4);
  z-index: 999;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.whatsapp-float:hover {
  transform: scale(1.08);
  box-shadow: 0 8px 28px rgba(37, 211, 102, 0.55);
  color: #fff;
}

.whatsapp-tooltip {
  position: absolute;
  right: 72px;
  white-space: nowrap;
  background: var(--phanda-ink);
  color: #fff;
  font-size: 0.8rem;
  padding: 6px 12px;
  border-radius: var(--radius-sm);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.2s ease;
}

.whatsapp-float:hover .whatsapp-tooltip {
  opacity: 1;
}
</style>
