<template>
  <section class="pf" id="portfolio" ref="root" :class="{ 'is-in': inView }">

    <!-- ===== Background ===== -->
    <div class="pf__bg" aria-hidden="true">
      <div class="pf__glow pf__glow--a"></div>
      <div class="pf__glow pf__glow--b"></div>
      <div class="pf__grid"></div>
    </div>

    <div class="pf__wrap">

      <!-- ===== Heading ===== -->
      <header class="pf__head ani" style="--i:0">
        <div class="pf__head-l">
          <h2 class="pf__title">
            <span class="pf__num">03.</span> Some Things I've Built
          </h2>
          <p class="pf__sub">A selection of live platforms and enterprise solutions I've shipped — from
            public-facing web products to Salesforce back-office automation.</p>
        </div>
        <div class="pf__filters" role="tablist" aria-label="Filter projects">
          <button
            v-for="f in filters"
            :key="f.key"
            type="button"
            class="pf__filter"
            :class="{ 'is-active': filter === f.key }"
            @click="filter = f.key"
          >
            {{ f.label }}
            <span class="pf__filter-count">{{ countFor(f.key) }}</span>
          </button>
        </div>
      </header>

      <!-- ===== Featured Project (hero card) ===== -->
      <article v-if="hero" class="pf__hero ani" style="--i:1" @mousemove="spot">
        <div class="pf__hero-media">
          <a :href="hero.live || '#'" :target="hero.live ? '_blank' : '_self'" class="browser" aria-label="Open project">
            <div class="browser__bar">
              <span class="browser__dots"><i></i><i></i><i></i></span>
              <span class="browser__url">
                <i class="fa-solid fa-lock"></i>
                {{ hero.domain }}
              </span>
              <span class="browser__spacer"></span>
            </div>
            <div class="browser__screen">
              <img :src="hero.image" :alt="hero.name" loading="lazy" />
              <div class="browser__scan"></div>
            </div>
          </a>
          <div class="pf__hero-badge"><i class="fa-solid fa-star"></i> Featured</div>
        </div>

        <div class="pf__hero-body">
          <span class="pf__hero-cat">{{ hero.category }}</span>
          <h3 class="pf__hero-name">{{ hero.name }}</h3>
          <p class="pf__hero-tag" v-if="hero.tagline">{{ hero.tagline }}</p>
          <p class="pf__hero-desc">{{ hero.description }}</p>
          <ul class="pf__chips">
            <li v-for="t in hero.tools.split(', ')" :key="t">{{ t }}</li>
          </ul>
          <div class="pf__hero-cta">
            <a v-if="hero.live" :href="hero.live" target="_blank" class="pf__btn pf__btn--primary">
              <i class="fa-solid fa-arrow-up-right-from-square"></i> Visit site
            </a>
            <router-link :to="'/project/' + hero.id" class="pf__btn pf__btn--ghost">
              Case study <i class="fa-solid fa-arrow-right"></i>
            </router-link>
            <a v-if="hero.code" :href="hero.code" target="_blank" class="pf__btn pf__btn--icon" aria-label="View code">
              <i class="fa-brands fa-github"></i>
            </a>
          </div>
        </div>
      </article>

      <!-- ===== Grid of remaining projects ===== -->
      <div class="pf__grid-cards">
        <article
          v-for="(item, idx) in rest"
          :key="item.id"
          class="pfc ani"
          :style="{ '--i': 2 + idx }"
          @mousemove="spot"
        >
          <div class="pfc__media">
            <a :href="item.live || '#'" :target="item.live ? '_blank' : '_self'" class="browser browser--sm" :aria-label="'Open ' + item.name">
              <div class="browser__bar">
                <span class="browser__dots"><i></i><i></i><i></i></span>
                <span class="browser__url"><i class="fa-solid fa-lock"></i>{{ item.domain }}</span>
              </div>
              <div class="browser__screen">
                <img :src="item.image" :alt="item.name" loading="lazy" />
                <div class="browser__scan"></div>
              </div>
            </a>
          </div>

          <div class="pfc__body">
            <span class="pfc__cat">{{ item.category }}</span>
            <h3 class="pfc__name">{{ item.name }}</h3>
            <p class="pfc__tag" v-if="item.tagline">{{ item.tagline }}</p>
            <p class="pfc__desc">{{ item.description }}</p>
            <ul class="pf__chips pf__chips--sm">
              <li v-for="t in toolsLimited(item.tools)" :key="t">{{ t }}</li>
            </ul>
            <div class="pfc__cta">
              <router-link :to="'/project/' + item.id" class="pfc__link">
                Details <i class="fa-solid fa-arrow-right"></i>
              </router-link>
              <div class="pfc__icons">
                <a v-if="item.code" :href="item.code" target="_blank" aria-label="Code"><i class="fa-brands fa-github"></i></a>
                <a v-if="item.live" :href="item.live" target="_blank" aria-label="Visit site"><i class="fa-solid fa-arrow-up-right-from-square"></i></a>
              </div>
            </div>
          </div>
        </article>
      </div>

      <!-- Footer CTA -->
      <div class="pf__foot ani" :style="{ '--i': rest.length + 3 }">
        <p>Want to see more, or discuss a project?</p>
        <router-link to="/#contact" class="pf__btn pf__btn--primary pf__btn--lg">
          Let's build something <i class="fa-solid fa-arrow-right"></i>
        </router-link>
      </div>

    </div>
  </section>
</template>

<script>
import { data } from '@/data'

export default {
  name: 'Portfolio',
  data() {
    return {
      items: data.items,
      inView: false,
      filter: 'all',
      filters: [
        { key: 'all', label: 'All' },
        { key: 'web', label: 'Web' },
        { key: 'salesforce', label: 'Salesforce' },
        { key: 'tool', label: 'Tools' }
      ]
    }
  },
  computed: {
    filtered() {
      if (this.filter === 'all') return this.items
      return this.items.filter(i => this.categoryKey(i) === this.filter)
    },
    hero() {
      return this.filtered.find(i => i.featured) || this.filtered[0] || null
    },
    rest() {
      return this.filtered.filter(i => i !== this.hero)
    }
  },
  mounted() {
    this.io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !this.inView) this.inView = true
    }, { threshold: 0.12 })
    this.io.observe(this.$refs.root)
  },
  beforeUnmount() {
    this.io && this.io.disconnect()
  },
  methods: {
    categoryKey(item) {
      const c = (item.category || '').toLowerCase()
      if (c.includes('salesforce')) return 'salesforce'
      if (c.includes('security') || c.includes('tool')) return 'tool'
      return 'web'
    },
    countFor(key) {
      if (key === 'all') return this.items.length
      return this.items.filter(i => this.categoryKey(i) === key).length
    },
    toolsLimited(tools) {
      return tools.split(', ').slice(0, 4)
    },
    spot(e) {
      const r = e.currentTarget.getBoundingClientRect()
      e.currentTarget.style.setProperty('--mx', (e.clientX - r.left) + 'px')
      e.currentTarget.style.setProperty('--my', (e.clientY - r.top) + 'px')
    }
  }
}
</script>

<style scoped>
.pf {
  position: relative;
  overflow: hidden;
  padding: clamp(64px, 10vh, 120px) 0;
  background: #0B021A;
  color: #f4f1fb;
  font-family: 'Inter', 'Roboto', system-ui, sans-serif;
}

/* Background */
.pf__bg { position: absolute; inset: 0; pointer-events: none; }
.pf__glow { position: absolute; border-radius: 999px; filter: blur(130px); }
.pf__glow--a { width: 50vw; height: 45vw; left: -10vw; top: 10%; background: rgba(109, 40, 217, 0.18); }
.pf__glow--b { width: 45vw; height: 40vw; right: -14vw; bottom: 5%; background: rgba(168, 85, 247, 0.14); }
.pf__grid {
  position: absolute; inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 72px 72px;
  -webkit-mask-image: radial-gradient(ellipse 70% 60% at 50% 30%, #000 10%, transparent 75%);
  mask-image: radial-gradient(ellipse 70% 60% at 50% 30%, #000 10%, transparent 75%);
}

.pf__wrap {
  position: relative; z-index: 1;
  width: 100%; max-width: 1280px;
  margin: 0 auto;
  padding: 0 clamp(20px, 4vw, 32px);
  box-sizing: border-box;
}

/* Heading */
.pf__head {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 24px;
  align-items: end;
  margin-bottom: clamp(32px, 5vh, 56px);
}
.pf__title {
  margin: 0;
  font-family: 'Montserrat', sans-serif;
  font-size: clamp(1.7rem, 3vw, 2.5rem);
  font-weight: 700; color: #fff;
  letter-spacing: -0.02em;
  display: flex; align-items: center; flex-wrap: wrap; gap: 10px;
}
.pf__num {
  font-family: ui-monospace, 'JetBrains Mono', Consolas, monospace;
  font-size: 0.75em; color: #9857D3;
  padding: 2px 10px; border-radius: 999px;
  background: rgba(152, 87, 211, 0.15);
}
.pf__sub {
  margin: 12px 0 0;
  max-width: 560px;
  font-size: clamp(14px, 1vw, 15.5px); line-height: 1.6; color: #b9b3c9;
}
.pf__filters { display: flex; gap: 8px; flex-wrap: wrap; }
.pf__filter {
  display: inline-flex; align-items: center; gap: 8px;
  height: 36px; padding: 0 14px; border-radius: 999px;
  font-size: 13px; font-weight: 600; color: #cdc8da;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  cursor: pointer;
  transition: background 0.25s ease, border-color 0.25s ease, color 0.25s ease, transform 0.25s ease;
}
.pf__filter:hover { color: #fff; border-color: rgba(168, 85, 247, 0.4); transform: translateY(-1px); }
.pf__filter.is-active {
  color: #fff;
  background: linear-gradient(90deg, rgba(168, 85, 247, 0.25), rgba(147, 51, 234, 0.25));
  border-color: rgba(192, 132, 252, 0.55);
  box-shadow: 0 0 20px rgba(168, 85, 247, 0.25);
}
.pf__filter-count {
  font-family: ui-monospace, Consolas, monospace;
  font-size: 11px; padding: 1px 7px; border-radius: 999px;
  background: rgba(0, 0, 0, 0.3); color: #c084fc;
}

/* Browser mockup */
.browser {
  --mx: 50%; --my: 50%;
  position: relative;
  display: block;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: #0a0416;
  box-shadow: 0 30px 70px -30px rgba(0, 0, 0, 0.9), 0 0 0 1px rgba(168, 85, 247, 0.05);
  text-decoration: none;
  transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.45s ease, border-color 0.45s ease;
}
.browser:hover {
  transform: translateY(-4px);
  border-color: rgba(192, 132, 252, 0.4);
  box-shadow: 0 40px 90px -30px rgba(168, 85, 247, 0.35), 0 0 0 1px rgba(192, 132, 252, 0.15);
}
.browser__bar {
  display: flex; align-items: center; gap: 12px;
  height: 36px; padding: 0 14px;
  background: linear-gradient(180deg, #1a0e2e, #120822);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}
.browser__dots { display: inline-flex; gap: 6px; flex: none; }
.browser__dots i { width: 10px; height: 10px; border-radius: 50%; display: block; }
.browser__dots i:nth-child(1) { background: #ff5f57; }
.browser__dots i:nth-child(2) { background: #ffbd2e; }
.browser__dots i:nth-child(3) { background: #28c940; }
.browser__url {
  flex: 1;
  display: inline-flex; align-items: center; gap: 8px;
  height: 22px; padding: 0 12px; border-radius: 999px;
  font-family: ui-monospace, Consolas, monospace;
  font-size: 11.5px; color: #c9c3dc;
  background: rgba(0, 0, 0, 0.35);
  border: 1px solid rgba(255, 255, 255, 0.05);
  min-width: 0;
  overflow: hidden; white-space: nowrap; text-overflow: ellipsis;
}
.browser__url i { color: #34d399; font-size: 10px; }
.browser__spacer { width: 42px; flex: none; }
.browser__screen {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: #0a0416;
}
.browser__screen img {
  width: 100%; height: 100%;
  object-fit: cover; object-position: top center;
  display: block;
  transition: transform 6s linear;
}
.browser:hover .browser__screen img { transform: translateY(-20%); }
.browser__scan {
  position: absolute; inset: 0;
  background: linear-gradient(180deg, rgba(168, 85, 247, 0.0) 0%, rgba(168, 85, 247, 0.08) 50%, rgba(168, 85, 247, 0.0) 100%);
  background-size: 100% 200%;
  background-position: 0 -100%;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.4s ease;
}
.browser:hover .browser__scan { opacity: 1; animation: scan 2.5s linear infinite; }
@keyframes scan { to { background-position: 0 100%; } }

/* Hero (featured) card */
.pf__hero {
  position: relative;
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: clamp(28px, 4vw, 56px);
  align-items: center;
  padding: clamp(24px, 3vw, 38px);
  border-radius: 28px;
  background: linear-gradient(160deg, rgba(34, 18, 62, 0.65), rgba(16, 8, 32, 0.85));
  border: 1px solid rgba(255, 255, 255, 0.07);
  box-shadow: 0 30px 80px -40px rgba(0, 0, 0, 0.9);
  margin-bottom: clamp(32px, 5vh, 56px);
  overflow: hidden;
}
.pf__hero::before {
  content: ''; position: absolute; inset: 0; pointer-events: none;
  background: radial-gradient(500px circle at var(--mx, 50%) var(--my, 50%), rgba(168, 85, 247, 0.12), transparent 50%);
  opacity: 0; transition: opacity 0.5s ease;
}
.pf__hero:hover::before { opacity: 1; }
.pf__hero-media { position: relative; }
.pf__hero-badge {
  position: absolute; top: -10px; left: -10px; z-index: 2;
  display: inline-flex; align-items: center; gap: 6px;
  padding: 6px 12px; border-radius: 999px;
  font-size: 11.5px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;
  color: #0c0619;
  background: linear-gradient(135deg, #fde68a, #f59e0b);
  box-shadow: 0 8px 20px -6px rgba(245, 158, 11, 0.6);
}
.pf__hero-badge i { font-size: 10px; }
.pf__hero-cat {
  display: inline-block;
  font-family: ui-monospace, Consolas, monospace;
  font-size: 11.5px; letter-spacing: 0.14em; text-transform: uppercase;
  color: #c084fc;
  padding: 4px 10px; border-radius: 999px;
  background: rgba(192, 132, 252, 0.1);
  border: 1px solid rgba(192, 132, 252, 0.25);
}
.pf__hero-name {
  margin: 14px 0 6px;
  font-family: 'Montserrat', sans-serif;
  font-size: clamp(1.5rem, 2.4vw, 2rem);
  font-weight: 700; color: #fff;
  letter-spacing: -0.015em; line-height: 1.15;
}
.pf__hero-tag { margin: 0; font-size: 15px; font-style: italic; color: #c9c3dc; }
.pf__hero-desc { margin: 14px 0 0; font-size: 14.5px; line-height: 1.65; color: #b4aec4; }

.pf__chips { display: flex; flex-wrap: wrap; gap: 8px; margin: 18px 0 0; padding: 0; list-style: none; }
.pf__chips li {
  padding: 5px 11px; border-radius: 999px;
  font-size: 12px; color: #ddd6ee;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  transition: background 0.3s ease, border-color 0.3s ease;
}
.pf__chips li:hover { background: rgba(168, 85, 247, 0.12); border-color: rgba(192, 132, 252, 0.4); }
.pf__chips--sm li { font-size: 11.5px; padding: 4px 9px; }

.pf__hero-cta { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 24px; }
.pf__btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 9px;
  height: 44px; padding: 0 20px; border-radius: 999px;
  font-size: 13.5px; font-weight: 600; color: #fff; text-decoration: none; white-space: nowrap;
  transition: transform 0.3s ease, box-shadow 0.3s ease, background 0.3s ease, border-color 0.3s ease;
  cursor: pointer; border: none;
}
.pf__btn--primary {
  background: linear-gradient(90deg, #a21caf, #9333ea 45%, #a855f7);
  box-shadow: 0 12px 30px -10px rgba(168, 85, 247, 0.7);
}
.pf__btn--primary:hover { color: #fff; transform: translateY(-2px); box-shadow: 0 16px 36px -8px rgba(168, 85, 247, 0.95); }
.pf__btn--ghost {
  border: 1px solid rgba(192, 132, 252, 0.4);
  background: rgba(168, 85, 247, 0.06);
  color: #e9d5ff;
}
.pf__btn--ghost:hover { color: #fff; background: rgba(168, 85, 247, 0.18); transform: translateY(-2px); }
.pf__btn--icon { width: 44px; padding: 0; background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.1); }
.pf__btn--icon:hover { color: #fff; background: rgba(168, 85, 247, 0.18); border-color: rgba(192, 132, 252, 0.4); transform: translateY(-2px); }
.pf__btn--lg { height: 52px; padding: 0 28px; font-size: 14.5px; }

/* Grid of cards */
.pf__grid-cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: clamp(18px, 2.5vw, 26px);
}
.pfc {
  --mx: 50%; --my: 50%;
  position: relative;
  display: flex; flex-direction: column;
  padding: 18px;
  border-radius: 22px;
  background: linear-gradient(160deg, rgba(34, 18, 62, 0.55), rgba(16, 8, 32, 0.8));
  border: 1px solid rgba(255, 255, 255, 0.06);
  box-shadow: 0 20px 50px -30px rgba(0, 0, 0, 0.9);
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s ease, box-shadow 0.4s ease;
  overflow: hidden;
}
.pfc::before {
  content: ''; position: absolute; inset: 0; pointer-events: none;
  background: radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(168, 85, 247, 0.12), transparent 50%);
  opacity: 0; transition: opacity 0.4s ease;
}
.pfc:hover {
  transform: translateY(-5px);
  border-color: rgba(192, 132, 252, 0.3);
  box-shadow: 0 30px 70px -30px rgba(168, 85, 247, 0.25);
}
.pfc:hover::before { opacity: 1; }
.pfc__media { margin-bottom: 16px; }
.pfc__cat {
  display: inline-block;
  font-family: ui-monospace, Consolas, monospace;
  font-size: 10.5px; letter-spacing: 0.12em; text-transform: uppercase;
  color: #c084fc;
  padding: 3px 9px; border-radius: 999px;
  background: rgba(192, 132, 252, 0.08);
  border: 1px solid rgba(192, 132, 252, 0.2);
}
.pfc__name {
  margin: 10px 0 4px;
  font-family: 'Montserrat', sans-serif;
  font-size: 18px; font-weight: 700; color: #fff; letter-spacing: -0.01em;
}
.pfc__tag { margin: 0; font-size: 13px; color: #a8a2bf; font-style: italic; }
.pfc__desc {
  margin: 10px 0 0;
  font-size: 13.5px; line-height: 1.55; color: #b4aec4;
  display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;
}
.pfc__body { display: flex; flex-direction: column; flex: 1; }
.pfc__cta {
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
}
.pfc__link {
  display: inline-flex; align-items: center; gap: 6px;
  font-size: 13px; font-weight: 600; color: #c084fc; text-decoration: none;
  transition: color 0.3s ease, gap 0.3s ease;
}
.pfc__link i { font-size: 10px; transition: transform 0.3s ease; }
.pfc__link:hover { color: #fff; }
.pfc__link:hover i { transform: translateX(4px); }
.pfc__icons { display: inline-flex; gap: 10px; }
.pfc__icons a {
  width: 32px; height: 32px; border-radius: 50%;
  display: inline-flex; align-items: center; justify-content: center;
  font-size: 13px; color: #cdc8da; text-decoration: none;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  transition: color 0.3s ease, background 0.3s ease, border-color 0.3s ease, transform 0.3s ease;
}
.pfc__icons a:hover { color: #fff; background: rgba(168, 85, 247, 0.18); border-color: rgba(192, 132, 252, 0.4); transform: translateY(-2px); }

/* Footer CTA */
.pf__foot {
  margin-top: clamp(40px, 6vh, 64px);
  padding: clamp(24px, 4vw, 38px);
  border-radius: 24px;
  background: linear-gradient(135deg, rgba(168, 85, 247, 0.12), rgba(79, 70, 229, 0.08));
  border: 1px solid rgba(192, 132, 252, 0.2);
  text-align: center;
  display: flex; flex-direction: column; align-items: center; gap: 18px;
}
.pf__foot p { margin: 0; font-size: 16px; color: #e9d5ff; }

/* Entrance */
.ani { opacity: 0; transform: translateY(26px); transition: opacity 0.8s ease, transform 0.9s cubic-bezier(0.16, 1, 0.3, 1); transition-delay: calc(var(--i) * 80ms); }
.is-in .ani { opacity: 1; transform: none; }

/* Responsive */
@media (max-width: 960px) {
  .pf__head { grid-template-columns: 1fr; }
  .pf__hero { grid-template-columns: 1fr; gap: 24px; }
  .browser__screen { aspect-ratio: 16 / 9; }
}
@media (max-width: 560px) {
  .pf { padding: clamp(48px, 7vh, 72px) 0; }
  .pf__filters { width: 100%; overflow-x: auto; flex-wrap: nowrap; padding-bottom: 4px; -webkit-overflow-scrolling: touch; }
  .pf__filter { flex: none; }
  .pf__hero { padding: 18px; border-radius: 20px; }
  .pf__hero-badge { font-size: 10px; padding: 5px 10px; }
  .pf__hero-name { font-size: 1.35rem; }
  .pf__btn { height: 42px; font-size: 13px; }
  .pf__btn--lg { height: 46px; font-size: 13.5px; }
  .pfc { padding: 14px; border-radius: 18px; }
  .browser__url { font-size: 10.5px; padding: 0 10px; }
  .browser__bar { height: 32px; padding: 0 10px; }
  .browser__dots i { width: 8px; height: 8px; }
  .browser__spacer { display: none; }
  .pf__foot p { font-size: 14.5px; }
}

@media (prefers-reduced-motion: reduce) {
  .browser:hover .browser__screen img,
  .browser:hover .browser__scan { animation: none; transform: none; }
  .ani { opacity: 1; transform: none; transition: none; }
}
</style>
