<template>
  <header id="header" class="hero" ref="hero" @mousemove="onMove" @mouseleave="resetMove">

    <!-- ===== Background ===== -->
    <div class="bg" aria-hidden="true">
      <div class="bg__glow bg__glow--a"></div>
      <div class="bg__glow bg__glow--b"></div>
      <span v-for="d in dust" :key="'d' + d.id" class="dust"
            :style="{ left: d.x + '%', top: d.y + '%', width: d.s + 'px', height: d.s + 'px', animationDelay: d.delay + 's', animationDuration: d.dur + 's' }"></span>
    </div>

    <!-- ===== Scene (reference artwork + live layers) ===== -->
    <div class="scene" :style="layer(-12)">
      <div class="scene__frame">
        <img src="../assets/hero-scene.jpg" alt="Shakir Ayoub, Senior Consultant and Salesforce developer, at his desk" class="scene__img" />

        <!-- monitor: live coding IDE & terminal -->
        <div class="fx fx-editor">
          <div class="fx-editor__track">
            <div v-for="(line, idx) in codeLines.concat(codeLines)" :key="'cl' + idx" class="fx-editor__line" :class="{ 'is-active': idx % 10 === 4 }">
              <span class="ln">{{ (idx % codeLines.length) + 1 }}</span>
              <span class="lc" v-html="line"></span>
            </div>
          </div>
          <span class="fx-editor__cursor"></span>
        </div>

        <div class="fx fx-term">
          <div class="fx-term__bar"><i></i><i></i><i></i><span>zsh — agentforce</span></div>
          <div class="fx-term__body">
            <div class="fx-term__track">
              <p v-for="(t, idx) in termLines.concat(termLines)" :key="'tl' + idx" :class="t.cls">{{ t.text }}</p>
            </div>
          </div>
          <span class="fx-term__prompt">$ <i class="fx-term__blink"></i></span>
        </div>

        <span class="fx fx-screen"></span>
        <!-- city window lights -->
        <span v-for="c in cityLights" :key="'c' + c.id" class="fx-city"
              :style="{ left: c.x + '%', top: c.y + '%', animationDelay: c.delay + 's', animationDuration: c.dur + 's', background: c.color, color: c.color }"></span>
        <!-- globe -->
        <span class="fx fx-globe"><span></span></span>
        <!-- neon signs / LEDs -->
        <span class="fx fx-sf"></span>
        <span class="fx fx-led fx-led--1"></span>
        <span class="fx fx-led fx-led--2"></span>
        <span class="fx fx-react"></span>
        <span class="fx fx-js"></span>
        <span class="fx fx-laptop"></span>
        <span class="fx fx-books"></span>
        <!-- coffee steam -->
        <span class="fx-mug-heat"></span>
        <span class="fx-steam">
          <i></i><i></i><i></i><i></i><i></i>
        </span>
        <!-- desk lamp glow on the globe base -->
        <span class="fx fx-lamp"></span>
        <span class="fx fx-sweep"></span>
      </div>
    </div>

    <svg class="waves waves--left" viewBox="0 0 700 260" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="hwL" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stop-color="#7c3aed" stop-opacity="0.9" />
          <stop offset="0.55" stop-color="#8b5cf6" stop-opacity="0.35" />
          <stop offset="1" stop-color="#8b5cf6" stop-opacity="0" />
        </linearGradient>
      </defs>
      <path v-for="i in 14" :key="i" class="wave" :style="{ opacity: 0.18 + i * 0.05, animationDelay: (i * -0.9) + 's' }"
            :d="`M0,${40 + i * 6} C140,${60 + i * 6} 260,${150 + i * 5} 420,${190 + i * 3} S640,${230 + i * 2} 700,${232 + i * 2}`" />
    </svg>
    <svg class="waves waves--right" viewBox="0 0 900 200" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="hwR" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stop-color="#a855f7" stop-opacity="0" />
          <stop offset="0.6" stop-color="#a855f7" stop-opacity="0.7" />
          <stop offset="1" stop-color="#c084fc" stop-opacity="1" />
        </linearGradient>
      </defs>
      <path d="M0,200 C300,190 600,150 900,40" class="arc" />
      <path d="M0,200 C300,192 600,160 900,70" class="arc arc--soft" />
    </svg>

    <!-- ===== Canvas: 1672×941 reference, scaled to fit one screen ===== -->
    <div class="canvas">
      <div class="copy">
        <span class="hbadge rise" style="--d:0">
          <span class="hbadge__dot"><span></span></span>
          Available for Opportunities
        </span>

        <h1 class="title">
          <span class="sr-name">Shakir Ayoub, Senior Consultant: Salesforce &amp; Full-Stack Developer. </span>
          <span class="line"><span style="--d:1">Building Scalable</span></span>
          <span class="line"><span style="--d:2">Products &amp; Intelligent</span></span>
          <span class="line line--last"><span style="--d:3" class="title__grad">Cloud Solutions</span>
            <svg class="title__swoosh" viewBox="0 0 130 16" aria-hidden="true">
              <path d="M2,13 C40,6 90,4 128,6" />
              <path d="M30,15 C60,10 95,9 120,10" class="thin" />
            </svg>
          </span>
        </h1>

        <p class="hlead rise" style="--d:4">
          Full-Stack Developer &amp; Salesforce Expert with 5+ years of
          experience, crafting enterprise applications, AI-driven
          solutions, and seamless digital experiences.
        </p>

        <div class="pills rise" style="--d:5">
          <div><i class="fa-brands fa-salesforce pi pi--sf"></i><span>Salesforce</span></div>
          <div><i class="fa-brands fa-react pi pi--react"></i><span>React</span></div>
          <div><i class="fa-brands fa-node-js pi pi--node"></i><span>Node.js</span></div>
          <div><span class="pi pi--ai">AI</span><span>Agentforce</span></div>
        </div>

        <div class="ctas rise" style="--d:6">
          <router-link to="/#portfolio" class="hbtn hbtn--primary">
            View Projects <i class="fa-solid fa-arrow-right"></i>
          </router-link>
          <a href="/Shakir_Ayoub_B.docx" download class="hbtn hbtn--outline">
            <svg viewBox="0 0 14 16" aria-hidden="true"><path d="M2 1.8v12.4L12.5 8z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>
            Watch Intro
          </a>
        </div>
      </div>

      <div class="stats">
        <div v-for="(s, i) in stats" :key="i" class="stat rise" :style="{ '--d': 7 + i }">
          <span class="stat__icon" v-html="s.svg"></span>
          <span class="stat__copy">
            <b :class="{ big: s.value !== null }">{{ s.value !== null ? s.shown + '+' : s.title }}</b>
            <small>{{ s.label }}</small>
          </span>
        </div>
      </div>
    </div>
  </header>
</template>

<script>
const stroke = 'fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"'
const ICONS = {
  code: `<svg viewBox="0 0 40 40" ${stroke}><path d="M12 5h16a7 7 0 0 1 7 7v16a7 7 0 0 1-7 7H12a7 7 0 0 1-7-7V12a7 7 0 0 1 7-7z"/><path d="M16 15l-5 5 5 5M24 15l5 5-5 5M22 13l-4 14"/></svg>`,
  layers: `<svg viewBox="0 0 40 40" ${stroke}><path d="M20 5l15 8-15 8-15-8z"/><path d="M5 20l15 8 15-8"/><path d="M5 27l15 8 15-8"/></svg>`,
  cloud: `<svg viewBox="0 0 40 40" ${stroke}><path d="M11 31h19a7 7 0 0 0 .8-13.95A10 10 0 0 0 11.6 15 8 8 0 0 0 11 31z"/></svg>`,
  atom: `<svg viewBox="0 0 40 40" ${stroke}><circle cx="20" cy="20" r="2.6" fill="currentColor"/><ellipse cx="20" cy="20" rx="16" ry="6.5"/><ellipse cx="20" cy="20" rx="16" ry="6.5" transform="rotate(60 20 20)"/><ellipse cx="20" cy="20" rx="16" ry="6.5" transform="rotate(120 20 20)"/></svg>`,
  sparkle: `<svg viewBox="0 0 40 40" ${stroke}><path d="M17 8c1.2 7.5 4.5 10.8 12 12-7.5 1.2-10.8 4.5-12 12-1.2-7.5-4.5-10.8-12-12 7.5-1.2 10.8-4.5 12-12z"/><path d="M31 3c.5 3 1.9 4.5 5 5-3.1.5-4.5 2-5 5-.5-3-1.9-4.5-5-5 3.1-.5 4.5-2 5-5z"/></svg>`
}

export default {
  name: 'Header',
  data() {
    return {
      raf: null,
      mx: 0,
      my: 0,
      dust: [],
      cityLights: [],
      codeLines: [
        '<span class="k">import</span> { <span class="v">LightningElement</span>, <span class="v">wire</span> } <span class="k">from</span> <span class="s">\'lwc\'</span>;',
        '<span class="k">import</span> <span class="f">runAgentAction</span> <span class="k">from</span> <span class="s">\'@salesforce/apex/AgentCtrl.run\'</span>;',
        '',
        '<span class="k">export default class</span> <span class="t">CloudAssistant</span> <span class="k">extends</span> <span class="t">LightningElement</span> {',
        '  <span class="k">@wire</span>(<span class="f">runAgentAction</span>, { <span class="v">orgId</span>: <span class="s">\'$recordId\'</span> })',
        '  <span class="k">async</span> <span class="f">handleStream</span>({ <span class="v">data</span>, <span class="v">error</span> }) {',
        '    <span class="k">if</span> (<span class="v">data</span>?.<span class="v">status</span> === <span class="s">\'READY\'</span>) {',
        '      <span class="k">await</span> <span class="k">this</span>.<span class="f">dispatchSync</span>(<span class="v">data</span>.<span class="v">payload</span>);',
        '    }',
        '  }',
        '}'
      ],
      termLines: [
        { text: '$ sf project deploy start', cls: 't-cmd' },
        { text: '✓ Deployed ApexClass AgentCtrl (312ms)', cls: 't-ok' },
        { text: '✓ LWC CloudAssistant compiled', cls: 't-ok' },
        { text: '$ node server.js --prod', cls: 't-cmd' },
        { text: '⚡ API Gateway listening :8080', cls: 't-info' },
        { text: '✓ Agentforce webhook 200 OK', cls: 't-ok' },
        { text: '● Watching live telemetry...', cls: 't-dim' }
      ],
      stats: [
        { svg: ICONS.code, value: 5, shown: 0, label: 'Years of Experience' },
        { svg: ICONS.layers, value: 20, shown: 0, label: 'Projects Delivered' },
        { svg: ICONS.cloud, value: null, title: 'Salesforce', label: 'Platform Developer' },
        { svg: ICONS.atom, value: null, title: 'MERN Stack', label: 'Full-Stack Expertise' },
        { svg: ICONS.sparkle, value: null, title: 'AI & Agentforce', label: 'AI-Powered Solutions' }
      ]
    }
  },
  mounted() {
    this.loadFont()
    const r = (a, b) => a + Math.random() * (b - a)
    this.dust = Array.from({ length: 34 }, (_, id) => ({
      id, x: r(0, 100), y: r(10, 95), s: r(0.8, 2.6), delay: r(0, 8), dur: r(6, 12)
    }))
    // window area of the scene (percent of the scene frame), avoiding the monitors
    const colors = ['#fde68a', '#fcd34d', '#e0e7ff', '#c4b5fd', '#fbcfe8']
    this.cityLights = Array.from({ length: 46 }, (_, id) => {
      const x = r(3, 54)
      const y = x > 19 && x < 57 ? r(24, 36) : r(26, 44)
      return { id, x, y, delay: r(0, 6), dur: r(2.5, 6), color: colors[id % colors.length] }
    })
    this.countUp()
  },
  beforeUnmount() {
    cancelAnimationFrame(this.raf)
  },
  methods: {
    loadFont() {
      if (document.getElementById('font-hero')) return
      const l = document.createElement('link')
      l.id = 'font-hero'
      l.rel = 'stylesheet'
      l.href = 'https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700;800&family=Inter:wght@400;500;600&display=swap'
      document.head.appendChild(l)
    },
    onMove(e) {
      if (window.innerWidth < 1024) return
      const r = this.$refs.hero.getBoundingClientRect()
      this.mx = (e.clientX - r.left) / r.width - 0.5
      this.my = (e.clientY - r.top) / r.height - 0.5
    },
    resetMove() { this.mx = 0; this.my = 0 },
    layer(depth) {
      return { '--px': (this.mx * depth).toFixed(2) + 'px', '--py': (this.my * depth).toFixed(2) + 'px' }
    },
    countUp() {
      const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const items = this.stats.filter(s => s.value !== null)
      if (reduce) { items.forEach(s => { s.shown = s.value }); return }
      const start = performance.now() + 1200
      const dur = 1400
      const tick = now => {
        const t = Math.min(Math.max((now - start) / dur, 0), 1)
        const e = 1 - Math.pow(1 - t, 3)
        items.forEach(s => { s.shown = Math.round(s.value * e) })
        if (t < 1) this.raf = requestAnimationFrame(tick)
      }
      this.raf = requestAnimationFrame(tick)
    }
  }
}
</script>

<style scoped>
/*
  Desktop: everything is laid out on the 1672×941 reference and sized in --u,
  one reference pixel scaled so the whole hero fits exactly one screen.
*/
.hero {
  --u: min(calc(100vw / 1672), calc(100vh / 941));
  --ink: #0c0619;
  position: relative;
  height: 100vh;
  height: 100svh;
  overflow: hidden;
  background: radial-gradient(120% 90% at 20% 30%, #150a2c 0%, var(--ink) 60%);
  color: #f5f3fb;
  font-family: 'Inter', 'Roboto', system-ui, sans-serif;
}
@supports (height: 100svh) {
  .hero { --u: min(calc(100vw / 1672), calc(100svh / 941)); }
}

/* ---------- Background ---------- */
.bg { position: absolute; inset: 0; pointer-events: none; }
.bg__glow { position: absolute; border-radius: 999px; filter: blur(120px); }
.bg__glow--a { width: 40vw; height: 40vw; left: -12vw; top: 10%; background: rgba(76, 29, 149, 0.3); }
.bg__glow--b { width: 50vw; height: 30vw; left: 15%; bottom: -18vw; background: rgba(124, 58, 237, 0.22); }
.dust {
  position: absolute; border-radius: 999px; background: #e9d5ff; box-shadow: 0 0 6px #a855f7;
  opacity: 0; animation: drift 8s ease-in-out infinite;
}
@keyframes drift {
  0% { opacity: 0; transform: translate(0, 0); }
  30% { opacity: 0.7; }
  100% { opacity: 0; transform: translate(14px, -60px); }
}

/* ---------- Scene ---------- */
.scene {
  position: absolute; z-index: 1;
  right: 0;
  top: calc(50% - var(--u) * 470.5 + var(--u) * 92);
  width: calc(var(--u) * 1072);
  height: calc(var(--u) * 700);
  translate: var(--px, 0px) var(--py, 0px);
  transition: translate 0.8s ease-out;
  -webkit-mask-image:
    linear-gradient(90deg, transparent 0%, rgba(0, 0, 0, 0.45) 14%, #000 28%),
    linear-gradient(180deg, transparent 0%, #000 6%, #000 88%, transparent 100%);
  -webkit-mask-composite: source-in;
  mask-image:
    linear-gradient(90deg, transparent 0%, rgba(0, 0, 0, 0.45) 14%, #000 28%),
    linear-gradient(180deg, transparent 0%, #000 6%, #000 88%, transparent 100%);
  mask-composite: intersect;
  animation: sceneIn 1.8s cubic-bezier(0.16, 1, 0.3, 1) both;
}
@keyframes sceneIn { from { opacity: 0; transform: scale(1.06); filter: blur(12px) brightness(0.6); } to { opacity: 1; transform: none; filter: none; } }
.scene__frame {
  position: absolute; inset: 0;
  transform-origin: 62% 40%;
  animation: kenburns 24s ease-in-out 1.8s infinite alternate;
}
@keyframes kenburns { from { transform: scale(1); } to { transform: scale(1.05) translate(-0.6%, 0.4%); } }
.scene__img { width: 100%; height: 100%; display: block; }

/* live layers, positioned in % of the 1072×700 scene */
.fx { position: absolute; pointer-events: none; }

/* Left monitor: live scrolling syntax-highlighted IDE inside bezel & behind laptop lid */
.fx-editor {
  left: 28.5%; top: 40.4%; width: 11.3%; height: 18.4%;
  overflow: hidden;
  padding: calc(var(--u) * 3) calc(var(--u) * 4);
  background: rgba(13, 10, 28, 0.88);
  transform: perspective(650px) rotateY(14deg) skewY(2.8deg);
  transform-origin: left top;
  clip-path: polygon(0 0, 100% 0, 100% 100%, 44% 100%, 44% 72%, 0 72%);
  font-family: ui-monospace, 'SF Mono', 'JetBrains Mono', Consolas, monospace;
  font-size: calc(var(--u) * 3.1);
  line-height: 1.48;
  opacity: 0.92;
  -webkit-mask-image: linear-gradient(180deg, transparent, #000 10%, #000 88%, transparent);
  mask-image: linear-gradient(180deg, transparent, #000 10%, #000 88%, transparent);
}
.fx-editor__track {
  animation: editorScroll 16s linear infinite;
}
.fx-editor__line {
  display: flex; gap: calc(var(--u) * 3); white-space: nowrap;
  padding: 0 calc(var(--u) * 2);
}
.fx-editor__line.is-active {
  background: rgba(168, 85, 247, 0.22);
  box-shadow: inset calc(var(--u) * 1) 0 0 #c084fc;
}
.fx-editor__line .ln { color: rgba(167, 155, 198, 0.4); min-width: calc(var(--u) * 7); text-align: right; }
.fx-editor__line .lc { color: rgba(226, 221, 240, 0.9); }
.fx-editor__line :deep(.k) { color: #c084fc; }
.fx-editor__line :deep(.t) { color: #fde68a; }
.fx-editor__line :deep(.f) { color: #38bdf8; }
.fx-editor__line :deep(.v) { color: #f472b6; }
.fx-editor__line :deep(.s) { color: #34d399; }
.fx-editor__cursor {
  position: absolute; left: 58%; top: 44%;
  width: calc(var(--u) * 1.1); height: calc(var(--u) * 4.5);
  background: #e879f9;
  animation: termBlink 0.9s steps(1) infinite;
}
@keyframes editorScroll {
  0% { transform: translateY(0); }
  100% { transform: translateY(-50%); }
}

/* Right monitor: compact translucent terminal inside desktop screen */
.fx-term {
  left: 42.3%; top: 43.4%; width: 10.5%; height: 12.6%;
  overflow: hidden;
  display: flex; flex-direction: column;
  background: rgba(12, 10, 24, 0.76);
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: calc(var(--u) * 2.5);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
  transform: perspective(650px) rotateY(-8deg) skewY(-0.6deg);
  font-family: ui-monospace, 'SF Mono', 'JetBrains Mono', Consolas, monospace;
  opacity: 0.9;
}
.fx-term__bar {
  display: flex; align-items: center; gap: calc(var(--u) * 2);
  padding: calc(var(--u) * 2) calc(var(--u) * 4);
  background: rgba(255, 255, 255, 0.06);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}
.fx-term__bar i {
  width: calc(var(--u) * 2.2); height: calc(var(--u) * 2.2); border-radius: 50%;
  background: rgba(248, 113, 113, 0.85);
}
.fx-term__bar i:nth-child(2) { background: rgba(251, 191, 36, 0.85); }
.fx-term__bar i:nth-child(3) { background: rgba(52, 211, 153, 0.85); }
.fx-term__bar span {
  margin-left: calc(var(--u) * 2);
  font-size: calc(var(--u) * 2.8); color: rgba(226, 221, 240, 0.6);
}
.fx-term__body {
  flex: 1; overflow: hidden;
  padding: calc(var(--u) * 2.5) calc(var(--u) * 4);
  font-size: calc(var(--u) * 2.9); line-height: 1.48;
}
.fx-term__track { animation: editorScroll 13s linear infinite; }
.fx-term__track p { margin: 0; white-space: nowrap; }
.fx-term__track .t-cmd { color: #e2ddf0; }
.fx-term__track .t-ok { color: #34d399; }
.fx-term__track .t-info { color: #38bdf8; }
.fx-term__track .t-dim { color: #c084fc; }
.fx-term__prompt {
  display: flex; align-items: center; gap: calc(var(--u) * 2);
  padding: calc(var(--u) * 1.5) calc(var(--u) * 4) calc(var(--u) * 2);
  font-size: calc(var(--u) * 3); color: #34d399;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}
.fx-term__blink {
  display: inline-block; width: calc(var(--u) * 2.2); height: calc(var(--u) * 3.8);
  background: #34d399;
  animation: termBlink 1s steps(1) infinite;
}
@keyframes termBlink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }

.fx-screen {
  left: 18%; top: 33%; width: 40%; height: 32%;
  background: radial-gradient(50% 60% at 50% 50%, rgba(129, 140, 248, 0.35), transparent 70%);
  mix-blend-mode: screen; filter: blur(8px);
  animation: flicker 6s steps(1) infinite, breathe 4s ease-in-out infinite;
}
@keyframes flicker { 0%, 100% { opacity: 0.8; } 47% { opacity: 0.8; } 48% { opacity: 0.55; } 49% { opacity: 0.85; } 82% { opacity: 0.75; } }
@keyframes breathe { 0%, 100% { filter: blur(8px); } 50% { filter: blur(12px); } }

.fx-city {
  position: absolute; width: 2px; height: 2px; border-radius: 1px;
  box-shadow: 0 0 4px currentColor; opacity: 0;
  animation: cityBlink 4s ease-in-out infinite;
}
@keyframes cityBlink { 0%, 100% { opacity: 0; } 40%, 60% { opacity: 0.9; } }

.fx-globe {
  left: 1.6%; top: 41.7%; width: 17%; height: 26%;
  border-radius: 50%; overflow: hidden;
  mix-blend-mode: screen;
  box-shadow: 0 0 40px 6px rgba(192, 132, 252, 0.35);
  animation: globePulse 4s ease-in-out infinite;
}
.fx-globe span {
  position: absolute; inset: -20%;
  background: conic-gradient(from 0deg, transparent 0 70%, rgba(216, 180, 254, 0.55) 80%, transparent 90%);
  animation: globeSpin 6s linear infinite;
}
@keyframes globeSpin { to { transform: rotate(360deg); } }
@keyframes globePulse { 0%, 100% { box-shadow: 0 0 30px 4px rgba(192, 132, 252, 0.25); } 50% { box-shadow: 0 0 60px 12px rgba(192, 132, 252, 0.5); } }

.fx-sf {
  left: 70%; top: 7%; width: 15%; height: 19%;
  background: radial-gradient(50% 50% at 50% 50%, rgba(56, 189, 248, 0.55), transparent 70%);
  mix-blend-mode: screen; filter: blur(10px);
  animation: neon 3.2s ease-in-out infinite;
}
.fx-react {
  left: 87%; top: 8%; width: 9%; height: 13%;
  background: radial-gradient(50% 50% at 50% 50%, rgba(168, 85, 247, 0.6), transparent 70%);
  mix-blend-mode: screen; filter: blur(8px);
  animation: neon 4s ease-in-out 1s infinite;
}
.fx-js {
  left: 90%; top: 26%; width: 8%; height: 11%;
  background: radial-gradient(50% 50% at 50% 50%, rgba(74, 222, 128, 0.55), transparent 70%);
  mix-blend-mode: screen; filter: blur(8px);
  animation: neon 3.6s ease-in-out 0.5s infinite;
}
@keyframes neon { 0%, 100% { opacity: 0.35; } 50% { opacity: 1; } 52% { opacity: 0.55; } 54% { opacity: 1; } }

.fx-led {
  left: 60%; width: 40%; height: 6%;
  background: radial-gradient(60% 50% at 50% 50%, rgba(251, 191, 120, 0.55), transparent 70%);
  mix-blend-mode: screen; filter: blur(6px);
  animation: led 5s ease-in-out infinite;
}
.fx-led--1 { top: 9%; }
.fx-led--2 { top: 22.5%; animation-delay: -2.5s; }
@keyframes led { 0%, 100% { opacity: 0.4; } 50% { opacity: 0.95; } }

.fx-laptop {
  left: 20%; top: 64%; width: 10%; height: 13%;
  background: radial-gradient(50% 50% at 50% 50%, rgba(192, 132, 252, 0.7), transparent 70%);
  mix-blend-mode: screen; filter: blur(6px);
  animation: led 3s ease-in-out infinite;
}
.fx-books {
  left: 71%; top: 76%; width: 12%; height: 21%;
  background: linear-gradient(90deg, transparent, rgba(192, 132, 252, 0.55) 60%, transparent);
  mix-blend-mode: screen; filter: blur(8px);
  animation: led 4.2s ease-in-out -1s infinite;
}
.fx-lamp {
  left: 3%; top: 74%; width: 13%; height: 10%;
  background: radial-gradient(50% 50% at 50% 50%, rgba(253, 224, 171, 0.6), transparent 70%);
  mix-blend-mode: screen; filter: blur(6px);
  animation: led 3.4s ease-in-out infinite;
}
.fx-sweep {
  inset: 0; mix-blend-mode: overlay;
  background: linear-gradient(105deg, transparent 40%, rgba(255, 255, 255, 0.25) 50%, transparent 60%);
  background-size: 260% 100%; background-position: 160% 0;
  animation: sweep 2.4s ease-out 1.2s both;
}
@keyframes sweep { to { background-position: -110% 0; } }

/* coffee steam */
.fx-mug-heat {
  position: absolute;
  left: 40.8%; top: 71.0%; width: 6.2%; height: 1.6%;
  border-radius: 50%;
  background: radial-gradient(50% 50% at 50% 50%, rgba(255, 232, 214, 0.42), rgba(233, 213, 255, 0.18) 60%, transparent 80%);
  mix-blend-mode: screen;
  filter: blur(3px);
  pointer-events: none;
  animation: led 3.2s ease-in-out infinite;
}
.fx-steam {
  position: absolute;
  left: 40.4%; top: 51%; width: 7.2%; height: 21%;
  pointer-events: none;
  mix-blend-mode: screen;
}
.fx-steam i {
  position: absolute; bottom: 0; left: 38%;
  width: 24%; height: 68%;
  border-radius: 50% 50% 40% 40%;
  background: radial-gradient(50% 55% at 50% 60%, rgba(255, 252, 255, 0.58), rgba(226, 214, 255, 0.25) 55%, transparent 78%);
  filter: blur(5px);
  opacity: 0;
  transform-origin: bottom center;
  animation: steamRise 4.2s ease-in-out infinite;
}
.fx-steam i:nth-child(2) { left: 18%; width: 22%; height: 62%; animation-delay: 0.9s; animation-duration: 4.6s; }
.fx-steam i:nth-child(3) { left: 56%; width: 20%; height: 64%; animation-delay: 1.8s; animation-duration: 4.0s; }
.fx-steam i:nth-child(4) { left: 28%; width: 26%; height: 74%; animation-delay: 2.7s; animation-duration: 5.0s; }
.fx-steam i:nth-child(5) { left: 48%; width: 22%; height: 70%; animation-delay: 3.4s; animation-duration: 4.4s; }
@keyframes steamRise {
  0%   { opacity: 0; transform: translateY(12%) translateX(0) scaleX(0.55) scaleY(0.7); }
  20%  { opacity: 0.85; transform: translateY(-10%) translateX(-8%) scaleX(0.85) scaleY(0.95) rotate(-4deg); }
  55%  { opacity: 0.65; transform: translateY(-48%) translateX(14%) scaleX(1.25) scaleY(1.15) rotate(6deg); }
  85%  { opacity: 0.25; transform: translateY(-82%) translateX(-6%) scaleX(1.55) scaleY(1.3) rotate(-5deg); }
  100% { opacity: 0; transform: translateY(-105%) translateX(12%) scaleX(1.8) scaleY(1.4) rotate(8deg); }
}

/* waves */
.waves { position: absolute; z-index: 1; pointer-events: none; }
.waves--left { left: 0; bottom: 6%; width: 42%; height: 30%; }
.waves--right { right: 0; bottom: 0; width: 55%; height: 18%; }
.wave {
  fill: none; stroke: url(#hwL); stroke-width: 1.1;
  stroke-dasharray: 600 200;
  animation: flow 18s linear infinite;
}
@keyframes flow { to { stroke-dashoffset: -800; } }
.arc { fill: none; stroke: url(#hwR); stroke-width: 2.5; filter: drop-shadow(0 0 6px #a855f7); }
.arc--soft { stroke-width: 1; opacity: 0.5; }

/* ---------- Canvas ---------- */
.canvas {
  position: absolute; z-index: 2;
  left: 50%; top: 50%;
  width: calc(var(--u) * 1672);
  height: calc(var(--u) * 941);
  max-width: 1280px;
  box-sizing: border-box;
  transform: translate(-50%, -50%);
}
.copy {
  position: absolute;
  left: clamp(20px, 4vw, 32px);
  top: calc(var(--u) * 150);
  width: calc(var(--u) * 620);
  max-width: 620px;
}

.hbadge {
  display: inline-flex; align-items: center; gap: calc(var(--u) * 10);
  height: calc(var(--u) * 36); padding: 0 calc(var(--u) * 16);
  border-radius: 999px;
  font-size: calc(var(--u) * 14.5); font-weight: 600; color: #34d399;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
.hbadge__dot { position: relative; width: calc(var(--u) * 8); height: calc(var(--u) * 8); }
.hbadge__dot::before, .hbadge__dot span { content: ''; position: absolute; inset: 0; border-radius: 999px; background: #34d399; }
.hbadge__dot span { box-shadow: 0 0 8px #34d399; }
.hbadge__dot::before { animation: ping 1.8s cubic-bezier(0, 0, 0.2, 1) infinite; }
@keyframes ping { 75%, 100% { transform: scale(2.6); opacity: 0; } }

.title {
  margin: calc(var(--u) * 26) 0 0;
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  font-size: calc(var(--u) * 46);
  line-height: 1.08;
  letter-spacing: -0.005em;
  color: #fff;
  white-space: nowrap;
  text-shadow: 0 2px 24px rgba(12, 6, 25, 0.75);
}
.title .line { display: block; overflow: hidden; padding-bottom: 0.04em; }
.title .line--last { position: relative; overflow: visible; display: inline-block; }
.title .line > span { display: inline-block; transform: translateY(105%); opacity: 0; animation: lineUp 1s cubic-bezier(0.16, 1, 0.3, 1) forwards; animation-delay: calc(var(--d) * 110ms + 200ms); }
@keyframes lineUp { to { transform: none; opacity: 1; } }
.title__grad {
  background: linear-gradient(90deg, #a855f7 0%, #c084fc 25%, #ede4ff 40%, #a855f7 55%, #c084fc 100%);
  background-size: 220% auto;
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
.title .line > .title__grad { animation: lineUp 1s cubic-bezier(0.16, 1, 0.3, 1) 0.53s forwards, shimmer 6s linear 1.6s infinite; }
@keyframes shimmer { from { background-position: 0% center; } to { background-position: 220% center; } }
.title__swoosh { position: absolute; right: calc(var(--u) * -6); bottom: calc(var(--u) * -10); width: calc(var(--u) * 122); height: calc(var(--u) * 16); overflow: visible; }
.title__swoosh path { fill: none; stroke: #a855f7; stroke-width: 2.6; stroke-linecap: round; filter: drop-shadow(0 0 4px rgba(168, 85, 247, 0.8)); stroke-dasharray: 140; stroke-dashoffset: 140; animation: draw 1s ease-out 1.2s forwards; }
.title__swoosh path.thin { stroke-width: 1.2; opacity: 0.7; animation-delay: 1.4s; }
@keyframes draw { to { stroke-dashoffset: 0; } }

.hlead {
  margin: calc(var(--u) * 28) 0 0;
  width: calc(var(--u) * 470);
  font-size: calc(var(--u) * 17);
  line-height: 1.55;
  color: #cdc8da;
}

.pills { display: flex; gap: calc(var(--u) * 13); margin-top: calc(var(--u) * 28); }
.pills div {
  display: inline-flex; align-items: center; gap: calc(var(--u) * 8);
  height: calc(var(--u) * 40); padding: 0 calc(var(--u) * 13) 0 calc(var(--u) * 11); border-radius: 999px;
  font-size: calc(var(--u) * 13.5); font-weight: 500; color: #eeeaf6; white-space: nowrap;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
  transition: transform 0.3s ease, border-color 0.3s ease, background 0.3s ease;
}
.pills div:hover { transform: translateY(-2px); border-color: rgba(192, 132, 252, 0.45); background: rgba(168, 85, 247, 0.1); }
.pi { font-size: calc(var(--u) * 18); }
.pi--sf { color: #1ea1f2; font-size: calc(var(--u) * 22); }
.pi--react { color: #61dafb; animation: spin 10s linear infinite; }
.pi--node { color: #6cc24a; }
.pi--ai {
  display: inline-flex; align-items: center; justify-content: center;
  width: calc(var(--u) * 20); height: calc(var(--u) * 20); border-radius: 4px;
  border: 1.5px solid #c084fc; color: #c084fc;
  font-size: calc(var(--u) * 9); font-weight: 700; font-family: 'Montserrat', sans-serif;
}

.ctas { display: flex; gap: calc(var(--u) * 23); margin-top: calc(var(--u) * 34); }
.hbtn {
  position: relative; overflow: hidden;
  display: inline-flex; align-items: center; justify-content: center; gap: calc(var(--u) * 12);
  height: calc(var(--u) * 52); padding: 0 calc(var(--u) * 34); border-radius: 999px;
  font-size: calc(var(--u) * 15.5); font-weight: 600; color: #fff; text-decoration: none; white-space: nowrap;
  transition: transform 0.3s ease, box-shadow 0.3s ease, background 0.3s ease;
}
.hbtn i { font-size: calc(var(--u) * 14); transition: transform 0.3s ease; }
.hbtn svg { width: calc(var(--u) * 14); height: calc(var(--u) * 16); }
.hbtn::after {
  content: ''; position: absolute; top: 0; bottom: 0; left: -60%; width: 40%;
  background: linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.35), transparent);
  transform: skewX(-20deg); transition: left 0.7s ease;
}
.hbtn:hover::after { left: 130%; }
.hbtn--primary {
  min-width: calc(var(--u) * 195);
  background: linear-gradient(90deg, #a21caf 0%, #9333ea 45%, #a855f7 100%);
  animation: btnGlow 3s ease-in-out infinite;
}
@keyframes btnGlow { 0%, 100% { box-shadow: 0 10px 30px -8px rgba(168, 85, 247, 0.6); } 50% { box-shadow: 0 10px 40px -4px rgba(192, 132, 252, 0.95); } }
.hbtn--primary:hover { color: #fff; transform: translateY(-2px); }
.hbtn--primary:hover i { transform: translateX(4px); }
.hbtn--outline { min-width: calc(var(--u) * 172); border: 1.5px solid #a855f7; background: rgba(12, 6, 25, 0.4); }
.hbtn--outline:hover { color: #fff; background: rgba(168, 85, 247, 0.18); transform: translateY(-2px); }

/* ---------- Stats ---------- */
.stats {
  position: absolute;
  left: clamp(20px, 4vw, 32px); right: clamp(20px, 4vw, 32px);
  top: calc(var(--u) * 798);
  width: auto; height: calc(var(--u) * 60);
  display: grid; grid-template-columns: 240fr 290fr 313fr 312fr 273fr;
}
.stat {
  display: flex; align-items: center; gap: calc(var(--u) * 22);
  padding-left: calc(var(--u) * 53);
  border-left: 1px solid rgba(255, 255, 255, 0.13);
}
.stat:first-child { border-left: 0; padding-left: 0; }
.stat__icon {
  flex: none; width: calc(var(--u) * 44); height: calc(var(--u) * 44); color: #a855f7;
  filter: drop-shadow(0 0 6px rgba(168, 85, 247, 0.6));
  animation: iconFloat 4s ease-in-out infinite;
  transition: color 0.3s ease;
}
.stat__icon :deep(svg) { width: 100%; height: 100%; display: block; }
.stat:nth-child(2) .stat__icon { animation-delay: -0.8s; }
.stat:nth-child(3) .stat__icon { animation-delay: -1.6s; }
.stat:nth-child(4) .stat__icon { animation-delay: -2.4s; }
.stat:nth-child(5) .stat__icon { animation-delay: -3.2s; }
.stat:nth-child(4) .stat__icon :deep(svg) { animation: spin 14s linear infinite; }
.stat:hover .stat__icon { color: #d8b4fe; }
@keyframes iconFloat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(calc(var(--u) * -5)); } }
@keyframes spin { to { transform: rotate(360deg); } }
.stat__copy { display: flex; flex-direction: column; min-width: 0; }
.stat__copy b { font-size: calc(var(--u) * 20.5); font-weight: 600; color: #fff; line-height: 1.25; white-space: nowrap; }
.stat__copy b.big { font-size: calc(var(--u) * 28); line-height: 1.1; }
.stat__copy small { margin-top: calc(var(--u) * 5); font-size: calc(var(--u) * 15); color: #c4bfd1; white-space: nowrap; }

.sr-name { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }

/* ---------- Entrance ---------- */
.rise { opacity: 0; transform: translateY(16px); animation: rise 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards; animation-delay: calc(var(--d) * 100ms + 150ms); }
@keyframes rise { to { opacity: 1; transform: none; } }

/* ---------- Tablet / mobile: stacked layout ---------- */
@media (max-width: 1023px) {
  .hero {
    --u: 1px;
    height: auto;
    min-height: 100svh;
    display: flex;
    flex-direction: column;
    padding-top: 84px;
    padding-bottom: clamp(32px, 6vw, 56px);
  }
  .scene {
    position: relative;
    top: auto;
    right: auto;
    left: auto;
    translate: none;
    width: calc(100% - 2 * clamp(20px, 5vw, 48px));
    max-width: 720px;
    margin: 8px auto 0;
    height: clamp(200px, 48vw, 340px);
    border-radius: 20px;
    overflow: hidden;
    opacity: 0.92;
    border: 1px solid rgba(255, 255, 255, 0.08);
    -webkit-mask-image: linear-gradient(180deg, #000 70%, transparent 100%);
    -webkit-mask-composite: source-over;
    mask-image: linear-gradient(180deg, #000 70%, transparent 100%);
    mask-composite: add;
  }
  .scene__img { object-fit: cover; object-position: 65% 18%; height: 100%; width: 100%; }
  .canvas {
    position: relative;
    left: 0;
    top: 0;
    transform: none;
    width: 100%;
    max-width: none;
    height: auto;
    padding: 20px clamp(20px, 5vw, 48px) clamp(24px, 5vw, 48px);
    box-sizing: border-box;
  }
  .copy { position: static; width: 100%; max-width: 720px; margin: 0 auto; }
  .hbadge {
    height: 32px;
    padding: 0 14px;
    font-size: 13px;
    gap: 8px;
  }
  .hbadge__dot { width: 7px; height: 7px; }
  .title {
    margin: 18px 0 0;
    font-size: clamp(1.75rem, 7vw, 3rem);
    line-height: 1.12;
    white-space: normal;
  }
  .title__swoosh {
    right: -4px;
    bottom: -8px;
    width: clamp(70px, 18vw, 122px);
    height: clamp(10px, 2.2vw, 16px);
  }
  .hlead {
    margin: 16px 0 0;
    width: 100%;
    max-width: 560px;
    font-size: clamp(14px, 3.6vw, 16.5px);
    line-height: 1.6;
  }
  .pills {
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 20px;
  }
  .pills div {
    height: 36px;
    padding: 0 12px 0 10px;
    font-size: 12.5px;
    gap: 7px;
  }
  .pi { font-size: 16px; }
  .pi--sf { font-size: 18px; }
  .pi--ai { width: 18px; height: 18px; font-size: 8.5px; }
  .ctas {
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 24px;
  }
  .hbtn {
    height: 46px;
    padding: 0 22px;
    font-size: 14px;
    gap: 10px;
    flex: 1 1 auto;
    min-width: 0;
  }
  .hbtn i, .hbtn svg { font-size: 13px; width: 13px; height: 14px; }
  .hbtn--primary, .hbtn--outline { min-width: 0; }
  .stats {
    position: static;
    width: 100%;
    max-width: 720px;
    margin: clamp(28px, 6vw, 44px) auto 0;
    height: auto;
    grid-template-columns: 1fr 1fr;
    gap: 20px 18px;
    padding: 0;
    box-sizing: border-box;
  }
  .stat, .stat:first-child {
    border-left: 0;
    padding-left: 0;
    gap: 12px;
  }
  .stat:last-child { grid-column: 1 / -1; }
  .stat__icon { width: 34px; height: 34px; }
  .stat__copy b { font-size: 16px; }
  .stat__copy b.big { font-size: 22px; }
  .stat__copy small { font-size: 12.5px; margin-top: 3px; }
  .waves--left { width: 100%; opacity: 0.6; }
  .waves--right { width: 80%; opacity: 0.5; }
}

/* ---------- Tablet refinements ---------- */
@media (min-width: 640px) and (max-width: 1023px) {
  .scene {
    width: calc(100% - 2 * clamp(32px, 6vw, 56px));
    height: clamp(250px, 42vw, 380px);
  }
  .canvas { padding: 24px clamp(32px, 6vw, 56px) clamp(32px, 6vw, 48px); }
  .stats {
    grid-template-columns: repeat(3, 1fr);
    gap: 24px 20px;
    padding: 0;
  }
  .stat:last-child { grid-column: auto; }
  .stat:nth-child(4) { grid-column: 1 / 2; }
  .stat:nth-child(5) { grid-column: 2 / 4; }
  .hbtn { flex: 0 1 auto; min-width: 160px; }
}

/* ---------- Small phones ---------- */
@media (max-width: 480px) {
  .hero { padding-top: 82px; }
  .scene {
    width: calc(100% - 36px);
    height: clamp(175px, 52vw, 230px);
    border-radius: 16px;
  }
  .canvas {
    padding: 16px 18px 28px;
  }
  .title {
    font-size: clamp(1.6rem, 8vw, 2.2rem);
  }
  .ctas { gap: 10px; }
  .hbtn {
    flex: 1 1 100%;
    height: 44px;
    font-size: 13.5px;
  }
  .stats {
    grid-template-columns: 1fr;
    gap: 14px;
    padding: 0;
  }
  .stat:last-child { grid-column: auto; }
  .stat {
    padding: 12px 14px;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.06);
    border-radius: 12px;
  }
  .pills { gap: 8px; }
  .pills div { font-size: 12px; height: 34px; padding: 0 11px 0 9px; }
}

@media (prefers-reduced-motion: reduce) {
  .scene, .scene__frame, .fx, .fx-editor__track, .fx-editor__cursor, .fx-term__track, .fx-term__blink, .fx-city, .fx-globe span, .fx-mug-heat, .fx-steam i, .dust, .wave,
  .hbadge__dot::before, .title__grad, .title .line > .title__grad, .title__swoosh path, .hbtn--primary,
  .stat__icon, .stat__icon :deep(svg), .pi--react { animation: none !important; }
  .fx-city, .fx-mug-heat, .fx-steam i, .dust { display: none; }
  .title .line > span { animation: none; transform: none; opacity: 1; }
  .title__swoosh path { stroke-dashoffset: 0; }
  .rise { animation: none; opacity: 1; transform: none; }
}
</style>
