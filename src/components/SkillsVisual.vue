<template>
  <section class="sk" id="skills" ref="root" :class="{ 'is-in': inView }">
    <div class="sk__bg" aria-hidden="true">
      <div class="sk__glow sk__glow--a"></div>
      <div class="sk__glow sk__glow--b"></div>
      <div class="sk__grid"></div>
    </div>

    <div class="sk__wrap">
      <!-- ===== Heading ===== -->
      <header class="sk__head">
        <div class="sk__head-l">
          <span class="eyebrow ani" style="--i:0"><span class="eyebrow__num">01.</span>Technical Expertise</span>
          <h2 class="sk__title ani" style="--i:1">
            <span class="sk__title-line">Engineering across the</span>
            <span class="sk__title-line"><span class="grad">full enterprise</span> stack.</span>
          </h2>
          <p class="sk__sub ani" style="--i:2">
            From Salesforce platform engineering to AI agents and modern
            full-stack apps — a toolkit built for shipping production software.
          </p>
          <div class="sk__meta ani" style="--i:3">
            <span><i class="fa-solid fa-circle-check"></i> 5+ years in production</span>
            <span><i class="fa-solid fa-bolt"></i> Agentforce ready</span>
            <span><i class="fa-brands fa-salesforce"></i> Trailblazer Ranger</span>
          </div>
        </div>
        <aside class="sk__head-r ani" style="--i:4" aria-hidden="true">
          <div class="sk__orb">
            <span class="sk__orb-aura"></span>
            <span class="sk__orb-beam"></span>
            <span class="sk__orb-pulse sk__orb-pulse--1"></span>
            <span class="sk__orb-pulse sk__orb-pulse--2"></span>

            <!-- Networking lines & lighting data pulses -->
            <svg class="sk__orb-net" viewBox="0 0 320 320" fill="none">
              <defs>
                <linearGradient id="netGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#e879f9" />
                  <stop offset="50%" stop-color="#a855f7" />
                  <stop offset="100%" stop-color="#38bdf8" />
                </linearGradient>
                <filter id="netGlow" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="2.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <!-- Mesh chord connections between nodes -->
              <g class="sk__net-mesh">
                <path d="M160 21 L305 85 L280 251 L40 251 L15 85 Z" />
                <path d="M160 21 L280 251 M160 21 L40 251 M305 85 L40 251 M15 85 L280 251" class="sk__net-chord" />
              </g>

              <!-- Base radial lines from core to each node -->
              <g class="sk__net-base">
                <line x1="160" y1="160" x2="160" y2="21" />
                <line x1="160" y1="160" x2="305" y2="85" />
                <line x1="160" y1="160" x2="280" y2="251" />
                <line x1="160" y1="160" x2="40" y2="251" />
                <line x1="160" y1="160" x2="15" y2="85" />
              </g>

              <!-- Animated lighting pulses traveling along each link -->
              <g class="sk__net-pulses" filter="url(#netGlow)">
                <line x1="160" y1="160" x2="160" y2="21" style="--nd:0s" />
                <line x1="160" y1="160" x2="305" y2="85" style="--nd:0.6s" />
                <line x1="160" y1="160" x2="280" y2="251" style="--nd:1.2s" />
                <line x1="160" y1="160" x2="40" y2="251" style="--nd:1.8s" />
                <line x1="160" y1="160" x2="15" y2="85" style="--nd:2.4s" />
              </g>

              <!-- Perimeter packet loop -->
              <polygon points="160,21 305,85 280,251 40,251 15,85" class="sk__net-loop" filter="url(#netGlow)" />
            </svg>

            <span class="sk__orb-ring sk__orb-ring--1"></span>
            <span class="sk__orb-ring sk__orb-ring--2"></span>
            <span class="sk__orb-ring sk__orb-ring--3"></span>
            <span class="sk__orb-core"><i class="fa-solid fa-code"></i></span>
            <span class="sk__orb-chip sk__orb-chip--1"><i class="fa-brands fa-salesforce"></i></span>
            <span class="sk__orb-chip sk__orb-chip--2"><i class="fa-brands fa-react"></i></span>
            <span class="sk__orb-chip sk__orb-chip--3"><i class="fa-brands fa-node-js"></i></span>
            <span class="sk__orb-chip sk__orb-chip--4"><i class="fa-brands fa-python"></i></span>
            <span class="sk__orb-chip sk__orb-chip--5"><i class="fa-brands fa-js"></i></span>
          </div>
        </aside>
      </header>

      <!-- ===== Bento ===== -->
      <div class="bento">

        <!-- Salesforce -->
        <article class="skcard card--sf ani" style="--i:3" @mousemove="spot">
          <div class="card__head">
            <span class="ico ico--sky"><i class="fa-brands fa-salesforce"></i></span>
            <span class="kicker">Core Platform</span>
          </div>
          <h3>Salesforce Platform</h3>
          <p>Enterprise CRM across Sales, Service &amp; Health Cloud. LWC, Apex, Flows, OmniStudio and integration patterns.</p>

          <div class="sf-vis" aria-hidden="true">
            <div class="sf-vis__ring sf-vis__ring--1"></div>
            <div class="sf-vis__ring sf-vis__ring--2"></div>
            <div class="sf-vis__core"><img :src="cdn + 'salesforce/salesforce-original.svg'" alt="" /></div>
            <div class="sf-vis__orbit">
              <span v-for="(t, i) in sfTags" :key="t" class="sf-vis__chip" :style="{ '--a': (i * 360 / sfTags.length) + 'deg' }">
                <span>{{ t }}</span>
              </span>
            </div>
          </div>

          <ul class="chips">
            <li v-for="c in ['Sales Cloud', 'Service Cloud', 'Health Cloud', 'Experience Cloud']" :key="c">{{ c }}</li>
          </ul>
        </article>

        <!-- AI -->
        <article class="skcard card--ai ani" style="--i:4" @mousemove="spot">
          <div class="card__head">
            <span class="ico ico--violet"><i class="fa-solid fa-wand-magic-sparkles"></i></span>
            <span class="kicker">AI &amp; Automation</span>
          </div>
          <h3>Agentforce &amp; AI Agents</h3>
          <div class="term" aria-hidden="true">
            <div class="term__bar"><i></i><i></i><i></i><span>agentforce.run</span></div>
            <p><span class="c-v">agent</span>.ask(<span class="c-s">"{{ typed }}</span><span class="caret"></span><span class="c-s">"</span>)</p>
            <p class="term__out"><i class="fa-solid fa-circle-check"></i> Action resolved · 1.2s</p>
          </div>
        </article>

        <!-- How I work -->
        <article class="skcard card--look ani" style="--i:5" @mousemove="spot">
          <div class="card__head">
            <span class="ico ico--green"><i class="fa-solid fa-rocket"></i></span>
            <span class="kicker">How I work</span>
          </div>
          <h3>Shipping with craft</h3>
          <ul class="checks">
            <li><i class="fa-solid fa-check"></i>Clean architecture &amp; maintainable code</li>
            <li><i class="fa-solid fa-check"></i>Cross-functional collaboration end to end</li>
            <li><i class="fa-solid fa-check"></i>Production-ready, scale-tested delivery</li>
          </ul>
          <div class="look__cta">
            <router-link to="/#portfolio" class="skbtn btn--primary">See my work <i class="fa-solid fa-arrow-right"></i></router-link>
            <a href="/Shakir_Ayoub_B.docx" download class="skbtn btn--ghost"><i class="fa-solid fa-download"></i> Resume</a>
          </div>
        </article>

        <!-- MERN -->
        <article class="skcard card--mern ani" style="--i:6" @mousemove="spot">
          <div class="card__head">
            <span class="ico ico--cyan"><i class="fa-brands fa-react"></i></span>
            <span class="kicker">Full-Stack</span>
          </div>
          <h3>MERN &amp; Python</h3>
          <p>Modern web apps, APIs &amp; services end to end.</p>
          <div class="stack" aria-hidden="true">
            <span v-for="s in stack" :key="s.n" class="stack__item" :title="s.n">
              <img :src="cdn + s.p" :alt="s.n" />
            </span>
          </div>
        </article>

        <!-- Integrations -->
        <article class="skcard card--int ani" style="--i:7" @mousemove="spot">
          <div class="card__head">
            <span class="ico ico--indigo"><i class="fa-solid fa-diagram-project"></i></span>
            <span class="kicker">Integrations</span>
          </div>
          <h3>Connected Systems</h3>
          <div class="flow" aria-hidden="true">
            <span class="flow__node">CRM</span>
            <span class="flow__line"><i></i></span>
            <span class="flow__node flow__node--hub"><i class="fa-solid fa-bolt"></i></span>
            <span class="flow__line"><i></i></span>
            <span class="flow__node">API</span>
          </div>
          <p class="muted">REST · SOAP · OpenAI · Platform Events</p>
        </article>

        <!-- Numbers -->
        <article class="skcard card--num ani" style="--i:8" @mousemove="spot">
          <div class="num">
            <b>{{ years }}<span>+</span></b>
            <small>Years of experience</small>
          </div>
          <div class="num">
            <b>{{ projects }}<span>+</span></b>
            <small>Enterprise projects</small>
          </div>
        </article>
      </div>

      <!-- ===== Marquee ===== -->
      <div class="marquee ani" style="--i:9" aria-label="Technologies">
        <div class="marquee__track">
          <span v-for="(m, i) in marquee.concat(marquee)" :key="i" class="marquee__item">
            <img v-if="m.p" :src="cdn + m.p" alt="" /><i v-else :class="m.fa"></i>{{ m.n }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
const CDN = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/'
const PROMPTS = ['Qualify this lead', 'Summarize the case', 'Draft a follow-up', 'Book a demo slot']

export default {
  name: 'SkillsVisual',
  data() {
    return {
      cdn: CDN,
      inView: false,
      typed: '',
      years: 0,
      projects: 0,
      sfTags: ['LWC', 'Apex', 'Flows', 'OmniStudio', 'SOQL', 'Agentforce'],
      stack: [
        { n: 'MongoDB', p: 'mongodb/mongodb-original.svg' },
        { n: 'Express', p: 'express/express-original.svg' },
        { n: 'React', p: 'react/react-original.svg' },
        { n: 'Node.js', p: 'nodejs/nodejs-original.svg' },
        { n: 'Python', p: 'python/python-original.svg' }
      ],
      marquee: [
        { n: 'Salesforce', p: 'salesforce/salesforce-original.svg' },
        { n: 'React', p: 'react/react-original.svg' },
        { n: 'Node.js', p: 'nodejs/nodejs-original.svg' },
        { n: 'JavaScript', p: 'javascript/javascript-original.svg' },
        { n: 'TypeScript', p: 'typescript/typescript-original.svg' },
        { n: 'MongoDB', p: 'mongodb/mongodb-original.svg' },
        { n: 'PostgreSQL', p: 'postgresql/postgresql-original.svg' },
        { n: 'Python', p: 'python/python-original.svg' },
        { n: 'AWS', fa: 'fa-brands fa-aws' },
        { n: 'Git', p: 'git/git-original.svg' },
        { n: 'Vue', p: 'vuejs/vuejs-original.svg' },
        { n: 'Tailwind', p: 'tailwindcss/tailwindcss-original.svg' }
      ]
    }
  },
  mounted() {
    this.reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    this.io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !this.inView) {
        this.inView = true
        this.count()
        this.type()
      }
    }, { threshold: 0.2 })
    this.io.observe(this.$refs.root)
  },
  beforeUnmount() {
    this.io && this.io.disconnect()
    clearTimeout(this.typeT)
    cancelAnimationFrame(this.raf)
  },
  methods: {
    spot(e) {
      const r = e.currentTarget.getBoundingClientRect()
      e.currentTarget.style.setProperty('--mx', (e.clientX - r.left) + 'px')
      e.currentTarget.style.setProperty('--my', (e.clientY - r.top) + 'px')
    },
    count() {
      if (this.reduced) { this.years = 5; this.projects = 20; return }
      const t0 = performance.now() + 500
      const step = now => {
        const t = Math.min(Math.max((now - t0) / 1400, 0), 1)
        const e = 1 - Math.pow(1 - t, 3)
        this.years = Math.round(5 * e)
        this.projects = Math.round(20 * e)
        if (t < 1) this.raf = requestAnimationFrame(step)
      }
      this.raf = requestAnimationFrame(step)
    },
    type() {
      if (this.reduced) { this.typed = PROMPTS[0]; return }
      let p = 0, i = 0, del = false
      const tick = () => {
        const word = PROMPTS[p]
        if (!del) {
          i++
          this.typed = word.slice(0, i)
          if (i === word.length) { del = true; this.typeT = setTimeout(tick, 1800); return }
        } else {
          i--
          this.typed = word.slice(0, i)
          if (i === 0) { del = false; p = (p + 1) % PROMPTS.length }
        }
        this.typeT = setTimeout(tick, del ? 35 : 70)
      }
      this.typeT = setTimeout(tick, 900)
    }
  }
}
</script>

<style scoped>
/* Custom class names only — global Bootstrap overrides .skcard/.badge/.skbtn. */
.sk {
  position: relative;
  overflow: hidden;
  min-height: 100vh;
  min-height: 100svh;
  display: flex;
  align-items: center;
  padding: clamp(48px, 7vh, 80px) 0;
  color: #f4f1fb;
  font-family: 'Inter', 'Roboto', system-ui, sans-serif;
  background: #0c0619;
}

/* ---------- Background ---------- */
.sk__bg { position: absolute; inset: 0; pointer-events: none; }
.sk__glow { position: absolute; border-radius: 999px; filter: blur(130px); }
.sk__glow--a { width: 45vw; height: 45vw; left: -15vw; top: -10vw; background: rgba(109, 40, 217, 0.22); }
.sk__glow--b { width: 40vw; height: 40vw; right: -12vw; bottom: -14vw; background: rgba(168, 85, 247, 0.16); }
.sk__grid {
  position: absolute; inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.035) 1px, transparent 1px);
  background-size: 64px 64px;
  -webkit-mask-image: radial-gradient(ellipse 70% 60% at 50% 40%, #000 10%, transparent 75%);
  mask-image: radial-gradient(ellipse 70% 60% at 50% 40%, #000 10%, transparent 75%);
}

.sk__wrap { position: relative; z-index: 1; width: 100%; max-width: 1280px; margin: 0 auto; padding: 0 clamp(20px, 4vw, 32px); box-sizing: border-box; }

/* ---------- Heading ---------- */
.sk__head {
  display: grid; grid-template-columns: 1.3fr 1fr; gap: clamp(24px, 4vw, 56px);
  align-items: center;
  margin-bottom: clamp(32px, 5vh, 52px);
}
.sk__head-l { min-width: 0; }
.eyebrow {
  display: inline-flex; align-items: center; gap: 10px;
  height: 34px; padding: 0 14px 0 10px; border-radius: 999px;
  font-size: 12.5px; font-weight: 600; letter-spacing: 0.04em; color: #c084fc;
  background: rgba(168, 85, 247, 0.08); border: 1px solid rgba(168, 85, 247, 0.28);
}
.eyebrow__num {
  font-family: ui-monospace, 'JetBrains Mono', Consolas, monospace;
  font-size: 12px; font-weight: 700; color: #9857D3;
  padding: 2px 8px; border-radius: 999px;
  background: rgba(152, 87, 211, 0.15);
}
.sk__title {
  margin: 18px 0 0;
  font-family: 'Montserrat', sans-serif; font-weight: 800;
  font-size: clamp(2rem, 4vw, 3.5rem); line-height: 1.08; letter-spacing: -0.025em; color: #fff;
}
.sk__title-line { display: block; }
.sk__title-line + .sk__title-line { margin-top: 2px; }
.sk__meta {
  display: flex; flex-wrap: wrap; gap: 10px 20px;
  margin-top: 22px;
}
.sk__meta span {
  display: inline-flex; align-items: center; gap: 8px;
  font-size: 12.5px; color: #cdc8da;
}
.sk__meta i { color: #c084fc; font-size: 11px; }

/* Orb visual */
.sk__head-r {
  display: grid; place-items: center;
  min-height: 280px;
}
.sk__orb {
  position: relative;
  width: clamp(240px, 24vw, 320px); height: clamp(240px, 24vw, 320px);
  display: grid; place-items: center;
}
.sk__orb-aura {
  position: absolute; inset: -12%; border-radius: 50%; pointer-events: none;
  background: radial-gradient(circle, rgba(168, 85, 247, 0.28) 0%, rgba(124, 58, 237, 0.1) 45%, transparent 70%);
  filter: blur(18px);
  animation: auraBreathe 5s ease-in-out infinite;
}
.sk__orb-beam {
  position: absolute; inset: 0; border-radius: 50%; pointer-events: none;
  background: conic-gradient(from 0deg, transparent 0deg, rgba(192, 132, 252, 0.22) 28deg, rgba(56, 189, 248, 0.16) 44deg, transparent 70deg, transparent 360deg);
  -webkit-mask-image: radial-gradient(circle, transparent 18%, #000 32%, #000 68%, transparent 72%);
  mask-image: radial-gradient(circle, transparent 18%, #000 32%, #000 68%, transparent 72%);
  animation: spin 7s linear infinite;
}
.sk__orb-pulse {
  position: absolute; width: 32%; height: 32%; border-radius: 50%; pointer-events: none;
  border: 1.5px solid rgba(216, 180, 254, 0.55);
  box-shadow: 0 0 18px rgba(168, 85, 247, 0.45);
  opacity: 0;
  animation: orbWave 3.6s cubic-bezier(0.16, 1, 0.3, 1) infinite;
}
.sk__orb-pulse--2 { animation-delay: 1.8s; }
.sk__orb-net {
  position: absolute; inset: 0; width: 100%; height: 100%;
  overflow: visible; pointer-events: none; z-index: 1;
}
.sk__net-mesh path {
  stroke: rgba(192, 132, 252, 0.12);
  stroke-width: 1;
  stroke-dasharray: 3 5;
}
.sk__net-mesh .sk__net-chord {
  stroke: rgba(168, 85, 247, 0.08);
}
.sk__net-base line {
  stroke: rgba(192, 132, 252, 0.22);
  stroke-width: 1.25;
}
.sk__net-pulses line {
  stroke: url(#netGrad);
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-dasharray: 28 140;
  stroke-dashoffset: 168;
  animation: netPulse 3s cubic-bezier(0.4, 0, 0.2, 1) infinite;
  animation-delay: var(--nd, 0s);
}
.sk__net-loop {
  fill: none;
  stroke: rgba(216, 180, 254, 0.65);
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-dasharray: 45 780;
  stroke-dashoffset: 825;
  animation: netLoop 6.5s linear infinite;
}
@keyframes auraBreathe {
  0%, 100% { transform: scale(0.94); opacity: 0.7; }
  50% { transform: scale(1.08); opacity: 1; }
}
@keyframes orbWave {
  0% { transform: scale(1); opacity: 0.75; }
  100% { transform: scale(3.15); opacity: 0; }
}
@keyframes netPulse {
  0% { stroke-dashoffset: 168; opacity: 0; }
  15% { opacity: 1; }
  75% { opacity: 1; }
  100% { stroke-dashoffset: -28; opacity: 0; }
}
@keyframes netLoop {
  to { stroke-dashoffset: 0; }
}
.sk__orb-ring {
  position: absolute; border-radius: 50%;
  border: 1px solid rgba(192, 132, 252, 0.18);
}
.sk__orb-ring--1 { width: 55%; height: 55%; border-style: dashed; animation: spin 24s linear infinite; }
.sk__orb-ring--2 { width: 78%; height: 78%; animation: spin 36s linear infinite reverse; }
.sk__orb-ring--3 { width: 100%; height: 100%; border-style: dashed; animation: spin 48s linear infinite; }
.sk__orb-core {
  position: relative; z-index: 2;
  width: 32%; height: 32%; border-radius: 50%;
  display: grid; place-items: center; font-size: 28px; color: #fff;
  background: radial-gradient(circle at 35% 30%, #d8b4fe, #9333ea 55%, #3b0764);
  box-shadow: 0 0 40px rgba(168, 85, 247, 0.55), inset 0 0 20px rgba(255, 255, 255, 0.25);
  animation: corePulse 4s ease-in-out infinite;
  transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.45s ease;
}
.sk__orb:hover .sk__orb-core {
  transform: scale(1.06);
  box-shadow: 0 0 56px rgba(192, 132, 252, 0.85), inset 0 0 24px rgba(255, 255, 255, 0.35);
}
.sk__orb-chip {
  position: absolute; z-index: 3;
  width: 42px; height: 42px; border-radius: 14px;
  display: grid; place-items: center; font-size: 20px;
  background: rgba(16, 8, 32, 0.95);
  border: 1px solid rgba(192, 132, 252, 0.35);
  box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.9), 0 0 20px rgba(168, 85, 247, 0.2);
  animation: chipFloat 3s ease-in-out infinite, chipGlow 3s ease-in-out infinite;
  transition: border-color 0.35s ease, box-shadow 0.35s ease;
}
.sk__orb-chip--1 { top: 0; left: 50%; transform: translateX(-50%); color: #1ea1f2; animation-delay: 0.35s; }
.sk__orb-chip--2 { top: 20%; right: -6px; color: #61dafb; animation-delay: 0.95s; }
.sk__orb-chip--3 { bottom: 15%; right: 6%; color: #6cc24a; animation-delay: 1.55s; }
.sk__orb-chip--4 { bottom: 15%; left: 6%; color: #ffd43b; animation-delay: 2.15s; }
.sk__orb-chip--5 { top: 20%; left: -6px; color: #f7df1e; animation-delay: 2.75s; }
@keyframes chipFloat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
@keyframes chipGlow {
  0%, 100% { border-color: rgba(192, 132, 252, 0.32); box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.9), 0 0 16px rgba(168, 85, 247, 0.18); }
  50% { border-color: rgba(232, 121, 249, 0.85); box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.9), 0 0 28px rgba(192, 132, 252, 0.65); }
}
.sk__orb-chip--1:is(.sk__orb-chip--1) { animation-name: chipFloatX, chipGlow; }
@keyframes chipFloatX { 0%, 100% { transform: translateX(-50%); } 50% { transform: translateX(-50%) translateY(-6px); } }
.grad {
  background: linear-gradient(90deg, #a855f7, #c084fc 30%, #f0abfc 50%, #a855f7 70%, #c084fc);
  background-size: 200% auto;
  -webkit-background-clip: text; background-clip: text; color: transparent;
  animation: shimmer 6s linear infinite;
}
@keyframes shimmer { to { background-position: 200% center; } }
.sk__sub { margin: 18px 0 0; max-width: 540px; font-size: clamp(14px, 1vw, 15.5px); line-height: 1.6; color: #b9b3c9; }

/* ---------- Bento ---------- */
.bento {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  grid-auto-rows: minmax(0, auto);
  gap: 14px;
}
.skcard {
  --mx: 50%; --my: 50%;
  position: relative; overflow: hidden;
  padding: 20px;
  border-radius: 20px;
  background: linear-gradient(160deg, rgba(34, 18, 62, 0.75), rgba(16, 8, 32, 0.85));
  border: 1px solid rgba(255, 255, 255, 0.07);
  box-shadow: 0 24px 60px -30px rgba(0, 0, 0, 0.9), inset 0 1px 0 rgba(255, 255, 255, 0.05);
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s ease;
  isolation: isolate;
}
/* mouse-follow spotlight + gradient border */
.skcard::before {
  content: ''; position: absolute; inset: 0; z-index: -1; border-radius: inherit;
  background: radial-gradient(420px circle at var(--mx) var(--my), rgba(168, 85, 247, 0.16), transparent 45%);
  opacity: 0; transition: opacity 0.4s ease;
}
.skcard::after {
  content: ''; position: absolute; inset: 0; border-radius: inherit; padding: 1px; pointer-events: none;
  background: radial-gradient(260px circle at var(--mx) var(--my), rgba(216, 180, 254, 0.75), transparent 60%);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor; mask-composite: exclude;
  opacity: 0; transition: opacity 0.4s ease;
}
.skcard:hover { transform: translateY(-4px); }
.skcard:hover::before, .skcard:hover::after { opacity: 1; }

.skcard h3 { margin: 12px 0 0; font-family: 'Montserrat', sans-serif; font-size: 18px; font-weight: 700; color: #fff; letter-spacing: -0.01em; }
.skcard p { margin: 6px 0 0; font-size: 13.5px; line-height: 1.55; color: #b4aec4; }
.skcard p.muted { font-size: 12px; color: #9e98b0; }
.card__head { display: flex; align-items: center; gap: 10px; }
.kicker { font-size: 11px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: #a39cb6; }
.ico {
  width: 36px; height: 36px; border-radius: 11px; flex: none;
  display: inline-flex; align-items: center; justify-content: center; font-size: 16px;
  border: 1px solid rgba(255, 255, 255, 0.08);
}
.ico--sky { color: #38bdf8; background: rgba(56, 189, 248, 0.12); }
.ico--violet { color: #c084fc; background: rgba(168, 85, 247, 0.14); }
.ico--green { color: #34d399; background: rgba(52, 211, 153, 0.12); }
.ico--cyan { color: #61dafb; background: rgba(97, 218, 251, 0.12); }
.ico--indigo { color: #a5b4fc; background: rgba(129, 140, 248, 0.14); }

/* layout */
.bento { grid-auto-flow: dense; }
.card--sf { grid-column: span 5; grid-row: span 3; display: flex; flex-direction: column; }
.card--ai { grid-column: span 4; }
.card--look { grid-column: span 3; grid-row: span 3; display: flex; flex-direction: column; }
.card--mern { grid-column: span 2; }
.card--int { grid-column: span 2; }
.card--num { grid-column: span 4; display: grid; grid-template-columns: 1fr 1fr; align-items: center; }
/* second row: mern + int share the AI column width (4) */
@media (min-width: 1101px) {
  .card--mern, .card--int { padding: 22px; }
  .card--mern h3, .card--int h3 { font-size: 17px; }
  .card--mern p { font-size: 13px; }
}

/* Salesforce visual */
.sf-vis { position: relative; flex: 1; min-height: 160px; margin: 12px 0 4px; display: grid; place-items: center; }
.sf-vis__ring { position: absolute; border-radius: 50%; border: 1px dashed rgba(192, 132, 252, 0.3); }
.sf-vis__ring--1 { width: 100px; height: 100px; animation: spin 30s linear infinite; }
.sf-vis__ring--2 { width: 200px; height: 200px; border-style: solid; border-color: rgba(192, 132, 252, 0.14); }
.sf-vis__core {
  position: relative; z-index: 1; width: 72px; height: 72px; border-radius: 50%;
  display: grid; place-items: center;
  background: radial-gradient(circle at 35% 30%, #d8b4fe, #9333ea 45%, #3b0764);
  box-shadow: 0 0 50px rgba(168, 85, 247, 0.6), inset 0 0 20px rgba(255, 255, 255, 0.25);
  animation: corePulse 4s ease-in-out infinite;
}
.sf-vis__core img { width: 42px; }
@keyframes corePulse { 50% { box-shadow: 0 0 80px rgba(168, 85, 247, 0.85), inset 0 0 24px rgba(255, 255, 255, 0.35); } }
.sf-vis__orbit { position: absolute; width: 200px; height: 200px; animation: spin 40s linear infinite; }
.sf-vis__chip {
  position: absolute; left: 50%; top: 50%;
  transform: rotate(var(--a)) translate(100px) rotate(calc(-1 * var(--a)));
}
.sf-vis__chip span {
  display: block; transform: translate(-50%, -50%);
  padding: 5px 11px; border-radius: 999px; white-space: nowrap;
  font-size: 12px; font-weight: 600; color: #f1ecfb;
  background: rgba(24, 10, 46, 0.95); border: 1px solid rgba(192, 132, 252, 0.35);
  box-shadow: 0 6px 18px -6px rgba(0, 0, 0, 0.8);
  animation: counter 40s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }
.sf-vis__chip span { animation-name: counter; }
@keyframes counter { from { transform: translate(-50%, -50%) rotate(0deg); } to { transform: translate(-50%, -50%) rotate(-360deg); } }

.chips { display: flex; flex-wrap: wrap; gap: 8px; margin: 10px 0 0; padding: 0; list-style: none; }
.chips li {
  padding: 6px 12px; border-radius: 999px; font-size: 12.5px; color: #ddd6ee;
  background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.08);
}

/* AI terminal */
.term {
  margin-top: 16px; border-radius: 14px; overflow: hidden;
  background: rgba(6, 2, 14, 0.7); border: 1px solid rgba(255, 255, 255, 0.07);
  font-family: ui-monospace, 'JetBrains Mono', Consolas, monospace; font-size: 13.5px;
}
.term__bar { display: flex; align-items: center; gap: 6px; padding: 9px 12px; border-bottom: 1px solid rgba(255, 255, 255, 0.06); }
.term__bar i { width: 9px; height: 9px; border-radius: 50%; background: #3f3a4f; }
.term__bar i:nth-child(1) { background: #f87171; } .term__bar i:nth-child(2) { background: #fbbf24; } .term__bar i:nth-child(3) { background: #34d399; }
.term__bar span { margin-left: 8px; font-size: 11.5px; color: #8a849b; }
.term p { margin: 0; padding: 12px 14px 0; color: #e5e0f0; white-space: nowrap; overflow: hidden; }
.term p.term__out { padding: 8px 14px 12px; color: #34d399; font-size: 12.5px; }
.c-v { color: #c084fc; } .c-s { color: #fcd34d; }
.caret { display: inline-block; width: 7px; height: 15px; margin: 0 1px -2px; background: #c084fc; animation: blink 1s steps(1) infinite; }
@keyframes blink { 50% { opacity: 0; } }

/* Looking for */
.checks { margin: 14px 0 0; padding: 0; list-style: none; display: grid; gap: 10px; }
.checks li { display: flex; gap: 10px; font-size: 13.5px; line-height: 1.45; color: #d6d0e4; }
.checks i {
  flex: none; width: 20px; height: 20px; border-radius: 50%; margin-top: 1px;
  display: inline-flex; align-items: center; justify-content: center; font-size: 10px;
  color: #0c0619; background: linear-gradient(135deg, #c084fc, #a855f7);
}
.look__cta { margin-top: auto; padding-top: 16px; display: grid; gap: 8px; }
.skbtn {
  position: relative; overflow: hidden;
  display: inline-flex; align-items: center; justify-content: center; gap: 10px;
  height: 42px; border-radius: 999px; font-size: 14px; font-weight: 600; color: #fff; text-decoration: none;
  transition: transform 0.3s ease, box-shadow 0.3s ease, background 0.3s ease;
}
.btn--primary { background: linear-gradient(90deg, #a21caf, #9333ea 45%, #a855f7); box-shadow: 0 10px 30px -10px rgba(168, 85, 247, 0.8); }
.btn--primary:hover { color: #fff; transform: translateY(-2px); box-shadow: 0 14px 36px -8px rgba(168, 85, 247, 0.95); }
.btn--primary i { font-size: 13px; transition: transform 0.3s ease; }
.btn--primary:hover i { transform: translateX(4px); }
.btn--ghost { border: 1px solid rgba(192, 132, 252, 0.45); background: rgba(168, 85, 247, 0.06); }
.btn--ghost:hover { color: #fff; background: rgba(168, 85, 247, 0.18); }

/* MERN stack */
.stack { display: flex; margin-top: 16px; }
.stack__item {
  width: 40px; height: 40px; border-radius: 50%; margin-left: -8px;
  display: grid; place-items: center;
  background: #1a0e2e; border: 2px solid #0f0820;
  box-shadow: 0 4px 12px -4px rgba(0, 0, 0, 0.8);
  transition: transform 0.3s ease;
}
.stack__item:first-child { margin-left: 0; }
.stack__item img { width: 22px; height: 22px; }
.stack__item:nth-child(2) img { filter: invert(1); }
.card--mern:hover .stack__item { transform: translateY(-4px); }
.card--mern:hover .stack__item:nth-child(2) { transition-delay: 0.04s; }
.card--mern:hover .stack__item:nth-child(3) { transition-delay: 0.08s; }
.card--mern:hover .stack__item:nth-child(4) { transition-delay: 0.12s; }
.card--mern:hover .stack__item:nth-child(5) { transition-delay: 0.16s; }

/* Integration flow */
.flow { display: flex; align-items: center; margin: 16px 0 6px; }
.flow__node {
  flex: none; height: 30px; padding: 0 10px; border-radius: 9px;
  display: inline-flex; align-items: center; font-size: 11.5px; font-weight: 700; color: #ddd6ee;
  background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.1);
}
.flow__node--hub { width: 34px; height: 34px; padding: 0; justify-content: center; border-radius: 50%; color: #fff; background: linear-gradient(135deg, #9333ea, #6366f1); box-shadow: 0 0 18px rgba(147, 51, 234, 0.7); }
.flow__line { position: relative; flex: 1; height: 2px; margin: 0 4px; background: rgba(192, 132, 252, 0.2); overflow: hidden; border-radius: 2px; }
.flow__line i { position: absolute; top: 0; left: -30%; width: 30%; height: 100%; background: linear-gradient(90deg, transparent, #e9d5ff, transparent); animation: packet 1.8s linear infinite; }
.flow__line:last-of-type i { animation-delay: 0.9s; }
@keyframes packet { to { left: 100%; } }

/* Numbers */
.num { text-align: left; }
.num + .num { padding-left: 20px; border-left: 1px solid rgba(255, 255, 255, 0.08); }
.num b { display: block; font-family: 'Montserrat', sans-serif; font-size: clamp(28px, 2.5vw, 38px); font-weight: 800; line-height: 1; color: #fff; }
.num b span { color: #c084fc; }
.num small { display: block; margin-top: 6px; font-size: 12.5px; color: #a8a1ba; }

/* ---------- Marquee ---------- */
.marquee {
  margin-top: clamp(16px, 2vh, 22px); overflow: hidden;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
}
.marquee__track { display: flex; gap: 12px; width: max-content; animation: marquee 38s linear infinite; }
.marquee:hover .marquee__track { animation-play-state: paused; }
@keyframes marquee { to { transform: translateX(calc(-50% - 6px)); } }
.marquee__item {
  display: inline-flex; align-items: center; gap: 9px;
  height: 38px; padding: 0 15px; border-radius: 999px; white-space: nowrap;
  font-size: 13px; font-weight: 500; color: #ddd6ee;
  background: rgba(255, 255, 255, 0.035); border: 1px solid rgba(255, 255, 255, 0.07);
}
.marquee__item img { width: 18px; height: 18px; }
.marquee__item i { font-size: 16px; color: #fff; }

/* ---------- Entrance ---------- */
.ani { opacity: 0; transform: translateY(26px); transition: opacity 0.8s ease, transform 0.9s cubic-bezier(0.16, 1, 0.3, 1); transition-delay: calc(var(--i) * 80ms); }
.is-in .ani { opacity: 1; transform: none; }
.is-in .skcard.ani:hover { transform: translateY(-4px); transition-delay: 0s; }

/* ---------- Responsive ---------- */
@media (max-width: 1100px) {
  .sk__head { grid-template-columns: 1fr; gap: 24px; align-items: start; }
  .sk__head-r { min-height: 240px; }
  .sk__orb { width: 240px; height: 240px; }
  .card--sf { grid-column: span 12; grid-row: auto; }
  .card--ai { grid-column: span 6; }
  .card--look { grid-column: span 6; grid-row: span 2; }
  .card--mern, .card--int { grid-column: span 3; }
  .card--num { grid-column: span 12; }
}
@media (max-width: 860px) {
  .sk { min-height: auto; padding: clamp(40px, 6vh, 64px) 0; }
  .card--ai, .card--look { grid-column: span 12; }
  .card--mern, .card--int { grid-column: span 6; }
  .card--look { grid-row: auto; }
  .sf-vis { min-height: 220px; }
}
@media (max-width: 560px) {
  .sk__wrap { padding: 0 16px; }
  .sk__head-r { display: none; }
  .bento { grid-template-columns: 1fr; gap: 12px; }
  .card--sf, .card--ai, .card--look, .card--mern, .card--int, .card--num { grid-column: auto; grid-row: auto; }
  .skcard { padding: 18px; border-radius: 18px; }
  .sk__title { font-size: clamp(1.7rem, 8vw, 2.4rem); line-height: 1.12; }
  .sk__sub { font-size: 13.5px; line-height: 1.55; }
  .sk__meta { gap: 8px 14px; margin-top: 16px; }
  .sk__meta span { font-size: 12px; }
  .sf-vis { min-height: 210px; }
  .sf-vis__ring--2, .sf-vis__orbit { width: 180px; height: 180px; }
  .sf-vis__chip { transform: rotate(var(--a)) translate(90px) rotate(calc(-1 * var(--a))); }
  .sf-vis__chip span { font-size: 11px; padding: 4px 9px; }
  .skcard h3 { font-size: 17px; }
  .card--num { grid-template-columns: 1fr 1fr; gap: 10px; }
  .num + .num { padding-left: 14px; }
  .marquee__item { height: 34px; padding: 0 13px; font-size: 12px; }
}

@media (prefers-reduced-motion: reduce) {
  .grad, .sf-vis__ring--1, .sf-vis__orbit, .sf-vis__chip span, .sf-vis__core, .caret, .flow__line i, .marquee__track,
  .sk__orb-ring, .sk__orb-core, .sk__orb-chip, .sk__orb-aura, .sk__orb-beam, .sk__orb-pulse, .sk__net-pulses line, .sk__net-loop { animation: none !important; }
  .ani { opacity: 1; transform: none; transition: none; }
}
</style>
