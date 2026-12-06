<template>
  <div class="bg-[#0B0410] min-h-screen font-sans text-white selection:bg-[#693B93] selection:text-white">
    <Navbar />
    <router-view v-slot="{ Component }">
      <transition name="page" mode="out-in">
        <keep-alive include="Home,About">
          <component :is="Component" />
        </keep-alive>
      </transition>
    </router-view>

    <a href="#" id="moveTop" class="fixed right-6 bottom-6 z-50 p-4 border border-[#693B93] bg-[#0B0410] shadow-[0_0_15px_-3px_rgba(105,59,147,0.6)] rounded-full text-[#a855f7] text-2xl hover:bg-[#693B93] hover:text-white transition-all duration-300 hidden">
      <i class="fa-solid fa-arrow-up"></i>
    </a>
  </div>
</template>

<style>
/* ---------- Global smooth hover & transition polish ---------- */
:root {
  --ease-smooth: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-standard: cubic-bezier(0.4, 0, 0.2, 1);
}

/* Smooth default for links/buttons across Tailwind-styled sections */
a,
button:not([class*="xp__"]):not([class*="fq__"]):not([class*="sv__"]):not([class*="pf"]):not([class*="cc"]):not([class*="sk__"]):not([class*="cert"]) {
  transition:
    color 0.4s var(--ease-standard),
    background-color 0.4s var(--ease-standard),
    border-color 0.4s var(--ease-standard),
    box-shadow 0.45s var(--ease-standard),
    transform 0.45s var(--ease-smooth),
    opacity 0.4s var(--ease-standard),
    filter 0.4s var(--ease-standard);
}

/* Smooth Tailwind form inputs */
input, textarea, select {
  transition:
    border-color 0.35s var(--ease-standard),
    box-shadow 0.4s var(--ease-standard),
    background-color 0.35s var(--ease-standard),
    color 0.35s var(--ease-standard);
}
input:focus, textarea:focus, select:focus {
  box-shadow: 0 0 0 3px rgba(168, 85, 247, 0.18);
}

/* Smooth image hover for Tailwind-driven cards (Experience, Portfolio, Certs grids) */
img {
  transition: transform 0.6s var(--ease-smooth), filter 0.6s var(--ease-standard);
}

/* Smooth icon rotation / translate on anchor hover */
a i, button i {
  transition:
    transform 0.45s var(--ease-smooth),
    color 0.4s var(--ease-standard);
}

/* Tailwind's `transition-*` defaults are 150ms — bump to feel luxurious */
.transition-all,
.transition-colors,
.transition-opacity,
.transition-transform,
.transition-shadow {
  transition-duration: 400ms !important;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) !important;
}

/* Page route transition polish */
.page-enter-active, .page-leave-active {
  transition: opacity 0.25s var(--ease-standard), transform 0.3s var(--ease-smooth);
}
.page-enter-from { opacity: 0; transform: translateY(8px); }
.page-leave-to   { opacity: 0; transform: translateY(-6px); }

/* Smooth scroll between in-page anchors */
html { scroll-behavior: smooth; }

/* Respect reduced motion */
@media (prefers-reduced-motion: reduce) {
  * { transition-duration: 0.01ms !important; animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; }
  html { scroll-behavior: auto; }
}
</style>

<script>
import Navbar from './components/Navbar.vue'

export default {
  name: 'App',
  components: { Navbar },
  mounted() {
    window.addEventListener('scroll', () => {
      const moveTopBtn = document.getElementById('moveTop');
      if (moveTopBtn) {
        if(window.scrollY > 300) {
          moveTopBtn.classList.remove('hidden');
        } else {
          moveTopBtn.classList.add('hidden');
        }
      }
    });
    
    // Inject hardware-accelerated IntersectionObserver directly across all rendered trees globally.
    this.initializeScrollAnimationMatrix();
    this.bootDOMObserver();
  },
  methods: {
    bootDOMObserver() {
      // Binds watcher to layout to automatically grab dynamic routing loads
      const domWatcher = new MutationObserver(() => {
        this.initializeScrollAnimationMatrix();
      });
      domWatcher.observe(document.body, { childList: true, subtree: true });
    },
    initializeScrollAnimationMatrix() {
      // Find all unmapped high-level layout wrappers precisely
      const nodes = document.querySelectorAll('section:not(.reveal-bound), section .grid > div:not(.reveal-bound), section .grid > a:not(.reveal-bound)');
      if(nodes.length === 0) return;
      
      const intersectionEngine = new IntersectionObserver((payload) => {
        payload.forEach(node => {
          if (node.isIntersecting) {
            node.target.classList.add('reveal-active');
            // Slight delay then strip class mapping to free up massive GPU layout load and restore Tailwind hover utilities
            setTimeout(() => {
               node.target.classList.remove('reveal-base', 'reveal-delay-1', 'reveal-delay-2', 'reveal-delay-3');
            }, 1200);
            intersectionEngine.unobserve(node.target);
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
      
      nodes.forEach((element, i) => {
        // Tag to prevent duplicate mounting
        element.classList.add('reveal-bound', 'reveal-base');
        
        // Compute beautiful offset cascading mathematically based on sibling node locations
        if(i % 3 === 1) element.classList.add('reveal-delay-1');
        if(i % 3 === 2) element.classList.add('reveal-delay-2');
        
        intersectionEngine.observe(element);
      });
    }
  }
}
</script>