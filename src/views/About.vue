<template>
  <div class="ab-page bg-[#0c0619] min-h-screen text-white flex flex-col overflow-x-hidden">
     <!-- About Page Sections -->
     <main class="flex-grow">
        <WhoIAm />
     </main>
     
     <!-- Master Footer -->
     <Footer />
  </div>
</template>

<script>
import WhoIAm from '../components/WhoIAm.vue'
import Footer from '../components/Footer.vue'

export default {
  name: 'About',
  components: {
    WhoIAm,
    Footer
  }
}
</script>
