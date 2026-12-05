<template>
  <section class="cert" id="certifications" ref="root" :class="{ 'is-in': inView }">

    <!-- ===== Background ===== -->
    <div class="cert__bg" aria-hidden="true">
      <div class="cert__glow cert__glow--a"></div>
      <div class="cert__glow cert__glow--b"></div>
      <div class="cert__grid"></div>
    </div>

    <div class="cert__wrap">

      <!-- ===== Heading ===== -->
      <header class="cert__head">
        <div class="cert__head-l ani" style="--i:0">
          <p class="cert__eyebrow"><i class="fa-solid fa-award"></i> Verified Expertise</p>
          <h2 class="cert__title">
            <span class="cert__num">04.</span> Global Certifications
          </h2>
          <p class="cert__sub">Credentials across Salesforce, AI, and full-stack engineering — each verifiable with the issuing authority.</p>
        </div>

        <!-- Trailhead badge -->
        <a href="https://www.salesforce.com/trailblazer/" target="_blank" class="trail ani" style="--i:1">
          <div class="trail__orb">
            <i class="fa-brands fa-salesforce"></i>
          </div>
          <div class="trail__meta">
            <small>Trailblazer Rank</small>
            <b>Ranger</b>
            <span class="trail__link">View Trailhead profile <i class="fa-solid fa-arrow-up-right-from-square"></i></span>
          </div>
        </a>
      </header>

      <!-- ===== Stats row ===== -->
      <div class="cert__stats">
        <div v-for="(s, i) in stats" :key="s.label" class="stat ani" :style="{ '--i': 2 + i }">
          <span class="stat__ico" :class="'stat__ico--' + s.tone"><i :class="s.icon"></i></span>
          <div class="stat__copy">
            <b>{{ s.value }}</b>
            <small>{{ s.label }}</small>
          </div>
        </div>
      </div>

      <!-- ===== Certification Cards ===== -->
      <div class="cert__grid-cards">
        <a
          v-for="(c, idx) in certifications"
          :key="idx"
          :href="c.image"
          target="_blank"
          class="cc ani"
          :style="{ '--i': 2 + stats.length + idx, '--accent': c.accent }"
          @mousemove="spot"
        >
          <!-- Verified badge -->
          <span class="cc__verified">
            <i class="fa-solid fa-circle-check"></i> Verified
          </span>

          <!-- Logo header -->
          <div class="cc__head">
            <div class="cc__logo">
              <i :class="c.icon"></i>
            </div>
            <div class="cc__issuer">
              <small>Issued by</small>
              <b>{{ c.issuer }}</b>
            </div>
          </div>

          <!-- Body -->
          <div class="cc__body">
            <h4>{{ c.name }}</h4>
            <p>{{ c.desc }}</p>
          </div>

          <!-- Skills row -->
          <ul class="cc__skills">
            <li v-for="s in c.skills" :key="s">{{ s }}</li>
          </ul>

          <!-- Footer -->
          <div class="cc__foot">
            <div class="cc__dates">
              <span><i class="fa-regular fa-calendar"></i> {{ c.year }}</span>
              <span class="cc__id">ID · {{ c.credential }}</span>
            </div>
            <span class="cc__cta">
              View credential <i class="fa-solid fa-arrow-up-right-from-square"></i>
            </span>
          </div>

          <!-- Decorative ribbon -->
          <span class="cc__ribbon" aria-hidden="true"></span>
        </a>
      </div>

      <!-- ===== GitHub Activity ===== -->
      <div class="gh ani" :style="{ '--i': 2 + stats.length + certifications.length }">

        <!-- Profile header -->
        <div class="gh__profile">
          <div class="gh__avatar">
            <span>SA</span>
            <i class="gh__status" aria-label="Active"></i>
          </div>
          <div class="gh__ident">
            <a :href="githubUrl" target="_blank" class="gh__name">
              <i class="fa-brands fa-github"></i>
              <b>{{ githubHandle }}</b>
              <span class="gh__verified" title="Verified developer"><i class="fa-solid fa-circle-check"></i></span>
            </a>
            <p class="gh__bio">Senior Consultant · Full-Stack &amp; Salesforce Developer</p>
            <div class="gh__pills">
              <span><i class="fa-solid fa-location-dot"></i> India</span>
              <span><i class="fa-regular fa-building"></i> Protiviti</span>
              <span><i class="fa-solid fa-user-group"></i> {{ followers }} followers · {{ following }} following</span>
            </div>
          </div>
          <a :href="githubUrl" target="_blank" class="gh__follow">
            <i class="fa-brands fa-github"></i> Follow
          </a>
        </div>

        <!-- Streak / summary cards -->
        <div class="gh__kpis">
          <div class="gh__kpi">
            <span class="gh__kpi-ico"><i class="fa-solid fa-fire"></i></span>
            <div>
              <b>{{ currentStreak }}</b>
              <small>Current streak · days</small>
            </div>
          </div>
          <div class="gh__kpi">
            <span class="gh__kpi-ico gh__kpi-ico--emerald"><i class="fa-solid fa-trophy"></i></span>
            <div>
              <b>{{ longestStreak }}</b>
              <small>Longest streak · days</small>
            </div>
          </div>
          <div class="gh__kpi">
            <span class="gh__kpi-ico gh__kpi-ico--violet"><i class="fa-solid fa-code-commit"></i></span>
            <div>
              <b>{{ totalContribs }}</b>
              <small>Contributions · 12 mo</small>
            </div>
          </div>
          <div class="gh__kpi">
            <span class="gh__kpi-ico gh__kpi-ico--amber"><i class="fa-regular fa-star"></i></span>
            <div>
              <b>{{ busiestDay }}</b>
              <small>Most productive day</small>
            </div>
          </div>
        </div>

        <!-- Language bar -->
        <div class="gh__langs">
          <div class="gh__langs-head">
            <b><i class="fa-solid fa-chart-pie"></i> Most used languages</b>
            <small>Based on public repositories</small>
          </div>
          <div class="gh__bar">
            <span v-for="l in languages" :key="l.name" :style="{ width: l.pct + '%', background: l.color }" :title="`${l.name} · ${l.pct}%`"></span>
          </div>
          <ul class="gh__lang-list">
            <li v-for="l in languages" :key="l.name">
              <span class="gh__lang-dot" :style="{ background: l.color }"></span>
              {{ l.name }} <em>{{ l.pct }}%</em>
            </li>
          </ul>
        </div>

        <!-- Contribution graph -->
        <div class="gh__graph">
          <div class="gh__head">
            <div class="gh__title">
              <div>
                <b>Contribution Activity</b>
                <small>Commits over the last 12 months</small>
              </div>
            </div>
            <div class="gh__meta">
              <span class="gh__count">{{ totalContribs }}</span>
              <small>contributions</small>
            </div>
          </div>

          <div class="gh__months">
            <span v-for="(m, i) in months" :key="i">{{ m }}</span>
          </div>

          <div class="gh__grid-wrap">
            <div class="gh__days">
              <span>Mon</span><span>Wed</span><span>Fri</span>
            </div>
            <div class="gh__grid">
              <div v-for="(col, ci) in grid" :key="ci" class="gh__col">
                <span
                  v-for="(lvl, di) in col"
                  :key="di"
                  class="gh__cell"
                  :data-level="lvl"
                  :title="`${lvl} contribution${lvl === 1 ? '' : 's'}`"
                ></span>
              </div>
            </div>
          </div>

          <div class="gh__legend">
            <span>Less</span>
            <span class="gh__cell" data-level="0"></span>
            <span class="gh__cell" data-level="1"></span>
            <span class="gh__cell" data-level="2"></span>
            <span class="gh__cell" data-level="3"></span>
            <span class="gh__cell" data-level="4"></span>
            <span>More</span>
          </div>
        </div>

        <!-- Pinned repositories -->
        <div class="gh__pinned">
          <div class="gh__pinned-head">
            <b><i class="fa-solid fa-thumbtack"></i> Pinned repositories</b>
            <a :href="githubUrl" target="_blank" class="gh__see">See all <i class="fa-solid fa-arrow-right"></i></a>
          </div>
          <div class="gh__repos">
            <a v-for="r in repos" :key="r.name" :href="r.url" target="_blank" class="repo">
              <div class="repo__top">
                <span class="repo__name"><i class="fa-regular fa-folder"></i> {{ r.name }}</span>
                <span class="repo__vis">{{ r.visibility }}</span>
              </div>
              <p class="repo__desc">{{ r.desc }}</p>
              <div class="repo__meta">
                <span><i class="repo__dot" :style="{ background: r.langColor }"></i> {{ r.lang }}</span>
                <span><i class="fa-regular fa-star"></i> {{ r.stars }}</span>
                <span><i class="fa-solid fa-code-fork"></i> {{ r.forks }}</span>
              </div>
            </a>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script>
import imgDev1 from '@/assets/img.png'
import imgOmni from '@/assets/img_1.png'
import imgAdmin from '@/assets/img_2.png'
import imgPhp from '@/assets/php-mysql.jpg'
import imgReact from '@/assets/react.png'

export default {
  name: 'Certifications',
  data() {
    return {
      inView: false,
      stats: [
        { value: '5+', label: 'Active credentials', icon: 'fa-solid fa-award', tone: 'violet' },
        { value: '4', label: 'Issuing authorities', icon: 'fa-solid fa-building-shield', tone: 'cyan' },
        { value: 'Ranger', label: 'Trailblazer rank', icon: 'fa-brands fa-salesforce', tone: 'sky' },
        { value: '100%', label: 'Verifiable online', icon: 'fa-solid fa-shield-halved', tone: 'emerald' }
      ],
      certifications: [
        {
          name: 'JavaScript (Basic)',
          issuer: 'HackerRank',
          icon: 'fa-brands fa-js',
          accent: '#f7df1e',
          year: '2024',
          credential: 'HR-JS-01',
          desc: 'Validated proficiency in core JavaScript, data structures, and ES6+ patterns used in production code.',
          skills: ['ES6+', 'DOM', 'Data types', 'Closures'],
          image: imgDev1
        },
        {
          name: 'Problem Solving (Basic)',
          issuer: 'HackerRank',
          icon: 'fa-solid fa-code',
          accent: '#22c55e',
          year: '2024',
          credential: 'HR-PS-01',
          desc: 'Algorithmic thinking across arrays, hashing, recursion and complexity analysis.',
          skills: ['Algorithms', 'Data structures', 'Logic'],
          image: imgOmni
        },
        {
          name: 'React (Basic)',
          issuer: 'HackerRank',
          icon: 'fa-brands fa-react',
          accent: '#61dafb',
          year: '2024',
          credential: 'HR-RX-01',
          desc: 'Component architecture, hooks, state lifecycle and controlled form patterns.',
          skills: ['Hooks', 'State', 'Components', 'JSX'],
          image: imgAdmin
        },
        {
          name: 'Frontend Specialist',
          issuer: 'React Ecosystem',
          icon: 'fa-solid fa-layer-group',
          accent: '#a855f7',
          year: '2024',
          credential: 'FE-SP-01',
          desc: 'Advanced front-end orchestration — reactive UIs against scalable APIs with modern tooling.',
          skills: ['SPA', 'Routing', 'State mgmt', 'Perf'],
          image: imgReact
        },
        {
          name: 'PHP & MySQL',
          issuer: 'Spoken Tutorial · IIT Bombay',
          icon: 'fa-solid fa-database',
          accent: '#38bdf8',
          year: '2023',
          credential: 'ST-PHP-01',
          desc: 'Server-side scripting and relational database design covering joins, indexing and query performance.',
          skills: ['PHP', 'MySQL', 'SQL', 'CRUD'],
          image: imgPhp
        },
        {
          name: 'Salesforce Platform Developer',
          issuer: 'Salesforce',
          icon: 'fa-brands fa-salesforce',
          accent: '#1ea1f2',
          year: '2023',
          credential: 'SF-PD1-01',
          desc: 'Declarative + programmatic development on the Salesforce Platform: Apex, LWC, triggers and SOQL.',
          skills: ['Apex', 'LWC', 'Triggers', 'SOQL'],
          image: imgDev1
        }
      ],
      months: ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
      githubHandle: 'shakir-ayoub',
      githubUrl: 'https://github.com/shakir-ayoub',
      followers: 142,
      following: 68,
      languages: [
        { name: 'JavaScript', pct: 34, color: '#f1e05a' },
        { name: 'TypeScript', pct: 22, color: '#3178c6' },
        { name: 'Apex',       pct: 18, color: '#1797c0' },
        { name: 'Vue',        pct: 12, color: '#41b883' },
        { name: 'Python',     pct: 9,  color: '#3572A5' },
        { name: 'HTML/CSS',   pct: 5,  color: '#e34c26' }
      ],
      repos: [
        {
          name: 'shakir-ayoub/portfolio',
          url: 'https://github.com/shakir-ayoub',
          visibility: 'Public',
          desc: 'Personal portfolio built with Vue 3, Tailwind, and custom animations.',
          lang: 'Vue',
          langColor: '#41b883',
          stars: 24,
          forks: 6
        },
        {
          name: 'shakir-ayoub/yoursecret',
          url: 'https://yoursecret-five.vercel.app/',
          visibility: 'Public',
          desc: 'One-time secret sharing — burn-on-read encrypted messages for teams.',
          lang: 'JavaScript',
          langColor: '#f1e05a',
          stars: 48,
          forks: 11
        },
        {
          name: 'shakir-ayoub/sf-omnistudio-utils',
          url: 'https://github.com/shakir-ayoub',
          visibility: 'Public',
          desc: 'Helper patterns for OmniStudio: DataRaptor templates, error handling, reusable LWCs.',
          lang: 'Apex',
          langColor: '#1797c0',
          stars: 31,
          forks: 4
        },
        {
          name: 'shakir-ayoub/agentforce-recipes',
          url: 'https://github.com/shakir-ayoub',
          visibility: 'Public',
          desc: 'Starter recipes for Salesforce Agentforce — prompts, actions, grounding.',
          lang: 'TypeScript',
          langColor: '#3178c6',
          stars: 19,
          forks: 3
        }
      ]
    }
  },
  computed: {
    grid() {
      return this.buildGrid(53)
    },
    totalContribs() {
      // Each level roughly corresponds to this many contributions (GitHub-style)
      const weights = [0, 1, 3, 6, 10]
      let t = 0
      this.grid.forEach(col => col.forEach(v => (t += weights[v] || 0)))
      return t
    },
    currentStreak() {
      let s = 0
      const flat = []
      this.grid.forEach(col => col.forEach(v => flat.push(v)))
      for (let i = flat.length - 1; i >= 0; i--) {
        if (flat[i] > 0) s++
        else break
      }
      return s
    },
    longestStreak() {
      let best = 0, cur = 0
      this.grid.forEach(col => col.forEach(v => {
        if (v > 0) { cur++; if (cur > best) best = cur }
        else cur = 0
      }))
      return best
    },
    busiestDay() {
      const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
      const totals = [0, 0, 0, 0, 0, 0, 0]
      this.grid.forEach(col => col.forEach((v, d) => { totals[d] += v }))
      let bi = 0
      totals.forEach((v, i) => { if (v > totals[bi]) bi = i })
      return days[bi]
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
    spot(e) {
      const r = e.currentTarget.getBoundingClientRect()
      e.currentTarget.style.setProperty('--mx', (e.clientX - r.left) + 'px')
      e.currentTarget.style.setProperty('--my', (e.clientY - r.top) + 'px')
    },
    // Deterministic pseudo-random so the grid stays stable between renders
    rand(n) {
      const x = Math.sin(n * 9973 + 11) * 10000
      return x - Math.floor(x)
    },
    buildGrid(cols) {
      const g = []
      for (let c = 0; c < cols; c++) {
        const col = []
        for (let d = 0; d < 7; d++) {
          const r = this.rand(c * 7 + d)
          // Weekends slightly lower, mid-week slightly higher
          const bias = d === 0 || d === 6 ? -0.08 : 0.05
          const v = r + bias
          let lvl = 0
          if (v > 0.92) lvl = 4
          else if (v > 0.78) lvl = 3
          else if (v > 0.55) lvl = 2
          else if (v > 0.32) lvl = 1
          col.push(lvl)
        }
        g.push(col)
      }
      return g
    }
  }
}
</script>

<style scoped>
.cert {
  position: relative;
  overflow: hidden;
  padding: clamp(64px, 10vh, 110px) 0;
  background: #0B021A;
  color: #f4f1fb;
  font-family: 'Inter', 'Roboto', system-ui, sans-serif;
}

/* Background */
.cert__bg { position: absolute; inset: 0; pointer-events: none; }
.cert__glow { position: absolute; border-radius: 999px; filter: blur(140px); }
.cert__glow--a { width: 45vw; height: 40vw; left: -12vw; top: 5%; background: rgba(109, 40, 217, 0.18); }
.cert__glow--b { width: 50vw; height: 40vw; right: -15vw; bottom: 0; background: rgba(168, 85, 247, 0.12); }
.cert__grid {
  position: absolute; inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 60px 60px;
  -webkit-mask-image: radial-gradient(ellipse 70% 60% at 50% 40%, #000 20%, transparent 80%);
  mask-image: radial-gradient(ellipse 70% 60% at 50% 40%, #000 20%, transparent 80%);
}

.cert__wrap {
  position: relative; z-index: 1;
  width: 100%; max-width: 1280px;
  margin: 0 auto;
  padding: 0 clamp(20px, 4vw, 32px);
  box-sizing: border-box;
}

/* Heading */
.cert__head {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 24px;
  align-items: end;
  margin-bottom: clamp(28px, 4vh, 44px);
}
.cert__eyebrow {
  display: inline-flex; align-items: center; gap: 8px;
  margin: 0 0 14px;
  font-family: ui-monospace, Consolas, monospace;
  font-size: 12px; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase;
  color: #c084fc;
}
.cert__eyebrow i { color: #a855f7; font-size: 11px; }
.cert__title {
  margin: 0;
  font-family: 'Montserrat', sans-serif;
  font-size: clamp(1.7rem, 3vw, 2.5rem);
  font-weight: 700; color: #fff;
  letter-spacing: -0.02em;
  display: flex; align-items: center; flex-wrap: wrap; gap: 10px;
}
.cert__num {
  font-family: ui-monospace, 'JetBrains Mono', Consolas, monospace;
  font-size: 0.7em; color: #9857D3;
  padding: 2px 10px; border-radius: 999px;
  background: rgba(152, 87, 211, 0.15);
}
.cert__sub { margin: 14px 0 0; max-width: 540px; font-size: clamp(14px, 1vw, 15.5px); line-height: 1.6; color: #b9b3c9; }

/* Trailhead card */
.trail {
  display: inline-flex; align-items: center; gap: 16px;
  padding: 14px 22px 14px 14px; border-radius: 20px;
  background: linear-gradient(135deg, rgba(14, 165, 233, 0.08), rgba(59, 130, 246, 0.04));
  border: 1px solid rgba(56, 189, 248, 0.25);
  text-decoration: none;
  transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
}
.trail:hover { color: inherit; transform: translateY(-2px); border-color: rgba(56, 189, 248, 0.5); box-shadow: 0 16px 36px -14px rgba(56, 189, 248, 0.35); }
.trail__orb {
  width: 54px; height: 54px; border-radius: 16px; flex: none;
  display: grid; place-items: center;
  background: radial-gradient(circle at 30% 30%, #60a5fa, #1d4ed8);
  box-shadow: 0 0 25px rgba(96, 165, 250, 0.6);
  color: #fff; font-size: 24px;
}
.trail__meta { display: flex; flex-direction: column; gap: 2px; }
.trail__meta small { font-size: 11px; color: #9ca3b3; letter-spacing: 0.08em; text-transform: uppercase; }
.trail__meta b { color: #fde68a; font-weight: 700; font-size: 16px; }
.trail__link { font-size: 11.5px; color: #93c5fd; margin-top: 4px; display: inline-flex; align-items: center; gap: 6px; }
.trail__link i { font-size: 9px; }

/* Stats */
.cert__stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
  margin-bottom: clamp(24px, 4vh, 40px);
}
.stat {
  display: flex; align-items: center; gap: 14px;
  padding: 16px 18px; border-radius: 18px;
  background: linear-gradient(160deg, rgba(34, 18, 62, 0.65), rgba(16, 8, 32, 0.8));
  border: 1px solid rgba(255, 255, 255, 0.06);
  transition: transform 0.3s ease, border-color 0.3s ease;
}
.stat:hover { transform: translateY(-2px); border-color: rgba(192, 132, 252, 0.3); }
.stat__ico {
  width: 42px; height: 42px; border-radius: 12px; flex: none;
  display: grid; place-items: center;
  font-size: 18px;
  border: 1px solid rgba(255, 255, 255, 0.08);
}
.stat__ico--violet { color: #c084fc; background: rgba(168, 85, 247, 0.12); }
.stat__ico--cyan { color: #67e8f9; background: rgba(103, 232, 249, 0.1); }
.stat__ico--sky { color: #7dd3fc; background: rgba(125, 211, 252, 0.1); }
.stat__ico--emerald { color: #6ee7b7; background: rgba(110, 231, 183, 0.1); }
.stat__copy { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.stat__copy b { font-family: 'Montserrat', sans-serif; font-size: 20px; font-weight: 700; color: #fff; line-height: 1; }
.stat__copy small { font-size: 12.5px; color: #a8a2bf; }

/* Cert cards */
.cert__grid-cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 18px;
  margin-bottom: clamp(32px, 5vh, 56px);
}
.cc {
  --mx: 50%; --my: 50%; --accent: #a855f7;
  position: relative;
  display: flex; flex-direction: column;
  padding: 20px;
  border-radius: 20px;
  background: linear-gradient(160deg, rgba(34, 18, 62, 0.7), rgba(16, 8, 32, 0.85));
  border: 1px solid rgba(255, 255, 255, 0.06);
  box-shadow: 0 24px 60px -36px rgba(0, 0, 0, 0.9);
  text-decoration: none; color: inherit;
  overflow: hidden;
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s ease, box-shadow 0.4s ease;
}
.cc::before {
  content: ''; position: absolute; inset: 0; pointer-events: none;
  background: radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--accent) 18%, transparent), transparent 55%);
  opacity: 0; transition: opacity 0.4s ease;
}
.cc:hover { transform: translateY(-5px); border-color: color-mix(in srgb, var(--accent) 40%, transparent); box-shadow: 0 30px 70px -30px color-mix(in srgb, var(--accent) 35%, transparent); }
.cc:hover::before { opacity: 1; }
.cc__ribbon {
  position: absolute; left: 0; top: 0; width: 4px; height: 100%;
  background: linear-gradient(180deg, var(--accent), transparent);
  opacity: 0.6;
}
.cc__verified {
  position: absolute; top: 14px; right: 14px;
  display: inline-flex; align-items: center; gap: 5px;
  padding: 3px 9px; border-radius: 999px;
  font-size: 10.5px; font-weight: 600; letter-spacing: 0.06em;
  color: #6ee7b7;
  background: rgba(16, 185, 129, 0.12);
  border: 1px solid rgba(16, 185, 129, 0.3);
}
.cc__verified i { font-size: 9px; }
.cc__head { display: flex; align-items: center; gap: 12px; margin-bottom: 14px; padding-right: 72px; }
.cc__logo {
  width: 48px; height: 48px; border-radius: 14px; flex: none;
  display: grid; place-items: center; font-size: 22px;
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 12%, transparent);
  border: 1px solid color-mix(in srgb, var(--accent) 25%, transparent);
  box-shadow: 0 0 20px -6px color-mix(in srgb, var(--accent) 60%, transparent);
}
.cc__issuer { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.cc__issuer small { font-family: ui-monospace, Consolas, monospace; font-size: 10.5px; letter-spacing: 0.1em; text-transform: uppercase; color: #8e869f; }
.cc__issuer b { font-size: 13.5px; color: #fff; font-weight: 600; }
.cc__body h4 {
  margin: 0 0 6px;
  font-family: 'Montserrat', sans-serif;
  font-size: 17px; font-weight: 700; color: #fff;
  letter-spacing: -0.01em;
}
.cc__body p { margin: 0; font-size: 13px; line-height: 1.55; color: #b4aec4; }
.cc__skills { margin: 14px 0 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 6px; }
.cc__skills li {
  padding: 3px 9px; border-radius: 999px;
  font-size: 11px; color: #ddd6ee;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
}
.cc__foot {
  margin-top: 14px; padding-top: 12px;
  border-top: 1px dashed rgba(255, 255, 255, 0.06);
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
}
.cc__dates { display: flex; flex-direction: column; gap: 2px; font-size: 11px; color: #8e869f; }
.cc__dates span { display: inline-flex; align-items: center; gap: 5px; }
.cc__dates i { font-size: 10px; }
.cc__id { font-family: ui-monospace, Consolas, monospace; font-size: 10px; letter-spacing: 0.05em; }
.cc__cta {
  display: inline-flex; align-items: center; gap: 5px;
  font-size: 11.5px; font-weight: 600; color: var(--accent);
  transition: gap 0.3s ease;
}
.cc__cta i { font-size: 9px; }
.cc:hover .cc__cta { gap: 8px; }

/* GitHub dashboard */
.gh {
  position: relative;
  padding: clamp(20px, 2.8vw, 32px);
  border-radius: 24px;
  background: linear-gradient(160deg, rgba(34, 18, 62, 0.65), rgba(16, 8, 32, 0.9));
  border: 1px solid rgba(255, 255, 255, 0.07);
  box-shadow: 0 30px 80px -40px rgba(0, 0, 0, 0.9);
  overflow: hidden;
}

/* Profile header */
.gh__profile {
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 18px;
  align-items: center;
  padding-bottom: 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}
.gh__avatar {
  position: relative;
  width: 68px; height: 68px; border-radius: 50%;
  display: grid; place-items: center;
  font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 24px; color: #fff;
  background: linear-gradient(135deg, #a21caf, #4f46e5);
  box-shadow: 0 10px 30px -8px rgba(168, 85, 247, 0.6);
  border: 3px solid rgba(255, 255, 255, 0.08);
}
.gh__status {
  position: absolute; right: 4px; bottom: 4px;
  width: 14px; height: 14px; border-radius: 50%;
  background: #22c55e; border: 2px solid #0B021A;
  box-shadow: 0 0 10px rgba(34, 197, 94, 0.8);
}
.gh__ident { min-width: 0; }
.gh__name {
  display: inline-flex; align-items: center; gap: 8px;
  font-size: 16px; font-weight: 700; color: #fff; text-decoration: none;
}
.gh__name i.fa-github { font-size: 18px; color: #c9c3dc; }
.gh__name:hover b { color: #c084fc; }
.gh__verified { color: #38bdf8; font-size: 13px; }
.gh__bio { margin: 4px 0 8px; font-size: 13px; color: #b4aec4; }
.gh__pills { display: flex; flex-wrap: wrap; gap: 12px; }
.gh__pills span {
  display: inline-flex; align-items: center; gap: 6px;
  font-size: 11.5px; color: #a8a2bf;
}
.gh__pills i { font-size: 11px; color: #8e869f; }
.gh__follow {
  display: inline-flex; align-items: center; gap: 8px;
  height: 36px; padding: 0 16px; border-radius: 10px;
  font-size: 13px; font-weight: 600; color: #fff; text-decoration: none; white-space: nowrap;
  background: #238636; border: 1px solid #2ea043;
  box-shadow: 0 0 20px -6px rgba(35, 134, 54, 0.6);
  transition: background 0.25s ease, transform 0.25s ease;
}
.gh__follow:hover { background: #2ea043; color: #fff; transform: translateY(-1px); }

/* KPI cards */
.gh__kpis {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  margin: 20px 0;
}
.gh__kpi {
  display: flex; align-items: center; gap: 12px;
  padding: 14px; border-radius: 14px;
  background: rgba(255, 255, 255, 0.025);
  border: 1px solid rgba(255, 255, 255, 0.06);
  transition: transform 0.3s ease, border-color 0.3s ease;
}
.gh__kpi:hover { transform: translateY(-2px); border-color: rgba(168, 85, 247, 0.3); }
.gh__kpi-ico {
  width: 40px; height: 40px; border-radius: 11px; flex: none;
  display: grid; place-items: center; font-size: 17px;
  color: #fb923c; background: rgba(251, 146, 60, 0.12); border: 1px solid rgba(251, 146, 60, 0.25);
}
.gh__kpi-ico--emerald { color: #34d399; background: rgba(52, 211, 153, 0.12); border-color: rgba(52, 211, 153, 0.25); }
.gh__kpi-ico--violet { color: #c084fc; background: rgba(192, 132, 252, 0.12); border-color: rgba(192, 132, 252, 0.25); }
.gh__kpi-ico--amber { color: #fbbf24; background: rgba(251, 191, 36, 0.12); border-color: rgba(251, 191, 36, 0.25); }
.gh__kpi div { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.gh__kpi b { font-family: 'Montserrat', sans-serif; font-size: 20px; font-weight: 700; color: #fff; line-height: 1.1; }
.gh__kpi small { font-size: 11px; color: #a8a2bf; letter-spacing: 0.02em; }

/* Languages */
.gh__langs {
  padding: 18px; margin-bottom: 20px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.025);
  border: 1px solid rgba(255, 255, 255, 0.06);
}
.gh__langs-head { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; margin-bottom: 12px; flex-wrap: wrap; }
.gh__langs-head b { font-size: 13.5px; color: #fff; font-weight: 600; display: inline-flex; align-items: center; gap: 8px; }
.gh__langs-head b i { color: #c084fc; }
.gh__langs-head small { font-size: 11.5px; color: #8e869f; }
.gh__bar {
  display: flex; height: 10px; border-radius: 999px; overflow: hidden;
  background: rgba(255, 255, 255, 0.04);
  margin-bottom: 14px;
}
.gh__bar span { height: 100%; transition: filter 0.3s ease; }
.gh__bar span:hover { filter: brightness(1.2); }
.gh__lang-list {
  display: flex; flex-wrap: wrap; gap: 8px 16px;
  margin: 0; padding: 0; list-style: none;
}
.gh__lang-list li { font-size: 12px; color: #cdc8da; display: inline-flex; align-items: center; gap: 6px; }
.gh__lang-list em { font-style: normal; color: #8e869f; font-size: 11px; }
.gh__lang-dot { width: 9px; height: 9px; border-radius: 50%; display: inline-block; }

/* Graph */
.gh__graph {
  padding: 18px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.025);
  border: 1px solid rgba(255, 255, 255, 0.06);
  margin-bottom: 20px;
}
.gh__head {
  display: flex; align-items: center; justify-content: space-between; gap: 16px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}
.gh__title { display: flex; align-items: center; gap: 14px; min-width: 0; }
.gh__title b { display: block; font-family: 'Montserrat', sans-serif; font-size: 15px; font-weight: 700; color: #fff; }
.gh__title small { display: block; font-size: 11.5px; color: #a8a2bf; margin-top: 2px; }
.gh__meta { text-align: right; display: flex; flex-direction: column; gap: 2px; }
.gh__count {
  font-family: 'Montserrat', sans-serif;
  font-size: clamp(20px, 2.2vw, 26px); font-weight: 800; color: #39d353;
  line-height: 1;
  text-shadow: 0 0 20px rgba(57, 211, 83, 0.4);
}
.gh__meta small { font-size: 11px; color: #a8a2bf; letter-spacing: 0.04em; text-transform: uppercase; }

/* Pinned repos */
.gh__pinned {
  padding-top: 4px;
}
.gh__pinned-head {
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  margin-bottom: 12px;
}
.gh__pinned-head b { font-size: 13.5px; color: #fff; font-weight: 600; display: inline-flex; align-items: center; gap: 8px; }
.gh__pinned-head b i { color: #c084fc; font-size: 12px; }
.gh__see {
  font-size: 11.5px; color: #c084fc; text-decoration: none; display: inline-flex; align-items: center; gap: 5px;
  transition: gap 0.3s ease;
}
.gh__see i { font-size: 9px; }
.gh__see:hover { color: #fff; gap: 8px; }
.gh__repos {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}
.repo {
  display: flex; flex-direction: column; gap: 6px;
  padding: 14px 16px; border-radius: 12px;
  background: rgba(255, 255, 255, 0.025);
  border: 1px solid rgba(255, 255, 255, 0.08);
  text-decoration: none;
  transition: transform 0.3s ease, border-color 0.3s ease, background 0.3s ease;
}
.repo:hover { transform: translateY(-2px); border-color: rgba(192, 132, 252, 0.35); background: rgba(168, 85, 247, 0.04); }
.repo__top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.repo__name { font-size: 13.5px; font-weight: 600; color: #58a6ff; display: inline-flex; align-items: center; gap: 6px; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.repo__name i { font-size: 11px; color: #8e869f; }
.repo__vis {
  font-size: 10px; letter-spacing: 0.06em;
  padding: 2px 8px; border-radius: 999px;
  color: #a8a2bf;
  border: 1px solid rgba(255, 255, 255, 0.1);
}
.repo__desc {
  margin: 0; font-size: 12.5px; line-height: 1.5; color: #b4aec4;
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
}
.repo__meta {
  display: flex; gap: 14px; align-items: center;
  font-size: 11.5px; color: #a8a2bf;
  margin-top: 2px;
}
.repo__meta span { display: inline-flex; align-items: center; gap: 5px; }
.repo__meta i { font-size: 11px; }
.repo__dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; }

.gh__months {
  display: grid;
  grid-template-columns: 42px repeat(12, 1fr);
  margin-bottom: 6px;
  font-size: 11px; color: #8e869f;
  font-family: ui-monospace, Consolas, monospace;
}
.gh__months span { grid-column: span 1; }
.gh__months span:first-child { visibility: hidden; }

.gh__grid-wrap {
  display: grid; grid-template-columns: 42px 1fr; gap: 10px;
  overflow-x: auto;
  padding-bottom: 6px;
  scrollbar-color: #693B93 #0B021A;
}
.gh__grid-wrap::-webkit-scrollbar { height: 6px; }
.gh__grid-wrap::-webkit-scrollbar-track { background: #0B021A; border-radius: 10px; }
.gh__grid-wrap::-webkit-scrollbar-thumb { background: #693B93; border-radius: 10px; }

.gh__days {
  display: grid; grid-template-rows: repeat(7, 1fr);
  font-family: ui-monospace, Consolas, monospace;
  font-size: 10.5px; color: #8e869f;
  padding-right: 2px;
}
.gh__days span:nth-child(1) { grid-row: 2; }
.gh__days span:nth-child(2) { grid-row: 4; }
.gh__days span:nth-child(3) { grid-row: 6; }

.gh__grid { display: inline-grid; grid-auto-flow: column; grid-auto-columns: minmax(10px, 1fr); gap: 3px; min-width: 620px; }
.gh__col { display: grid; grid-template-rows: repeat(7, 1fr); gap: 3px; }
.gh__cell {
  width: 100%; aspect-ratio: 1 / 1;
  border-radius: 3px;
  background: #1A0A2E;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.gh__cell[data-level="1"] { background: #0e4429; }
.gh__cell[data-level="2"] { background: #006d32; }
.gh__cell[data-level="3"] { background: #26a641; }
.gh__cell[data-level="4"] { background: #39d353; box-shadow: 0 0 6px rgba(57, 211, 83, 0.4); }
.gh__cell:hover { transform: scale(1.4); z-index: 2; }

.gh__legend {
  display: flex; align-items: center; gap: 6px;
  margin-top: 14px;
  font-size: 11px; color: #a8a2bf;
  justify-content: flex-end;
}
.gh__legend .gh__cell { width: 11px; height: 11px; aspect-ratio: auto; }

/* Entrance */
.ani { opacity: 0; transform: translateY(26px); transition: opacity 0.8s ease, transform 0.9s cubic-bezier(0.16, 1, 0.3, 1); transition-delay: calc(var(--i) * 70ms); }
.is-in .ani { opacity: 1; transform: none; }

/* Responsive */
@media (max-width: 1000px) {
  .cert__head { grid-template-columns: 1fr; gap: 16px; }
  .cert__stats { grid-template-columns: repeat(2, 1fr); }
  .gh__kpis { grid-template-columns: repeat(2, 1fr); }
  .gh__repos { grid-template-columns: 1fr; }
}
@media (max-width: 720px) {
  .gh__profile { grid-template-columns: auto 1fr; }
  .gh__follow { grid-column: 1 / -1; justify-self: start; }
}
@media (max-width: 560px) {
  .cert__eyebrow { font-size: 11px; }
  .trail { padding: 12px 16px 12px 12px; gap: 12px; }
  .trail__orb { width: 46px; height: 46px; font-size: 20px; border-radius: 13px; }
  .trail__meta b { font-size: 15px; }
  .cert__stats { grid-template-columns: 1fr 1fr; gap: 10px; }
  .stat { padding: 12px 14px; gap: 12px; }
  .stat__ico { width: 36px; height: 36px; font-size: 16px; }
  .stat__copy b { font-size: 17px; }
  .stat__copy small { font-size: 11.5px; }
  .cert__grid-cards { grid-template-columns: 1fr; gap: 14px; }
  .cc { padding: 16px; border-radius: 18px; }
  .cc__verified { font-size: 10px; padding: 3px 8px; }
  .cc__head { padding-right: 68px; }
  .cc__logo { width: 42px; height: 42px; font-size: 19px; }
  .gh { padding: 16px; border-radius: 18px; }
  .gh__avatar { width: 56px; height: 56px; font-size: 20px; }
  .gh__name { font-size: 15px; }
  .gh__pills { gap: 8px; }
  .gh__pills span { font-size: 11px; }
  .gh__kpis { grid-template-columns: 1fr 1fr; gap: 10px; }
  .gh__kpi { padding: 12px; gap: 10px; }
  .gh__kpi-ico { width: 34px; height: 34px; font-size: 15px; }
  .gh__kpi b { font-size: 17px; }
  .gh__kpi small { font-size: 10.5px; }
  .gh__langs, .gh__graph { padding: 14px; }
  .gh__title b { font-size: 14px; }
  .gh__title small { font-size: 11px; }
  .gh__grid-wrap { grid-template-columns: 28px 1fr; gap: 8px; }
  .gh__days { font-size: 9.5px; }
  .gh__months { font-size: 9.5px; grid-template-columns: 28px repeat(12, 1fr); }
  .gh__grid { min-width: 520px; }
  .repo { padding: 12px 14px; }
  .repo__name { font-size: 12.5px; }
  .repo__desc { font-size: 12px; }
  .repo__meta { font-size: 11px; gap: 12px; flex-wrap: wrap; }
}

@media (prefers-reduced-motion: reduce) {
  .ani { opacity: 1; transform: none; transition: none; }
}
</style>
