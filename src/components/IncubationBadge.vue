<template>
  <div class="incubation-badge" data-aos="fade-up">
    <i class="bi bi-patch-check-fill"></i>
    <span>{{ $t("incubation.text") }}</span>
  </div>
</template>

<style scoped>
.incubation-badge {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: rgba(196, 155, 15, 0.1);
  border: 1px solid rgba(196, 155, 15, 0.3);
  color: var(--phanda-green-dark);
  font-size: 0.88rem;
  font-weight: 600;
  padding: 10px 20px;
  border-radius: 999px;
}

.incubation-badge i {
  color: var(--phanda-gold);
  font-size: 1.1rem;
}
</style>
