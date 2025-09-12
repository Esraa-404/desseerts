<template>
  <div>
    <!-- <Navbar /> -->
    <router-view />   <!-- هنا هيتعرض Home أو ConfirmOrder -->
    <!-- <Footer /> -->
  </div>
</template>

<script setup>
import Navbar from './components/layout/Navbar.vue'
import Footer from './components/layout/Footer.vue'
</script>


<style scoped></style>
