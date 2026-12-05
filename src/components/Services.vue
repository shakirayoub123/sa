<template>
  <section class="sv" id="services" ref="root" :class="{ 'is-in': inView }">
    <div class="sv__bg" aria-hidden="true">
      <div class="sv__glow sv__glow--a"></div>
      <div class="sv__glow sv__glow--b"></div>
    </div>

    <div class="sv__wrap">
      <!-- ===== Heading ===== -->
      <header class="sv__head ani" style="--i:0">
        <div>
          <span class="sv__eyebrow"><i class="fa-solid fa-briefcase"></i> What I do</span>
          <h2 class="sv__title">My <span class="grad">Services</span></h2>
        </div>
        <p class="sv__sub">Specialized, robust technical capabilities, from enterprise CRM to the cloud it runs on.</p>
      </header>

      <div class="sv__body">
        <!-- ===== Service list ===== -->
        <ol class="sv__list" role="tablist" aria-label="Services">
          <li v-for="(s, i) in services" :key="s.key" class="ani" :style="{ '--i': i + 1 }">
            <button type="button" role="tab" class="item" :class="{ 'is-active': active === i }"
                    :aria-selected="active === i" :aria-controls="'sv-panel-' + s.key"
                    @click="select(i)" @mouseenter="hover(i)">
              <span class="item__num">0{{ i + 1 }}</span>
              <span class="item__main">
                <span class="item__top">
                  <span class="item__title">{{ s.title }}</span>
                  <span class="item__tag">{{ s.tag }}</span>
                </span>
                <span class="item__desc">{{ s.description }}</span>
                <span class="item__chips">
                  <span v-for="c in s.chips" :key="c">{{ c }}</span>
                </span>
              </span>
              <span class="item__arrow"><i class="fa-solid fa-arrow-right"></i></span>
              <span class="item__progress" :style="active === i ? { animationDuration: cycleMs + 'ms', animationPlayState: paused ? 'paused' : 'running' } : null"></span>
            </button>
          </li>
        </ol>

        <!-- ===== Live preview window ===== -->
        <div class="win ani" style="--i:5" @mouseenter="paused = true" @mouseleave="paused = false">
          <div class="win__bar">
            <span class="win__dots"><i></i><i></i><i></i></span>
            <span class="win__url"><i class="fa-solid fa-lock"></i>{{ services[active].url }}</span>
            <span class="win__live"><span></span>Live</span>
          </div>

          <transition name="swap" mode="out-in">
            <!-- Salesforce -->
            <div v-if="services[active].key === 'sf'" key="sf" class="win__body" :id="'sv-panel-sf'" role="tabpanel">
              <div class="sf">
                <div class="sf__head">
                  <span class="sf__icon"><i class="fa-solid fa-crown"></i></span>
                  <div><small>Opportunity</small><b>Provider Onboarding · Health Cloud</b></div>
                  <span class="sf__btn">Edit</span>
                </div>
                <div class="sf__path">
                  <span v-for="(st, i) in sfStages" :key="st" :class="{ done: i < sfStage, cur: i === sfStage }">
                    <i v-if="i < sfStage" class="fa-solid fa-check"></i>{{ st }}
                  </span>
                </div>
                <div class="sf__cols">
                  <div class="sf__card">
                    <small>Amount</small><b>₹ 48,50,000</b>
                    <small>Close date</small><b>31 Mar 2027</b>
                  </div>
                  <div class="sf__card sf__card--flow">
                    <small>Automation</small>
                    <div class="flowline"><span>Trigger</span><i></i><span>Flow</span><i></i><span>Apex</span></div>
                    <div class="sf__ok"><i class="fa-solid fa-circle-check"></i> 3 records synced via REST</div>
                  </div>
                </div>
                <div class="sf__agent">
                  <span class="sf__bot"><i class="fa-solid fa-wand-magic-sparkles"></i></span>
                  <p><b>Agentforce</b> Lead qualified (score 92). Drafted follow-up and booked a demo.</p>
                </div>
              </div>
            </div>

            <!-- MERN -->
            <div v-else-if="services[active].key === 'mern'" key="mern" class="win__body" :id="'sv-panel-mern'" role="tabpanel">
              <div class="code">
                <div class="code__tabs"><span class="on">server.js</span><span>App.jsx</span><span>schema.js</span></div>
                <pre class="code__pre"><span v-for="(l, i) in codeLines" :key="i" class="ln" :style="{ '--l': i }"><em>{{ i + 1 }}</em><span v-html="l"></span></span></pre>
                <div class="term">
                  <p><span class="t-p">➜</span> npm run build</p>
                  <p class="t-dim">vite v6 building for production…</p>
                  <p class="t-ok"><i class="fa-solid fa-check"></i> built in 1.84s · 0 vulnerabilities</p>
                  <p><span class="t-p">➜</span> GET /api/projects <span class="t-ok">200</span> <span class="t-dim">· 38ms</span></p>
                </div>
              </div>
            </div>

            <!-- SEO -->
            <div v-else-if="services[active].key === 'seo'" key="seo" class="win__body" :id="'sv-panel-seo'" role="tabpanel">
              <div class="seo">
                <div class="seo__rings">
                  <div v-for="r in seoScores" :key="r.l" class="ring">
                    <svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="19" class="ring__bg" /><circle cx="22" cy="22" r="19" class="ring__fg" :style="{ '--v': r.v }" /></svg>
                    <b>{{ r.v }}</b><small>{{ r.l }}</small>
                  </div>
                </div>
                <div class="seo__vitals">
                  <div v-for="v in vitals" :key="v.k"><span>{{ v.k }}</span><span class="bar"><i :style="{ '--w': v.w + '%' }"></i></span><b>{{ v.v }}</b></div>
                </div>
                <div class="serp">
                  <div class="serp__search"><i class="fa-solid fa-magnifying-glass"></i> shakir ayoub</div>
                  <div class="serp__res">
                    <small><span class="serp__fav">SA</span>shakirayoub.online</small>
                    <b>Shakir Ayoub | Senior Consultant · Salesforce &amp; Full-Stack</b>
                    <p>Senior Consultant at Protiviti India. Salesforce, MERN and Agentforce AI developer from Kashmir…</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Cloud -->
            <div v-else key="cloud" class="win__body" :id="'sv-panel-cloud'" role="tabpanel">
              <div class="dep">
                <div class="dep__head"><b>Production deploy</b><span class="dep__sha">main · a3f9c21</span></div>
                <div class="dep__steps">
                  <div v-for="(st, i) in deploySteps" :key="st.n" class="dep__step" :style="{ '--s': i }">
                    <span class="dep__dot"><i class="fa-solid fa-check"></i></span>
                    <span class="dep__name">{{ st.n }}</span>
                    <span class="dep__time">{{ st.t }}</span>
                  </div>
                </div>
                <div class="dep__checks">
                  <div><i class="fa-solid fa-globe"></i> DNS · A / CNAME records <b>Propagated</b></div>
                  <div><i class="fa-solid fa-shield-halved"></i> SSL certificate <b>Valid · auto-renew</b></div>
                  <div><i class="fa-solid fa-bolt"></i> Edge network <b>Global CDN</b></div>
                </div>
                <div class="dep__live"><span></span> Ready. Your site is live at <b>shakirayoub.online</b></div>
              </div>
            </div>
          </transition>
        </div>
      </div>

      <!-- ===== Process strip ===== -->
      <div class="steps ani" style="--i:6">
        <div v-for="(p, i) in process" :key="p.t" class="step">
          <span class="step__n">{{ i + 1 }}</span>
          <span><b>{{ p.t }}</b><small>{{ p.d }}</small></span>
        </div>
        <router-link to="/#contact" class="sv__cta">Start a project <i class="fa-solid fa-arrow-right"></i></router-link>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Services',
  data() {
    return {
      inView: false,
      active: 0,
      paused: false,
      cycleMs: 7000,
      sfStage: 1,
      sfStages: ['Prospect', 'Qualify', 'Proposal', 'Negotiate', 'Closed Won'],
      services: [
        {
          key: 'sf', url: 'org.lightning.force.com/opportunity',
          title: 'Salesforce Architecture', tag: 'Enterprise CRM',
          description: 'Sales, Service & Health Cloud solutions with Apex, LWC, Flows and OmniStudio, plus secure REST integrations and Agentforce AI agents.',
          chips: ['Apex', 'LWC', 'OmniStudio', 'Agentforce']
        },
        {
          key: 'mern', url: 'github.com/shakirayoub123',
          title: 'MERN Stack Engineering', tag: 'Full-Stack',
          description: 'End-to-end web apps on MongoDB, Express, React/Vue and Node.js: secure auth, clean APIs and fast, interactive front-ends.',
          chips: ['React', 'Node.js', 'MongoDB', 'REST']
        },
        {
          key: 'seo', url: 'pagespeed.web.dev/report',
          title: 'Technical SEO & Performance', tag: 'Growth',
          description: 'Technical audits, semantic markup and structured data, Core Web Vitals tuning and mobile-first builds that rank and convert.',
          chips: ['Core Web Vitals', 'Schema', 'Lighthouse']
        },
        {
          key: 'cloud', url: 'vercel.com/dashboard/deployments',
          title: 'Cloud & Domain Deployments', tag: 'Infrastructure',
          description: 'Production deployments on AWS & Vercel with custom domains, DNS routing, automated SSL and CI/CD pipelines.',
          chips: ['AWS', 'Vercel', 'DNS', 'CI/CD']
        }
      ],
      codeLines: [
        '<span class="k">import</span> express <span class="k">from</span> <span class="s">"express"</span>',
        '<span class="k">import</span> { Project } <span class="k">from</span> <span class="s">"./schema.js"</span>',
        '',
        '<span class="k">const</span> app = <span class="f">express</span>()',
        'app.<span class="f">use</span>(<span class="f">auth</span>({ jwt: <span class="k">true</span> }))',
        '',
        'app.<span class="f">get</span>(<span class="s">"/api/projects"</span>, <span class="k">async</span> (req, res) =&gt; {',
        '  <span class="k">const</span> data = <span class="k">await</span> Project.<span class="f">find</span>().<span class="f">lean</span>()',
        '  res.<span class="f">json</span>(data) <span class="c">// ⚡ 38ms</span>',
        '})'
      ],
      seoScores: [
        { l: 'Performance', v: 98 }, { l: 'Accessibility', v: 100 }, { l: 'Best Practices', v: 100 }, { l: 'SEO', v: 100 }
      ],
      vitals: [
        { k: 'LCP', v: '1.1s', w: 22 }, { k: 'INP', v: '64ms', w: 16 }, { k: 'CLS', v: '0.01', w: 6 }
      ],
      deploySteps: [
        { n: 'Install dependencies', t: '6s' }, { n: 'Build & test', t: '14s' }, { n: 'Deploy to edge', t: '4s' }, { n: 'Assign domain', t: '1s' }
      ],
      process: [
        { t: 'Discover', d: 'Goals & requirements' },
        { t: 'Design', d: 'Architecture & UX' },
        { t: 'Build', d: 'Iterative delivery' },
        { t: 'Launch', d: 'Deploy & support' }
      ]
    }
  },
  mounted() {
    this.reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    this.io = new IntersectionObserver(([e]) => {
      this.visible = e.isIntersecting
      if (e.isIntersecting && !this.inView) { this.inView = true; this.start() }
    }, { threshold: 0.2 })
    this.io.observe(this.$refs.root)
  },
  beforeUnmount() {
    this.io && this.io.disconnect()
    clearInterval(this.timer)
    clearInterval(this.sfTimer)
  },
  methods: {
    start() {
      if (this.reduced) return
      this.last = performance.now()
      this.elapsed = 0
      this.timer = setInterval(() => {
        const now = performance.now()
        if (!this.paused && this.visible) this.elapsed += now - this.last
        this.last = now
        if (this.elapsed >= this.cycleMs) this.go((this.active + 1) % this.services.length)
      }, 200)
      this.sfTimer = setInterval(() => { this.sfStage = (this.sfStage + 1) % this.sfStages.length }, 1600)
    },
    go(i) {
      this.active = i
      this.elapsed = 0
    },
    select(i) { this.go(i) },
    hover(i) { if (window.matchMedia('(hover: hover)').matches && i !== this.active) this.go(i) }
  }
}
</script>

<style scoped>
/* Custom class names only — global Bootstrap overrides .card/.btn/.badge. */
.sv {
  position: relative; overflow: hidden;
  padding: clamp(72px, 11vh, 120px) 0;
  color: #f4f1fb;
  font-family: 'Inter', 'Roboto', system-ui, sans-serif;
  background: linear-gradient(180deg, #0c0619 0%, #100823 50%, #0c0619 100%);
}
.sv__bg { position: absolute; inset: 0; pointer-events: none; }
.sv__glow { position: absolute; border-radius: 999px; filter: blur(140px); }
.sv__glow--a { width: 40vw; height: 40vw; right: -10vw; top: 5%; background: rgba(147, 51, 234, 0.18); }
.sv__glow--b { width: 35vw; height: 35vw; left: -12vw; bottom: -10%; background: rgba(79, 70, 229, 0.14); }
.sv__wrap { position: relative; z-index: 1; max-width: 1280px; margin: 0 auto; padding: 0 clamp(20px, 4vw, 32px); box-sizing: border-box; }

/* ---------- Heading ---------- */
.sv__head { display: flex; align-items: flex-end; justify-content: space-between; gap: 32px; margin-bottom: 44px; }
.sv__eyebrow { display: inline-flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: #c084fc; }
.sv__title { margin: 12px 0 0; font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: clamp(2.2rem, 4vw, 3.4rem); line-height: 1.05; letter-spacing: -0.02em; color: #fff; }
.grad { background: linear-gradient(90deg, #a855f7, #c084fc 35%, #f0abfc 50%, #a855f7 70%); background-size: 200% auto; -webkit-background-clip: text; background-clip: text; color: transparent; animation: shimmer 6s linear infinite; }
@keyframes shimmer { to { background-position: 200% center; } }
.sv__sub { margin: 0; max-width: 400px; font-size: 16px; line-height: 1.65; color: #b4aec4; }

/* ---------- Body ---------- */
.sv__body { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.08fr); gap: 36px; align-items: stretch; }

/* Service list */
.sv__list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px; }
.item {
  position: relative; overflow: hidden; width: 100%; text-align: left; cursor: pointer;
  display: grid; grid-template-columns: auto 1fr auto; gap: 18px; align-items: start;
  padding: 20px 22px; border-radius: 20px;
  color: inherit; font: inherit;
  background: transparent; border: 1px solid rgba(255, 255, 255, 0.06);
  transition: background 0.4s ease, border-color 0.4s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.item:hover { border-color: rgba(192, 132, 252, 0.25); }
.item.is-active {
  background: linear-gradient(135deg, rgba(147, 51, 234, 0.16), rgba(30, 14, 56, 0.6));
  border-color: rgba(192, 132, 252, 0.4);
  box-shadow: 0 20px 50px -28px rgba(168, 85, 247, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.06);
}
.item:focus-visible { outline: 2px solid #c084fc; outline-offset: 2px; }
.item__num { font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: 15px; color: #6f6885; padding-top: 3px; transition: color 0.3s ease; }
.item.is-active .item__num { color: #c084fc; }
.item__top { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
.item__title { font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: 19px; color: #e9e4f3; transition: color 0.3s ease; }
.item.is-active .item__title { color: #fff; }
.item__tag { font-size: 11px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: #a39cb6; padding: 3px 9px; border-radius: 999px; border: 1px solid rgba(255, 255, 255, 0.1); }
.item__desc, .item__chips {
  display: block; max-height: 0; opacity: 0; overflow: hidden;
  transition: max-height 0.5s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease, margin 0.4s ease;
}
.item__desc { font-size: 14.5px; line-height: 1.6; color: #b9b3c9; }
.item.is-active .item__desc { max-height: 120px; opacity: 1; margin-top: 10px; }
.item__chips { display: flex; flex-wrap: wrap; gap: 6px; }
.item.is-active .item__chips { max-height: 80px; opacity: 1; margin-top: 14px; }
.item__chips span { font-size: 12px; color: #e3dcf2; padding: 4px 10px; border-radius: 999px; background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.08); }
.item__arrow {
  width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center;
  color: #8f88a3; border: 1px solid rgba(255, 255, 255, 0.1); font-size: 13px;
  transition: all 0.35s ease;
}
.item.is-active .item__arrow { color: #fff; background: linear-gradient(135deg, #9333ea, #a855f7); border-color: transparent; transform: rotate(-45deg); box-shadow: 0 0 18px rgba(168, 85, 247, 0.6); }
.item__progress { position: absolute; left: 0; bottom: 0; height: 2px; width: 100%; transform-origin: left; transform: scaleX(0); background: linear-gradient(90deg, #a855f7, #f0abfc); }
.item.is-active .item__progress { animation: progress linear forwards; }
@keyframes progress { to { transform: scaleX(1); } }

/* ---------- Window ---------- */
.win {
  position: relative; display: flex; flex-direction: column; min-height: 460px;
  border-radius: 22px; overflow: hidden;
  background: linear-gradient(170deg, rgba(26, 14, 48, 0.92), rgba(12, 6, 26, 0.96));
  border: 1px solid rgba(192, 132, 252, 0.22);
  box-shadow: 0 50px 100px -40px rgba(0, 0, 0, 0.95), 0 0 0 1px rgba(255, 255, 255, 0.02), 0 0 80px -30px rgba(168, 85, 247, 0.5);
}
.win::before { content: ''; position: absolute; inset: 0; pointer-events: none; background: radial-gradient(60% 40% at 80% 0%, rgba(168, 85, 247, 0.14), transparent 70%); }
.win__bar { position: relative; display: flex; align-items: center; gap: 14px; padding: 12px 16px; border-bottom: 1px solid rgba(255, 255, 255, 0.06); background: rgba(255, 255, 255, 0.02); }
.win__dots { display: flex; gap: 7px; }
.win__dots i { width: 11px; height: 11px; border-radius: 50%; background: #f87171; }
.win__dots i:nth-child(2) { background: #fbbf24; } .win__dots i:nth-child(3) { background: #34d399; }
.win__url { flex: 1; display: flex; align-items: center; gap: 8px; min-width: 0; height: 30px; padding: 0 12px; border-radius: 9px; font-size: 12.5px; color: #a8a1ba; background: rgba(0, 0, 0, 0.3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.win__url i { font-size: 10px; color: #34d399; }
.win__live { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 600; color: #34d399; }
.win__live span { width: 7px; height: 7px; border-radius: 50%; background: #34d399; box-shadow: 0 0 8px #34d399; animation: blink 1.6s ease-in-out infinite; }
@keyframes blink { 50% { opacity: 0.3; } }
.win__body { position: relative; flex: 1; padding: 22px; }

.swap-enter-active, .swap-leave-active { transition: opacity 0.35s ease, transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), filter 0.35s ease; }
.swap-enter-from { opacity: 0; transform: translateY(14px) scale(0.985); filter: blur(4px); }
.swap-leave-to { opacity: 0; transform: translateY(-10px); filter: blur(4px); }

/* shared enter-stagger for panel children */
.win__body > div > * { animation: pop 0.6s cubic-bezier(0.16, 1, 0.3, 1) both; }
.win__body > div > *:nth-child(2) { animation-delay: 0.08s; }
.win__body > div > *:nth-child(3) { animation-delay: 0.16s; }
.win__body > div > *:nth-child(4) { animation-delay: 0.24s; }
@keyframes pop { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }

/* Salesforce panel */
.sf { display: flex; flex-direction: column; gap: 14px; }
.sf__head { display: flex; align-items: center; gap: 12px; padding: 14px; border-radius: 14px; background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.06); }
.sf__icon { width: 38px; height: 38px; border-radius: 10px; display: grid; place-items: center; color: #fff; background: #fb923c; font-size: 15px; }
.sf__head small { display: block; font-size: 11.5px; color: #9e98b0; }
.sf__head b { display: block; font-size: 15px; color: #fff; }
.sf__btn { margin-left: auto; padding: 6px 14px; border-radius: 8px; font-size: 12.5px; color: #c4b5fd; border: 1px solid rgba(192, 132, 252, 0.35); }
.sf__path { display: flex; gap: 4px; }
.sf__path span {
  flex: 1; display: flex; align-items: center; justify-content: center; gap: 6px;
  height: 34px; font-size: 12px; font-weight: 600; color: #a8a1ba;
  background: rgba(255, 255, 255, 0.05);
  clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 50%, calc(100% - 10px) 100%, 0 100%, 10px 50%);
  transition: background 0.5s ease, color 0.5s ease;
}
.sf__path span:first-child { clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 50%, calc(100% - 10px) 100%, 0 100%); border-radius: 8px 0 0 8px; }
.sf__path span.done { background: rgba(52, 211, 153, 0.22); color: #6ee7b7; }
.sf__path span.cur { background: linear-gradient(90deg, #7e22ce, #a855f7); color: #fff; }
.sf__cols { display: grid; grid-template-columns: 1fr 1.4fr; gap: 12px; }
.sf__card { padding: 14px; border-radius: 14px; background: rgba(255, 255, 255, 0.035); border: 1px solid rgba(255, 255, 255, 0.06); }
.sf__card small { display: block; font-size: 11.5px; color: #9e98b0; }
.sf__card b { display: block; margin: 2px 0 10px; font-size: 16px; color: #fff; }
.flowline { display: flex; align-items: center; margin: 10px 0 12px; }
.flowline span { padding: 5px 9px; border-radius: 7px; font-size: 11.5px; font-weight: 600; color: #e9e4f3; background: rgba(168, 85, 247, 0.16); border: 1px solid rgba(192, 132, 252, 0.3); }
.flowline i { position: relative; flex: 1; height: 2px; margin: 0 4px; background: rgba(192, 132, 252, 0.2); overflow: hidden; }
.flowline i::after { content: ''; position: absolute; inset: 0 auto 0 -40%; width: 40%; background: linear-gradient(90deg, transparent, #e9d5ff, transparent); animation: packet 1.6s linear infinite; }
@keyframes packet { to { left: 100%; } }
.sf__ok { font-size: 12.5px; color: #6ee7b7; }
.sf__agent { display: flex; gap: 12px; align-items: center; padding: 12px 14px; border-radius: 14px; background: linear-gradient(90deg, rgba(147, 51, 234, 0.18), rgba(147, 51, 234, 0.04)); border: 1px solid rgba(192, 132, 252, 0.25); }
.sf__bot { flex: none; width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; color: #fff; background: linear-gradient(135deg, #9333ea, #ec4899); box-shadow: 0 0 16px rgba(168, 85, 247, 0.6); }
.sf__agent p { margin: 0; font-size: 13.5px; color: #d6d0e4; }
.sf__agent b { color: #fff; margin-right: 6px; }

/* Code panel */
.code { display: flex; flex-direction: column; height: 100%; border-radius: 14px; overflow: hidden; background: rgba(4, 2, 10, 0.6); border: 1px solid rgba(255, 255, 255, 0.06); }
.code__tabs { display: flex; font-size: 12px; border-bottom: 1px solid rgba(255, 255, 255, 0.06); }
.code__tabs span { padding: 9px 14px; color: #8a849b; border-right: 1px solid rgba(255, 255, 255, 0.05); }
.code__tabs span.on { color: #fff; background: rgba(168, 85, 247, 0.12); box-shadow: inset 0 -2px 0 #a855f7; }
.code__pre { margin: 0; padding: 14px 0; flex: 1; font: 13px/1.75 ui-monospace, 'JetBrains Mono', Consolas, monospace; color: #e5e0f0; white-space: pre; overflow: hidden; }
.ln { display: block; padding: 0 16px; opacity: 0; animation: type 0.4s ease forwards; animation-delay: calc(var(--l) * 90ms + 0.2s); }
.ln em { display: inline-block; width: 26px; font-style: normal; color: #4b4560; }
@keyframes type { from { opacity: 0; transform: translateX(-6px); } to { opacity: 1; transform: none; } }
.code__pre :deep(.k) { color: #c084fc; } .code__pre :deep(.s) { color: #fcd34d; } .code__pre :deep(.f) { color: #7dd3fc; } .code__pre :deep(.c) { color: #6b6580; }
.term { padding: 12px 16px; border-top: 1px solid rgba(255, 255, 255, 0.06); background: rgba(0, 0, 0, 0.35); font: 12.5px/1.8 ui-monospace, Consolas, monospace; }
.term p { margin: 0; color: #e5e0f0; opacity: 0; animation: type 0.3s ease forwards; }
.term p:nth-child(1) { animation-delay: 1.2s; } .term p:nth-child(2) { animation-delay: 1.6s; } .term p:nth-child(3) { animation-delay: 2.2s; } .term p:nth-child(4) { animation-delay: 2.7s; }
.t-p { color: #c084fc; } .t-dim { color: #7a7490; } .t-ok { color: #34d399; }

/* SEO panel */
.seo { display: flex; flex-direction: column; gap: 16px; }
.seo__rings { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
.ring { position: relative; display: flex; flex-direction: column; align-items: center; text-align: center; }
.ring svg { width: 74px; height: 74px; transform: rotate(-90deg); }
.ring__bg { fill: rgba(52, 211, 153, 0.08); stroke: rgba(52, 211, 153, 0.15); stroke-width: 3.5; }
.ring__fg { fill: none; stroke: #34d399; stroke-width: 3.5; stroke-linecap: round; stroke-dasharray: 119.4; stroke-dashoffset: 119.4; animation: ring 1.4s cubic-bezier(0.16, 1, 0.3, 1) 0.3s forwards; }
@keyframes ring { to { stroke-dashoffset: calc(119.4 - 119.4 * var(--v) / 100); } }
.ring b { position: absolute; top: 24px; font-size: 19px; font-weight: 700; color: #6ee7b7; }
.ring small { margin-top: 8px; font-size: 11.5px; color: #a8a1ba; }
.seo__vitals { display: grid; gap: 8px; padding: 14px; border-radius: 14px; background: rgba(255, 255, 255, 0.035); border: 1px solid rgba(255, 255, 255, 0.06); }
.seo__vitals div { display: grid; grid-template-columns: 44px 1fr 52px; align-items: center; gap: 12px; font-size: 12.5px; color: #c9c3d8; }
.seo__vitals b { text-align: right; color: #6ee7b7; font-weight: 600; }
.bar { height: 6px; border-radius: 6px; background: rgba(255, 255, 255, 0.06); overflow: hidden; }
.bar i { display: block; height: 100%; width: 0; border-radius: inherit; background: linear-gradient(90deg, #34d399, #6ee7b7); animation: grow 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.6s forwards; }
@keyframes grow { to { width: var(--w); } }
.serp { padding: 14px; border-radius: 14px; background: #fff; color: #202124; }
.serp__search { display: flex; align-items: center; gap: 10px; height: 34px; padding: 0 14px; border-radius: 999px; font-size: 13px; color: #3c4043; border: 1px solid #dfe1e5; box-shadow: 0 1px 4px rgba(32, 33, 36, 0.15); }
.serp__search i { color: #9aa0a6; font-size: 12px; }
.serp__res { margin-top: 12px; }
.serp__res small { display: flex; align-items: center; gap: 8px; font-size: 12px; color: #4d5156; }
.serp__fav { width: 20px; height: 20px; border-radius: 50%; display: grid; place-items: center; font-size: 8.5px; font-weight: 700; color: #fff; background: #7e22ce; }
.serp__res b { display: block; margin: 4px 0 2px; font-size: 15.5px; font-weight: 500; color: #1a0dab; }
.serp__res p { margin: 0; font-size: 12.5px; line-height: 1.5; color: #4d5156; }

/* Deploy panel */
.dep { display: flex; flex-direction: column; gap: 14px; }
.dep__head { display: flex; align-items: center; justify-content: space-between; }
.dep__head b { font-size: 16px; color: #fff; }
.dep__sha { font: 12px ui-monospace, Consolas, monospace; color: #a8a1ba; padding: 4px 10px; border-radius: 8px; background: rgba(255, 255, 255, 0.05); }
.dep__steps { position: relative; display: grid; gap: 4px; padding: 6px 0; }
.dep__step { position: relative; display: grid; grid-template-columns: 30px 1fr auto; align-items: center; gap: 12px; padding: 8px 12px; border-radius: 12px; font-size: 14px; color: #6f6885; animation: stepOn 0.4s ease forwards; animation-delay: calc(var(--s) * 0.55s + 0.3s); }
.dep__dot { width: 26px; height: 26px; border-radius: 50%; display: grid; place-items: center; font-size: 11px; color: transparent; border: 2px solid rgba(255, 255, 255, 0.12); animation: dotOn 0.4s ease forwards; animation-delay: inherit; }
.dep__time { font: 12px ui-monospace, Consolas, monospace; color: #6f6885; }
@keyframes stepOn { to { color: #e9e4f3; background: rgba(255, 255, 255, 0.03); } }
@keyframes dotOn { to { color: #0c0619; background: #34d399; border-color: #34d399; box-shadow: 0 0 12px rgba(52, 211, 153, 0.6); } }
.dep__checks { display: grid; gap: 8px; padding: 14px; border-radius: 14px; background: rgba(255, 255, 255, 0.035); border: 1px solid rgba(255, 255, 255, 0.06); }
.dep__checks div { display: flex; align-items: center; gap: 10px; font-size: 13px; color: #c9c3d8; }
.dep__checks i { width: 18px; color: #c084fc; text-align: center; }
.dep__checks b { margin-left: auto; font-weight: 600; color: #6ee7b7; font-size: 12.5px; }
.dep__live { display: flex; align-items: center; gap: 10px; padding: 12px 14px; border-radius: 12px; font-size: 13.5px; color: #d6d0e4; background: rgba(52, 211, 153, 0.08); border: 1px solid rgba(52, 211, 153, 0.25); }
.dep__live span { width: 8px; height: 8px; border-radius: 50%; background: #34d399; box-shadow: 0 0 10px #34d399; animation: blink 1.4s ease-in-out infinite; }
.dep__live b { color: #fff; }

/* ---------- Process strip ---------- */
.steps {
  margin-top: 36px; padding: 18px 18px 18px 26px; border-radius: 22px;
  display: flex; align-items: center; gap: 12px;
  background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.07);
}
.step { flex: 1; display: flex; align-items: center; gap: 12px; position: relative; }
.step + .step::before { content: ''; position: absolute; left: -12px; top: 50%; width: 1px; height: 30px; transform: translateY(-50%); background: rgba(255, 255, 255, 0.08); }
.step__n { flex: none; width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; font-weight: 700; font-size: 14px; color: #c084fc; border: 1px solid rgba(192, 132, 252, 0.4); background: rgba(168, 85, 247, 0.08); }
.step b { display: block; font-size: 15px; color: #fff; }
.step small { display: block; font-size: 12.5px; color: #9e98b0; }
.sv__cta {
  flex: none; display: inline-flex; align-items: center; gap: 10px;
  height: 50px; padding: 0 26px; border-radius: 999px;
  font-size: 15px; font-weight: 600; color: #fff; text-decoration: none;
  background: linear-gradient(90deg, #a21caf, #9333ea 45%, #a855f7);
  box-shadow: 0 10px 30px -10px rgba(168, 85, 247, 0.8);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.sv__cta:hover { color: #fff; transform: translateY(-2px); box-shadow: 0 14px 36px -8px rgba(168, 85, 247, 0.95); }
.sv__cta i { font-size: 13px; transition: transform 0.3s ease; }
.sv__cta:hover i { transform: translateX(4px); }

/* ---------- Entrance ---------- */
.ani { opacity: 0; transform: translateY(24px); transition: opacity 0.8s ease, transform 0.9s cubic-bezier(0.16, 1, 0.3, 1); transition-delay: calc(var(--i) * 90ms); }
.is-in .ani { opacity: 1; transform: none; }

/* ---------- Responsive ---------- */
@media (max-width: 1023px) {
  .sv__head { flex-direction: column; align-items: flex-start; gap: 14px; }
  .sv__body { grid-template-columns: 1fr; }
  .win { min-height: 420px; }
  .steps { flex-wrap: wrap; padding: 18px; }
  .step { flex: 1 1 40%; }
  .step + .step::before { display: none; }
  .sv__cta { width: 100%; justify-content: center; }
}
@media (max-width: 560px) {
  .item { grid-template-columns: auto 1fr; padding: 16px; gap: 12px; }
  .item__arrow { display: none; }
  .win__body { padding: 14px; }
  .seo__rings { grid-template-columns: repeat(2, 1fr); }
  .sf__cols { grid-template-columns: 1fr; }
  .sf__path span { font-size: 0; } .sf__path span i { font-size: 11px; }
  .win__live { display: none; }
  .code__pre { font-size: 11.5px; }
}

@media (prefers-reduced-motion: reduce) {
  .grad, .win__live span, .dep__live span, .flowline i::after, .item.is-active .item__progress { animation: none !important; }
  .win__body > div > *, .ln, .term p, .ring__fg, .bar i, .dep__step, .dep__dot { animation-duration: 0.01s !important; animation-delay: 0s !important; }
  .ani { opacity: 1; transform: none; transition: none; }
  .swap-enter-active, .swap-leave-active { transition: none; }
}
</style>
