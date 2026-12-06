<template>
  <div>
    <header class="sa-nav" :class="{ 'is-hidden': !showNavbar, 'is-scrolled': scrolled }">
      <nav class="sa-nav__bar" aria-label="Primary">

        <router-link to="/" class="sa-brand" aria-label="Shakir Ayoub — home">
          <img src="/sa-logo.png" alt="" class="sa-brand__logo" />
          <span class="sa-brand__copy"><b>Shakir Ayoub</b><small>Senior Consultant · Full-Stack & Salesforce</small></span>
        </router-link>

        <ul class="sa-links">
          <li v-for="l in links" :key="l.label">
            <a v-if="l.download" :href="l.to" download class="sa-link">{{ l.label }}</a>
            <router-link v-else :to="l.to" class="sa-link" :class="{ 'is-active': isActive(l) }">{{ l.label }}</router-link>
          </li>
        </ul>

        <div class="sa-actions">
          <a href="/Shakir_Ayoub_B.docx" download class="sa-cta">
            <i class="fa-solid fa-download"></i> Resume
          </a>
          <button type="button" class="sa-burger" @click="toggleMenu" :aria-expanded="isOpen" aria-label="Open menu">
            <span></span><span></span>
          </button>
        </div>
      </nav>
    </header>

    <!-- Mobile menu -->
    <transition name="sa-menu">
      <div v-if="isOpen" class="sa-mobile" @click.self="toggleMenu">
        <div class="sa-mobile__panel">
          <div class="sa-mobile__head">
            <span class="sa-brand">
              <span class="sa-brand__mark">SA</span>
              <span class="sa-brand__name">Menu</span>
            </span>
            <button type="button" class="sa-close" @click="toggleMenu" aria-label="Close menu">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>
          <ul class="sa-mobile__links">
            <li v-for="(l, i) in links" :key="l.label">
              <a v-if="l.download" :href="l.to" download @click="toggleMenu">
                <span>{{ l.label }}</span><small>0{{ i + 1 }}</small>
              </a>
              <router-link v-else :to="l.to" @click="toggleMenu" :class="{ 'is-active': isActive(l) }">
                <span>{{ l.label }}</span><small>0{{ i + 1 }}</small>
              </router-link>
            </li>
          </ul>
          <router-link to="/#contact" @click="toggleMenu" class="sa-cta sa-cta--block">
            <i class="fa-regular fa-paper-plane"></i> Let's Connect
          </router-link>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
export default {
  name: 'Navbar',
  data() {
    return {
      isOpen: false,
      showNavbar: true,
      scrolled: false,
      lastScrollPosition: 0,
      links: [
        { label: 'Home', to: '/' },
        { label: 'About', to: '/about' },
        { label: 'Skills', to: '/#skills' },
        { label: 'Projects', to: '/#portfolio' },
        { label: 'Contact', to: '/#contact' }
      ]
    }
  },
  watch: {
    $route() {
      this.showNavbar = true
      if (this.isOpen) {
        this.isOpen = false
        document.body.style.overflow = ''
      }
    }
  },
  mounted() {
    window.addEventListener('scroll', this.onScroll, { passive: true })
    this.onScroll()
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.onScroll)
    document.body.style.overflow = ''
  },
  methods: {
    isActive(l) {
      const [path, hash] = l.to.split('#')
      if (hash) return this.$route.hash === '#' + hash
      return this.$route.path === path && !this.$route.hash
    },
    onScroll() {
      const y = window.pageYOffset || document.documentElement.scrollTop
      this.scrolled = y > 24
      if (y < 80 || this.isOpen) this.showNavbar = true
      else this.showNavbar = y < this.lastScrollPosition
      this.lastScrollPosition = y
    },
    toggleMenu() {
      this.isOpen = !this.isOpen
      document.body.style.overflow = this.isOpen ? 'hidden' : ''
    }
  }
}
</script>

<style scoped>
.sa-nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 50;
  padding: 16px clamp(20px, 4vw, 32px) 0;
  box-sizing: border-box;
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  font-family: 'Inter', 'Roboto', system-ui, sans-serif;
}
.sa-nav.is-hidden { transform: translateY(-120%); }
.sa-nav__bar { animation: navIn 0.9s cubic-bezier(0.16, 1, 0.3, 1) both; }
@keyframes navIn { from { opacity: 0; transform: translateY(-24px); } to { opacity: 1; transform: none; } }

.sa-nav__bar {
  max-width: 1280px; margin: 0 auto;
  height: 74px; padding: 0 8px 0 24px;
  display: flex; align-items: center; justify-content: space-between; gap: 24px;
  border-radius: 999px;
  background: rgba(16, 10, 34, 0.62);
  border: 1px solid rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(16px) saturate(140%);
  -webkit-backdrop-filter: blur(16px) saturate(140%);
  box-shadow: 0 10px 40px -20px rgba(0, 0, 0, 0.8);
  transition: background 0.4s ease;
}
.is-scrolled .sa-nav__bar { background: rgba(14, 8, 30, 0.85); }

/* Brand */
.sa-brand { display: inline-flex; align-items: center; gap: 16px; text-decoration: none; min-width: 0; }
.sa-brand__logo {
  width: 54px; height: 54px; object-fit: contain; flex-shrink: 0;
  filter: drop-shadow(-2px 2px 0 #8b5cf6) drop-shadow(0 0 8px rgba(168, 85, 247, 0.6));
  transition: transform 0.4s ease;
}
.sa-brand:hover .sa-brand__logo { transform: rotate(-6deg) scale(1.05); }
.sa-brand__copy { display: flex; flex-direction: column; line-height: 1.15; min-width: 0; }
.sa-brand__copy b { color: #fff; font-size: 19px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.sa-brand__copy small { color: #c9c4d6; font-size: 12.5px; margin-top: 4px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.sa-brand__mark {
  width: 42px; height: 42px; border-radius: 12px;
  display: inline-flex; align-items: center; justify-content: center;
  font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: 16px; color: #fff;
  background: linear-gradient(145deg, rgba(168, 85, 247, 0.35), rgba(46, 16, 101, 0.9));
  border: 1px solid rgba(216, 180, 254, 0.4);
}
.sa-brand__name { font-family: 'Montserrat', sans-serif; color: #fff; font-weight: 600; font-size: 18px; }

/* Links */
.sa-links { display: flex; align-items: center; gap: 12px; list-style: none; margin: 0; padding: 0; }
.sa-link {
  display: flex; align-items: center; height: 44px; padding: 0 22px; border-radius: 999px;
  color: #ece9f4; font-size: 16px; font-weight: 500; text-decoration: none;
  border: 1px solid transparent;
  transition: color 0.25s ease, background 0.25s ease, border-color 0.25s ease;
}
.sa-link:hover { color: #fff; background: rgba(168, 85, 247, 0.12); }
.sa-link.is-active {
  color: #fff;
  background: linear-gradient(180deg, #9d3cf0, #7e22ce);
  border-color: rgba(216, 180, 254, 0.7);
  box-shadow: 0 0 18px rgba(168, 85, 247, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.2);
}

/* CTA */
.sa-actions { display: flex; align-items: center; gap: 10px; }
.sa-cta {
  display: inline-flex; align-items: center; justify-content: center; gap: 12px;
  height: 58px; min-width: 166px; padding: 0 28px; border-radius: 999px;
  color: #fff; font-size: 16.5px; font-weight: 600; text-decoration: none;
  background: transparent;
  border: 1.5px solid #a855f7;
  box-shadow: 0 0 16px -6px rgba(168, 85, 247, 0.7);
  transition: background 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
}
.sa-cta:hover { color: #fff; background: rgba(168, 85, 247, 0.2); box-shadow: 0 0 28px -4px rgba(168, 85, 247, 0.85); }

.sa-burger {
  display: none; width: 46px; height: 46px; border-radius: 999px;
  border: 1px solid rgba(192, 132, 252, 0.3); background: rgba(168, 85, 247, 0.1);
  flex-direction: column; align-items: center; justify-content: center; gap: 5px; cursor: pointer;
}
.sa-burger span { width: 18px; height: 1.5px; background: #fff; border-radius: 2px; }
.sa-burger span:last-child { width: 11px; margin-left: 7px; }

/* Desktop: aligned to the same 1672×941 / max-width 1280px container as the hero */
@media (min-width: 961px) {
  .sa-nav {
    --u: min(calc(100vw / 1672), calc(100vh / 941));
    width: calc(var(--u) * 1672);
    max-width: 1280px;
    margin: 0 auto;
    padding: calc(var(--u) * 16) clamp(20px, 4vw, 32px) 0;
  }
  .sa-nav__bar { width: 100%; max-width: none; height: calc(var(--u) * 74); padding: 0 calc(var(--u) * 14) 0 calc(var(--u) * 22); gap: calc(var(--u) * 16); box-sizing: border-box; }
  .sa-brand { gap: calc(var(--u) * 12); }
  .sa-brand__logo { width: calc(var(--u) * 52); height: calc(var(--u) * 52); }
  .sa-brand__copy b { font-size: calc(var(--u) * 18); }
  .sa-brand__copy small { font-size: calc(var(--u) * 12); margin-top: calc(var(--u) * 3); }
  .sa-links { gap: calc(var(--u) * 6); }
  .sa-link { height: calc(var(--u) * 42); padding: 0 calc(var(--u) * 18); font-size: calc(var(--u) * 15); }
  .sa-cta { height: calc(var(--u) * 44); min-width: calc(var(--u) * 136); padding: 0 calc(var(--u) * 20); font-size: calc(var(--u) * 15); gap: calc(var(--u) * 10); }
}
@media (max-width: 1180px) and (min-width: 961px) {
  .sa-brand__copy small { display: none; }
}
@media (max-width: 960px) {
  .sa-links, .sa-actions > .sa-cta { display: none; }
  .sa-burger { display: flex; flex-shrink: 0; }
  .sa-nav { padding: 10px clamp(16px, 4vw, 24px) 0; }
  .sa-nav__bar { height: 64px; padding: 0 8px 0 14px; gap: 12px; }
  .sa-brand { flex: 1; gap: 10px; }
  .sa-brand__logo { width: 40px; height: 40px; }
  .sa-brand__copy b { font-size: 15.5px; }
  .sa-brand__copy small { font-size: 11px; margin-top: 2px; }
}

/* Mobile menu */
.sa-mobile {
  position: fixed; inset: 0; z-index: 60;
  background: rgba(5, 1, 12, 0.6);
  backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
  padding: 12px clamp(16px, 4vw, 24px);
  box-sizing: border-box;
}
.sa-mobile__panel {
  max-width: 1280px; margin: 0 auto;
  border-radius: 24px; padding: 18px;
  background: #120524; border: 1px solid rgba(168, 85, 247, 0.25);
  box-shadow: 0 30px 80px -20px rgba(0, 0, 0, 0.9);
}
.sa-mobile__head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; }
.sa-close {
  width: 42px; height: 42px; border-radius: 12px; color: #fff; cursor: pointer;
  border: 1px solid rgba(255, 255, 255, 0.1); background: rgba(255, 255, 255, 0.04);
}
.sa-mobile__links { list-style: none; margin: 0 0 18px; padding: 0; }
.sa-mobile__links a {
  display: flex; align-items: baseline; justify-content: space-between;
  padding: 15px 4px; text-decoration: none; color: #e4e4e7;
  font-family: 'Montserrat', sans-serif; font-size: 24px; font-weight: 600;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}
.sa-mobile__links a.is-active { color: #c084fc; }
.sa-mobile__links small { font-size: 11px; color: #71717a; font-family: ui-monospace, monospace; }
.sa-cta--block { display: flex; width: 100%; justify-content: center; height: 52px; }

.sa-menu-enter-active, .sa-menu-leave-active { transition: opacity 0.3s ease; }
.sa-menu-enter-active .sa-mobile__panel, .sa-menu-leave-active .sa-mobile__panel { transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
.sa-menu-enter-from, .sa-menu-leave-to { opacity: 0; }
.sa-menu-enter-from .sa-mobile__panel, .sa-menu-leave-to .sa-mobile__panel { transform: translateY(-16px) scale(0.98); }
</style>
