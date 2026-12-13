<template>
  <div class="incubation-strip">
    <div class="container text-center">
      <IncubationBadge />
    </div>
  </div>
</template>

<script setup>
import IncubationBadge from "@/components/IncubationBadge.vue";
</script>

<style scoped>
.incubation-strip {
  background: var(--phanda-surface);
  border-bottom: 1px solid var(--phanda-border);
  padding: 18px 0;
}
</style>
