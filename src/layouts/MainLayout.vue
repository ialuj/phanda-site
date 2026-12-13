<template>
  <div class="page-container">
    <MenuBar />
    <Header />
    <IncubationStrip />
    <AboutUs />
    <SectorsSection />
    <PortfolioSection />
    <PartnershipBanner />
    <ContactForm />
    <Footer />
    <WhatsAppButton />
  </div>
</template>

<script setup>
import MenuBar from "@/components/MenuBar.vue";
import Header from "@/components/Header.vue";
import IncubationStrip from "@/components/IncubationStrip.vue";
import AboutUs from "@/components/AboutUs.vue";
import SectorsSection from "@/components/SectorsSection.vue";
import PortfolioSection from "@/components/PortfolioSection.vue";
import PartnershipBanner from "@/components/PartnershipBanner.vue";
import ContactForm from "@/components/ContactForm.vue";
import Footer from "@/components/Footer.vue";
import WhatsAppButton from "@/components/WhatsAppButton.vue";
</script>

<style scoped>
.page-container {
  overflow-x: hidden;
}
</style>
