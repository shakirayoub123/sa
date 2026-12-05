<template>
  <section class="xp" id="experience" ref="root" :class="{ 'is-in': inView }">

    <!-- ===== Background ===== -->
    <div class="xp__bg" aria-hidden="true">
      <div class="xp__glow xp__glow--a"></div>
      <div class="xp__glow xp__glow--b"></div>
      <div class="xp__grid"></div>
    </div>

    <div class="xp__wrap">

      <!-- ===== Heading ===== -->
      <header class="xp__head">
        <div class="xp__head-l ani" style="--i:0">
          <p class="xp__eyebrow"><i class="fa-solid fa-briefcase"></i> Journey so far</p>
          <h2 class="xp__title">
            <span class="xp__num">03.</span> Work Experience
          </h2>
          <p class="xp__sub">My professional background and consulting history — from first internship to enterprise Salesforce architecture.</p>
        </div>
        <div class="xp__kpis">
          <div v-for="(k, i) in kpis" :key="k.label" class="xp__kpi ani" :style="{ '--i': 1 + i }">
            <b>{{ k.value }}</b>
            <small>{{ k.label }}</small>
          </div>
        </div>
      </header>

      <!-- ===== Interactive Experience ===== -->
      <div class="xp__board ani" style="--i:5">

        <!-- Tabs (company list) -->
        <nav class="xp__tabs" role="tablist" aria-label="Companies">
          <button
            v-for="(j, i) in experience"
            :key="i"
            type="button"
            class="xp__tab"
            :class="{ 'is-active': active === i }"
            @click="active = i"
            :aria-selected="active === i"
            role="tab"
          >
            <span class="xp__tab-logo">
              <img :src="j.logo" :alt="j.company + ' logo'" />
            </span>
            <span class="xp__tab-copy">
              <b>{{ j.company }}</b>
              <small>{{ j.date }}</small>
            </span>
            <span class="xp__tab-ind" aria-hidden="true"></span>
          </button>
        </nav>

        <!-- Panel -->
        <article class="xp__panel" :key="active">
          <header class="xp__panel-head">
            <div class="xp__panel-ident">
              <div class="xp__panel-logo">
                <img :src="current.logo" :alt="current.company + ' logo'" />
              </div>
              <div>
                <h3>{{ current.title }}</h3>
                <a :href="current.site || '#'" target="_blank" class="xp__panel-company">
                  <span>{{ current.company }}</span>
                  <i v-if="current.site" class="fa-solid fa-arrow-up-right-from-square"></i>
                </a>
              </div>
            </div>
            <div class="xp__panel-meta">
              <span class="xp__chip xp__chip--date"><i class="fa-regular fa-calendar"></i> {{ current.date }}</span>
              <span class="xp__chip"><i class="fa-solid fa-location-dot"></i> {{ current.location }}</span>
              <span class="xp__chip xp__chip--type"><i class="fa-solid fa-circle-check"></i> {{ current.type }}</span>
            </div>
          </header>

          <p class="xp__panel-desc">{{ current.description }}</p>

          <!-- Highlights -->
          <ul class="xp__bullets">
            <li v-for="(h, hi) in current.highlights" :key="hi">
              <i class="fa-solid fa-angle-right"></i>
              <span>{{ h }}</span>
            </li>
          </ul>

          <!-- Tech stack -->
          <div class="xp__tech">
            <small>Tech stack</small>
            <ul>
              <li v-for="t in current.tech" :key="t">{{ t }}</li>
            </ul>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Experience',
  data() {
    return {
      inView: false,
      active: 0,
      kpis: [
        { value: '5+',   label: 'Years' },
        { value: '4',    label: 'Companies' },
        { value: '20+',  label: 'Projects' },
        { value: 'Ranger', label: 'Trailblazer' }
      ],
      experience: [
        {
          company: 'Protiviti India Member Firm',
          title: 'Senior Consultant',
          date: 'Jun 2026 — Present',
          location: 'India · Hybrid',
          type: 'Full-time',
          site: 'https://www.protiviti.com/',
          logo: 'https://www.google.com/s2/favicons?domain=protiviti.com&sz=128',
          description: 'Leading enterprise Salesforce engagements across Sales, Service, and Health Cloud. Translating business outcomes into technical architectures and shipping production-grade solutions with cross-functional delivery teams.',
          highlights: [
            'Architected OmniStudio solutions for complex enrollment & onboarding workflows',
            'Reviewed and mentored on Apex, LWC and integration patterns',
            'Partnered with stakeholders to automate operations and reduce manual effort'
          ],
          tech: ['Salesforce', 'Apex', 'LWC', 'OmniStudio', 'Flows', 'REST']
        },
        {
          company: 'GetOnCRM Solutions Inc',
          title: 'Software Engineer',
          date: 'Jun 2025 — Jun 2026',
          location: 'India · Remote',
          type: 'Full-time',
          site: 'https://www.getoncrm.com/',
          logo: 'https://www.google.com/s2/favicons?domain=getoncrm.com&sz=128',
          description: 'Built scalable Salesforce applications spanning Sales Cloud, Service Cloud, and Health Cloud. Owned feature delivery end-to-end — from design to integration — for diverse enterprise clients.',
          highlights: [
            'Delivered LWC modules and Apex services used in daily production',
            'Integrated third-party systems via REST and bulk data flows',
            'Collaborated with QA to ship predictable, test-covered releases'
          ],
          tech: ['Sales Cloud', 'Service Cloud', 'LWC', 'Apex', 'REST API', 'SOQL']
        },
        {
          company: 'Faveo Helpdesk',
          title: 'Associate Software Engineer',
          date: 'Nov 2022 — Apr 2025',
          location: 'India · On-site',
          type: 'Full-time',
          site: 'https://www.faveohelpdesk.com/',
          logo: 'https://www.google.com/s2/favicons?domain=faveohelpdesk.com&sz=128',
          description: 'Shipped responsive client-facing experiences with Vue.js and React, and built Node.js microservices that handled sync protocols and API orchestration.',
          highlights: [
            'Built reusable UI components across multiple product modules',
            'Developed Node.js services for backend sync and webhooks',
            'Improved dashboard performance with client-side caching'
          ],
          tech: ['Vue.js', 'React', 'Node.js', 'JavaScript', 'MongoDB', 'MySQL']
        },
        {
          company: 'Yarikul Infotech',
          title: 'Summer Intern',
          date: 'Jun 2019 — Jul 2019',
          location: 'India · On-site',
          type: 'Internship',
          site: '',
          logo: 'https://www.google.com/s2/favicons?domain=yarikul.com&sz=128',
          description: 'First industry exposure — picked up fundamentals of structured HTML/CSS/JS and contributed to client web layouts under senior engineer review.',
          highlights: [
            'Built responsive layouts with HTML5 & Bootstrap',
            'Supported senior engineers in client deliverables',
            'Learned version control and real-world project workflow'
          ],
          tech: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'jQuery']
        }
      ]
    }
  },
  computed: {
    current() {
      return this.experience[this.active]
    }
  },
  mounted() {
    this.io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !this.inView) this.inView = true
    }, { threshold: 0.15 })
    this.io.observe(this.$refs.root)
  },
  beforeUnmount() { this.io && this.io.disconnect() }
}
</script>

<style scoped>
.xp {
  position: relative;
  overflow: hidden;
  padding: clamp(64px, 10vh, 110px) 0;
  background: #0B021A;
  color: #f4f1fb;
  font-family: 'Inter', 'Roboto', system-ui, sans-serif;
}

/* Background */
.xp__bg { position: absolute; inset: 0; pointer-events: none; }
.xp__glow { position: absolute; border-radius: 999px; filter: blur(140px); }
.xp__glow--a { width: 45vw; height: 40vw; left: -12vw; top: 10%; background: rgba(109, 40, 217, 0.18); }
.xp__glow--b { width: 50vw; height: 40vw; right: -15vw; bottom: 5%; background: rgba(168, 85, 247, 0.12); }
.xp__grid {
  position: absolute; inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 60px 60px;
  -webkit-mask-image: radial-gradient(ellipse 70% 60% at 50% 40%, #000 10%, transparent 75%);
  mask-image: radial-gradient(ellipse 70% 60% at 50% 40%, #000 10%, transparent 75%);
}

.xp__wrap {
  position: relative; z-index: 1;
  width: 100%; max-width: 1280px;
  margin: 0 auto;
  padding: 0 clamp(20px, 4vw, 32px);
  box-sizing: border-box;
}

/* Heading */
.xp__head {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 24px;
  align-items: end;
  margin-bottom: clamp(32px, 5vh, 56px);
}
.xp__eyebrow {
  display: inline-flex; align-items: center; gap: 8px;
  margin: 0 0 14px;
  font-family: ui-monospace, Consolas, monospace;
  font-size: 12px; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase;
  color: #c084fc;
}
.xp__eyebrow i { color: #a855f7; font-size: 11px; }
.xp__title {
  margin: 0;
  font-family: 'Montserrat', sans-serif;
  font-size: clamp(1.7rem, 3vw, 2.5rem);
  font-weight: 700; color: #fff;
  letter-spacing: -0.02em;
  display: flex; align-items: center; flex-wrap: wrap; gap: 10px;
}
.xp__num {
  font-family: ui-monospace, 'JetBrains Mono', Consolas, monospace;
  font-size: 0.7em; color: #9857D3;
  padding: 2px 10px; border-radius: 999px;
  background: rgba(152, 87, 211, 0.15);
}
.xp__sub { margin: 14px 0 0; max-width: 560px; font-size: clamp(14px, 1vw, 15.5px); line-height: 1.6; color: #b9b3c9; }

.xp__kpis {
  display: grid;
  grid-template-columns: repeat(4, auto);
  gap: 20px;
  align-items: center;
}
.xp__kpi {
  text-align: center;
  padding: 10px 14px;
  border-right: 1px solid rgba(255, 255, 255, 0.08);
}
.xp__kpi:last-child { border-right: 0; padding-right: 0; }
.xp__kpi:first-child { padding-left: 0; }
.xp__kpi b {
  display: block;
  font-family: 'Montserrat', sans-serif;
  font-size: clamp(20px, 2vw, 26px);
  font-weight: 700; color: #fff; line-height: 1.1;
}
.xp__kpi small { display: block; margin-top: 4px; font-size: 11.5px; color: #a8a2bf; letter-spacing: 0.04em; text-transform: uppercase; }

/* Board */
.xp__board {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 20px;
  align-items: stretch;
}

/* Tabs (left rail) */
.xp__tabs {
  display: flex; flex-direction: column; gap: 8px;
  padding: 10px;
  border-radius: 20px;
  background: linear-gradient(160deg, rgba(34, 18, 62, 0.55), rgba(16, 8, 32, 0.8));
  border: 1px solid rgba(255, 255, 255, 0.06);
  box-shadow: 0 24px 60px -36px rgba(0, 0, 0, 0.9);
}
.xp__tab {
  position: relative;
  display: grid;
  grid-template-columns: 38px 1fr;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 14px;
  background: transparent;
  border: 1px solid transparent;
  text-align: left;
  color: #cdc8da;
  cursor: pointer;
  transition: background 0.3s ease, border-color 0.3s ease, color 0.3s ease, transform 0.3s ease;
}
.xp__tab:hover { background: rgba(255, 255, 255, 0.03); color: #fff; transform: translateX(3px); }
.xp__tab.is-active {
  background: linear-gradient(90deg, rgba(168, 85, 247, 0.18), rgba(147, 51, 234, 0.05));
  border-color: rgba(192, 132, 252, 0.3);
  color: #fff;
}
.xp__tab-logo {
  width: 38px; height: 38px; border-radius: 10px;
  display: grid; place-items: center;
  background: #0a0416;
  border: 1px solid rgba(255, 255, 255, 0.08);
  overflow: hidden;
}
.xp__tab-logo img { width: 24px; height: 24px; object-fit: contain; }
.xp__tab-copy { min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.xp__tab-copy b { font-size: 13px; font-weight: 600; color: inherit; line-height: 1.2;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.xp__tab-copy small { font-size: 11px; color: #8e869f; font-family: ui-monospace, Consolas, monospace; letter-spacing: 0.02em; }
.xp__tab-ind {
  position: absolute; left: -1px; top: 20%; bottom: 20%; width: 3px;
  border-radius: 0 3px 3px 0;
  background: linear-gradient(180deg, #a855f7, #6366f1);
  opacity: 0;
  box-shadow: 0 0 10px rgba(168, 85, 247, 0.6);
  transition: opacity 0.3s ease;
}
.xp__tab.is-active .xp__tab-ind { opacity: 1; }

/* Panel */
.xp__panel {
  position: relative;
  padding: clamp(22px, 2.5vw, 32px);
  border-radius: 22px;
  background: linear-gradient(160deg, rgba(34, 18, 62, 0.65), rgba(16, 8, 32, 0.9));
  border: 1px solid rgba(255, 255, 255, 0.07);
  box-shadow: 0 30px 80px -40px rgba(0, 0, 0, 0.9);
  animation: panelIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
}
@keyframes panelIn { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }

.xp__panel-head {
  display: flex; align-items: flex-start; justify-content: space-between;
  gap: 18px; flex-wrap: wrap;
  margin-bottom: 18px;
  padding-bottom: 18px;
  border-bottom: 1px dashed rgba(255, 255, 255, 0.07);
}
.xp__panel-ident { display: flex; align-items: center; gap: 14px; min-width: 0; }
.xp__panel-logo {
  width: 56px; height: 56px; border-radius: 14px;
  display: grid; place-items: center;
  background: #0a0416;
  border: 1px solid rgba(192, 132, 252, 0.25);
  box-shadow: 0 0 20px -6px rgba(168, 85, 247, 0.4);
  overflow: hidden; flex: none;
}
.xp__panel-logo img { width: 36px; height: 36px; object-fit: contain; }
.xp__panel-ident h3 {
  margin: 0;
  font-family: 'Montserrat', sans-serif;
  font-size: clamp(18px, 1.6vw, 22px);
  font-weight: 700; color: #fff; letter-spacing: -0.015em;
}
.xp__panel-company {
  display: inline-flex; align-items: center; gap: 6px;
  margin-top: 4px;
  font-size: 13.5px; color: #c084fc; text-decoration: none;
  transition: gap 0.3s ease, color 0.3s ease;
}
.xp__panel-company i { font-size: 10px; }
.xp__panel-company:hover { color: #fff; gap: 10px; }

.xp__panel-meta { display: flex; flex-wrap: wrap; gap: 8px; }
.xp__chip {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 5px 11px; border-radius: 999px;
  font-size: 11.5px; color: #cdc8da;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
}
.xp__chip i { font-size: 10px; color: #8e869f; }
.xp__chip--date { color: #c084fc; background: rgba(168, 85, 247, 0.08); border-color: rgba(192, 132, 252, 0.3); }
.xp__chip--date i { color: #c084fc; }
.xp__chip--type { color: #6ee7b7; background: rgba(110, 231, 183, 0.08); border-color: rgba(110, 231, 183, 0.25); }
.xp__chip--type i { color: #6ee7b7; font-size: 10px; }

.xp__panel-desc { margin: 0; font-size: 14.5px; line-height: 1.7; color: #cdc8da; }

.xp__bullets {
  margin: 20px 0 0; padding: 0; list-style: none;
  display: grid; gap: 10px;
}
.xp__bullets li {
  display: grid; grid-template-columns: 22px 1fr;
  gap: 10px;
  font-size: 13.5px; line-height: 1.55; color: #b4aec4;
}
.xp__bullets i {
  display: inline-flex; align-items: center; justify-content: center;
  width: 20px; height: 20px; border-radius: 50%; margin-top: 2px;
  color: #0c0619; background: linear-gradient(135deg, #c084fc, #a855f7);
  font-size: 10px;
}
.xp__bullets span { padding-top: 2px; }

.xp__tech {
  margin-top: 22px; padding-top: 18px;
  border-top: 1px dashed rgba(255, 255, 255, 0.06);
}
.xp__tech small {
  display: block; margin-bottom: 10px;
  font-family: ui-monospace, Consolas, monospace;
  font-size: 10.5px; letter-spacing: 0.14em; text-transform: uppercase; color: #8e869f;
}
.xp__tech ul { display: flex; flex-wrap: wrap; gap: 8px; padding: 0; margin: 0; list-style: none; }
.xp__tech li {
  padding: 5px 11px; border-radius: 8px;
  font-family: ui-monospace, Consolas, monospace;
  font-size: 11.5px; color: #ddd6ee;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  transition: color 0.3s ease, border-color 0.3s ease, background 0.3s ease;
}
.xp__tech li:hover { color: #fff; border-color: rgba(192, 132, 252, 0.4); background: rgba(168, 85, 247, 0.12); }

/* Entrance */
.ani { opacity: 0; transform: translateY(26px); transition: opacity 0.8s ease, transform 0.9s cubic-bezier(0.16, 1, 0.3, 1); transition-delay: calc(var(--i) * 70ms); }
.is-in .ani { opacity: 1; transform: none; }

/* Responsive */
@media (max-width: 1000px) {
  .xp__head { grid-template-columns: 1fr; gap: 20px; }
  .xp__kpis { justify-content: start; }
  .xp__board { grid-template-columns: 1fr; }
  .xp__tabs {
    flex-direction: row; overflow-x: auto;
    padding: 8px; gap: 6px;
    scrollbar-width: none;
  }
  .xp__tabs::-webkit-scrollbar { display: none; }
  .xp__tab { grid-template-columns: 28px 1fr; flex: none; min-width: 180px; }
  .xp__tab-logo { width: 28px; height: 28px; border-radius: 8px; }
  .xp__tab-logo img { width: 18px; height: 18px; }
  .xp__tab-ind { left: 20%; right: 20%; top: auto; bottom: -1px; width: auto; height: 3px; border-radius: 3px 3px 0 0; background: linear-gradient(90deg, #a855f7, #6366f1); }
  .xp__kpi { padding: 8px 12px; }
  .xp__kpi:first-child { padding-left: 0; }
}
@media (max-width: 560px) {
  .xp__kpis { grid-template-columns: repeat(4, auto); gap: 10px; }
  .xp__kpi { padding: 6px 10px; }
  .xp__kpi b { font-size: 17px; }
  .xp__kpi small { font-size: 10.5px; }
  .xp__panel { padding: 18px; border-radius: 18px; }
  .xp__panel-head { gap: 12px; margin-bottom: 14px; padding-bottom: 14px; }
  .xp__panel-logo { width: 46px; height: 46px; }
  .xp__panel-logo img { width: 28px; height: 28px; }
  .xp__panel-ident h3 { font-size: 17px; }
  .xp__panel-company { font-size: 12.5px; }
  .xp__panel-desc { font-size: 13.5px; line-height: 1.6; }
  .xp__bullets li { font-size: 12.5px; }
  .xp__chip { font-size: 11px; }
  .xp__tab { min-width: 160px; padding: 8px 10px; }
  .xp__tab-copy b { font-size: 12px; }
  .xp__tab-copy small { font-size: 10px; }
}

@media (prefers-reduced-motion: reduce) {
  .ani, .xp__panel { opacity: 1; transform: none; transition: none; animation: none; }
}
</style>
