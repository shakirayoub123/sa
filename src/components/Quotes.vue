<template>
  <section class="tq" id="testimonials" ref="root" :class="{ 'is-in': inView }">
    <div class="tq__bg" aria-hidden="true">
      <div class="tq__glow tq__glow--a"></div>
      <div class="tq__glow tq__glow--b"></div>
      <div class="tq__grid"></div>
    </div>

    <div class="tq__wrap">
      <!-- ===== Left: intro + controls ===== -->
      <div class="intro">
        <span class="eyebrow ani" style="--i:0"><span class="eyebrow__dot"></span>Testimonials</span>
        <h2 class="title ani" style="--i:1">Client <span class="grad">Feedback</span></h2>
        <p class="sub ani" style="--i:2">What managers, founders and tech leads say about working with me.</p>

        <div class="people ani" style="--i:3">
          <div class="stack">
            <button v-for="(t, i) in testimonials" :key="t.name" type="button" class="av"
                    :class="{ 'is-active': i === active }" :style="{ '--h': hue(i), zIndex: i === active ? 20 : 10 - i }"
                    :aria-label="'Show feedback from ' + t.name" @click="go(i)">
              {{ initials(t.name) }}
            </button>
          </div>
          <div class="people__meta">
            <span class="stars"><i v-for="n in 5" :key="n" class="fa-solid fa-star"></i></span>
            <small>{{ testimonials.length }} recommendations</small>
          </div>
        </div>

        <div class="ctrl ani" style="--i:4">
          <button type="button" class="arrow" aria-label="Previous" @click="go(active - 1)"><i class="fa-solid fa-arrow-left"></i></button>
          <button type="button" class="arrow" aria-label="Next" @click="go(active + 1)"><i class="fa-solid fa-arrow-right"></i></button>
          <div class="ctrl__bar" aria-hidden="true">
            <span :key="active" :style="{ animationDuration: cycleMs + 'ms', animationPlayState: paused ? 'paused' : 'running' }"></span>
          </div>
          <span class="ctrl__count"><b>{{ pad(active + 1) }}</b>/{{ pad(testimonials.length) }}</span>
        </div>
      </div>

      <!-- ===== Right: 3D card deck ===== -->
      <div class="deck ani" style="--i:2" @mouseenter="paused = true" @mouseleave="paused = false"
           @touchstart.passive="touchStart" @touchend="touchEnd" aria-live="polite">
        <article v-for="(t, i) in testimonials" :key="t.name" class="qcard" :class="cardClass(i)" :style="cardStyle(i)"
                 :aria-hidden="i !== active">
          <div class="qcard__top">
            <span class="qcard__mark" aria-hidden="true">
              <svg viewBox="0 0 32 24"><path d="M0 24V14C0 6 4 1 12 0l1 4c-4 1-6 4-6 8h5v12H0zm19 0V14c0-8 4-13 12-14l1 4c-4 1-6 4-6 8h5v12H19z" fill="currentColor"/></svg>
            </span>
            <span class="stars"><i v-for="n in 5" :key="n" class="fa-solid fa-star"></i></span>
          </div>
          <blockquote>{{ t.feedback }}</blockquote>
          <footer>
            <span class="av av--card" :style="{ '--h': hue(i) }">{{ initials(t.name) }}</span>
            <span class="who"><b>{{ t.name }}</b><small>{{ t.role }}</small></span>
            <span class="verified"><i class="fa-solid fa-circle-check"></i></span>
          </footer>
        </article>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Quotes',
  data() {
    return {
      inView: false,
      active: 0,
      prev: -1,
      paused: false,
      cycleMs: 6000,
      testimonials: [
        {
          feedback: "Shakir's expertise in Salesforce architecture fundamentally transformed our workflows. His implementation of LWC and OmniStudio was flawless, automating countless hours of manual work. Easily one of the most reliable technical consultants I've worked with.",
          name: "Sarah Jenkins",
          role: "Director of Operations"
        },
        {
          feedback: "Incredible full-stack capabilities! Shakir was able to completely architect and deploy our web platform using the MERN stack with highly secure authentication. Not only is the app blazing fast, but his UI layouts are beautiful.",
          name: "Marcus Aurelius",
          role: "CTO, Tech Startup"
        },
        {
          feedback: "Extremely detail-oriented, highly communicative, and profoundly dedicated. Whether it was building complex Apex triggers or integrating our third-party REST APIs smoothly, Shakir consistently delivered scalable, secure solutions.",
          name: "David Chen",
          role: "Lead Project Manager"
        },
        {
          feedback: "Our transition to Health Cloud seemed daunting until Shakir took charge. His deep understanding of custom objects, Flows, and data migration made the entire operation completely seamless. A true Salesforce expert.",
          name: "Elena Rodriguez",
          role: "Healthcare Admin"
        },
        {
          feedback: "Working with Shakir is always a breeze. He bridges the gap perfectly between highly complex backend Node.js logic and beautifully fluid front-end React interactions. You rarely find a developer this well-rounded.",
          name: "James Bennett",
          role: "Product Owner"
        },
        {
          feedback: "Shakir was instrumental in building out our Adobe Acrobat integration via webhook endpoints. His Apex code was remarkably clean, completely test-covered, and fully documented.",
          name: "Aisha Patel",
          role: "Engineering Lead"
        },
        {
          feedback: "He completely optimized our custom portals on Experience Cloud. By rewriting sluggish visualforce pages into lightning-fast LWC components, he increased our user engagement metrics by almost 40%.",
          name: "Michael Chang",
          role: "VP of Digital Experience"
        },
        {
          feedback: "A fantastic problem solver. We had a massive database architecture issue haunting our MongoDB clusters, and Shakir debugged and reconstructed our data models natively within days. Highest recommendation.",
          name: "Sophia Martinez",
          role: "Backend Architect"
        },
        {
          feedback: "Shakir brings a rare combination of enterprise-grade consulting strategy and hands-on coding firepower. He didn't just write code; he proactively identified edge cases we hadn't even thought of yet.",
          name: "Robert Hughes",
          role: "Startup Founder"
        }
      ]
    }
  },
  mounted() {
    this.reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    this.io = new IntersectionObserver(([e]) => {
      this.visible = e.isIntersecting
      if (e.isIntersecting && !this.inView) { this.inView = true; this.start() }
    }, { threshold: 0.25 })
    this.io.observe(this.$refs.root)
  },
  beforeUnmount() {
    this.io && this.io.disconnect()
    clearInterval(this.timer)
  },
  methods: {
    start() {
      if (this.reduced) return
      this.elapsed = 0
      this.last = performance.now()
      this.timer = setInterval(() => {
        const now = performance.now()
        if (!this.paused && this.visible) this.elapsed += now - this.last
        this.last = now
        if (this.elapsed >= this.cycleMs) this.go(this.active + 1)
      }, 150)
    },
    go(i) {
      const n = this.testimonials.length
      this.prev = this.active
      this.active = (i + n) % n
      this.elapsed = 0
    },
    // position of card i relative to the active one: 0 = front, 1..2 = behind
    depth(i) {
      const n = this.testimonials.length
      return (i - this.active + n) % n
    },
    cardClass(i) {
      const d = this.depth(i)
      return { 'is-front': d === 0, 'is-back': d > 0 && d < 3, 'is-out': i === this.prev && d !== 0, 'is-hidden': d >= 3 && i !== this.prev }
    },
    cardStyle(i) {
      const d = this.depth(i)
      if (i === this.prev && d !== 0) return { zIndex: 40 }
      const k = Math.min(d, 3)
      return { '--d': k, zIndex: 30 - k }
    },
    touchStart(e) { this.tx = e.changedTouches[0].clientX },
    touchEnd(e) {
      const dx = e.changedTouches[0].clientX - this.tx
      if (Math.abs(dx) > 40) this.go(this.active + (dx < 0 ? 1 : -1))
    },
    initials(name) { return name.split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase() },
    hue(i) { return 262 + ((i * 37) % 80) - 30 },
    pad(n) { return String(n).padStart(2, '0') }
  }
}
</script>

<style scoped>
/* Custom class names only — global Bootstrap overrides .card/.btn/.badge. */
.tq {
  position: relative; overflow: hidden;
  padding: clamp(64px, 9vh, 104px) 0;
  color: #f4f1fb;
  font-family: 'Inter', 'Roboto', system-ui, sans-serif;
  background: #0c0619;
}
.tq__bg { position: absolute; inset: 0; pointer-events: none; }
.tq__glow { position: absolute; border-radius: 999px; filter: blur(130px); }
.tq__glow--a { width: 38vw; height: 38vw; right: 2%; top: 0; background: rgba(147, 51, 234, 0.2); }
.tq__glow--b { width: 28vw; height: 28vw; left: -8vw; bottom: -6vw; background: rgba(79, 70, 229, 0.14); }
.tq__grid {
  position: absolute; inset: 0;
  background-image: radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px);
  background-size: 26px 26px;
  -webkit-mask-image: radial-gradient(ellipse 45% 70% at 72% 50%, #000, transparent 75%);
  mask-image: radial-gradient(ellipse 45% 70% at 72% 50%, #000, transparent 75%);
}
.tq__wrap {
  position: relative; z-index: 1; max-width: 1200px; margin: 0 auto; padding: 0 24px;
  display: grid; grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr); gap: clamp(32px, 6vw, 88px); align-items: center;
}

/* ---------- Intro ---------- */
.eyebrow {
  display: inline-flex; align-items: center; gap: 9px;
  height: 32px; padding: 0 14px; border-radius: 999px;
  font-size: 12.5px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: #d8b4fe;
  background: rgba(168, 85, 247, 0.1); border: 1px solid rgba(192, 132, 252, 0.3);
}
.eyebrow__dot { width: 6px; height: 6px; border-radius: 50%; background: #c084fc; box-shadow: 0 0 8px #c084fc; }
.title { margin: 16px 0 0; font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: clamp(2rem, 3.6vw, 3rem); line-height: 1.08; letter-spacing: -0.02em; color: #fff; }
.grad { background: linear-gradient(90deg, #a855f7, #c084fc 35%, #f0abfc 50%, #a855f7 70%); background-size: 200% auto; -webkit-background-clip: text; background-clip: text; color: transparent; animation: shimmer 6s linear infinite; }
@keyframes shimmer { to { background-position: 200% center; } }
.sub { margin: 14px 0 0; max-width: 380px; font-size: 15.5px; line-height: 1.65; color: #b4aec4; }

.people { display: flex; align-items: center; gap: 16px; margin-top: 30px; }
.stack { display: flex; }
.av {
  --h: 270;
  position: relative; flex: none;
  display: inline-grid; place-items: center; border-radius: 50%;
  font-family: 'Montserrat', sans-serif; font-weight: 700; color: #fff;
  background: linear-gradient(140deg, hsl(var(--h) 85% 66%), hsl(calc(var(--h) + 25) 70% 30%));
}
.stack .av {
  width: 38px; height: 38px; margin-left: -10px; font-size: 11.5px;
  border: 2px solid #0c0619; cursor: pointer; padding: 0;
  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease;
}
.stack .av:first-child { margin-left: 0; }
.stack .av:hover { transform: translateY(-4px); }
.stack .av.is-active { transform: translateY(-6px) scale(1.12); box-shadow: 0 0 0 2px #c084fc, 0 8px 20px -4px rgba(168, 85, 247, 0.8); }
.stack .av:focus-visible { outline: 2px solid #c084fc; outline-offset: 2px; }
.people__meta { display: flex; flex-direction: column; gap: 3px; }
.people__meta small { font-size: 12.5px; color: #a39cb6; }
.stars { display: inline-flex; gap: 3px; color: #fbbf24; font-size: 12px; }
.stars i { filter: drop-shadow(0 0 4px rgba(251, 191, 36, 0.45)); }

.ctrl { display: flex; align-items: center; gap: 10px; margin-top: 30px; }
.arrow {
  width: 46px; height: 46px; border-radius: 50%; cursor: pointer; flex: none;
  display: grid; place-items: center; font-size: 14px; color: #fff;
  background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(192, 132, 252, 0.35);
  transition: background 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
}
.arrow:hover { background: linear-gradient(135deg, #9333ea, #a855f7); border-color: transparent; box-shadow: 0 0 22px rgba(168, 85, 247, 0.6); }
.arrow:active { transform: scale(0.94); }
.arrow:focus-visible { outline: 2px solid #c084fc; outline-offset: 3px; }
.ctrl__bar { position: relative; flex: 1; max-width: 140px; height: 2px; margin-left: 8px; border-radius: 2px; background: rgba(255, 255, 255, 0.1); overflow: hidden; }
.ctrl__bar span { position: absolute; inset: 0; transform-origin: left; transform: scaleX(0); background: linear-gradient(90deg, #a855f7, #f0abfc); animation: fill linear forwards; }
@keyframes fill { to { transform: scaleX(1); } }
.ctrl__count { font-size: 13.5px; color: #8f88a3; font-variant-numeric: tabular-nums; }
.ctrl__count b { color: #fff; font-weight: 600; }

/* ---------- Deck ---------- */
.deck { position: relative; height: 340px; perspective: 1400px; touch-action: pan-y; }
.qcard {
  --d: 0;
  position: absolute; inset: 0 0 auto 0; height: 300px;
  display: flex; flex-direction: column;
  padding: 28px 30px 24px;
  border-radius: 26px;
  background:
    radial-gradient(120% 90% at 100% 0%, rgba(168, 85, 247, 0.18), transparent 50%),
    linear-gradient(160deg, #1d0f37 0%, #120824 100%);
  border: 1px solid rgba(192, 132, 252, 0.22);
  box-shadow: 0 30px 70px -30px rgba(0, 0, 0, 0.95), inset 0 1px 0 rgba(255, 255, 255, 0.07);
  transform-origin: 50% 100%;
  transform: translate(calc(var(--d) * 16px), calc(var(--d) * 14px)) rotate(calc(var(--d) * 2.2deg)) scale(calc(1 - var(--d) * 0.05));
  opacity: calc(1 - var(--d) * 0.25);
  transition: transform 0.7s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.6s ease, filter 0.6s ease;
  will-change: transform, opacity;
}
.qcard.is-back { filter: brightness(0.8) saturate(0.9); border-color: rgba(192, 132, 252, 0.3); pointer-events: none; }
.qcard.is-back > * { opacity: 0; transition: opacity 0.3s ease; }
.qcard.is-hidden { opacity: 0; pointer-events: none; transform: translateY(54px) scale(0.82); }
.qcard.is-out {
  pointer-events: none;
  animation: flyOut 0.65s cubic-bezier(0.55, 0, 0.45, 1) forwards;
}
@keyframes flyOut {
  0% { transform: none; opacity: 1; }
  100% { transform: translate(-60%, -30px) rotate(-10deg) scale(0.92); opacity: 0; }
}
.qcard.is-front > * { opacity: 1; transition: opacity 0.4s ease 0.15s; }
/* glowing gradient border on the front card */
.qcard.is-front::before {
  content: ''; position: absolute; inset: -1px; border-radius: inherit; padding: 1px; pointer-events: none;
  background: conic-gradient(from var(--ang, 0deg), transparent 0 65%, rgba(216, 180, 254, 0.9) 80%, transparent 95%);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor; mask-composite: exclude;
  animation: border 6s linear infinite;
}
@property --ang { syntax: '<angle>'; inherits: false; initial-value: 0deg; }
@keyframes border { to { --ang: 360deg; } }

.qcard__top { display: flex; align-items: center; justify-content: space-between; }
.qcard__mark {
  width: 44px; height: 44px; border-radius: 14px; display: grid; place-items: center;
  color: #fff; background: linear-gradient(135deg, #9333ea, #c026d3);
  box-shadow: 0 10px 24px -8px rgba(192, 38, 211, 0.8);
}
.qcard__mark svg { width: 18px; height: 14px; }
.qcard blockquote {
  flex: 1; margin: 20px 0 0;
  font-size: 16.5px; line-height: 1.65; color: #ece7f6;
  display: -webkit-box; -webkit-line-clamp: 5; -webkit-box-orient: vertical; overflow: hidden;
}
.qcard footer { display: flex; align-items: center; gap: 12px; padding-top: 16px; border-top: 1px solid rgba(255, 255, 255, 0.07); }
.av--card { width: 42px; height: 42px; font-size: 13px; box-shadow: 0 6px 16px -6px hsl(var(--h) 80% 50% / 0.8); }
.who b { display: block; font-size: 15px; color: #fff; }
.who small { display: block; margin-top: 1px; font-size: 12.5px; color: #c084fc; }
.verified { margin-left: auto; color: #34d399; font-size: 17px; filter: drop-shadow(0 0 6px rgba(52, 211, 153, 0.5)); }

/* ---------- Entrance ---------- */
.ani { opacity: 0; transform: translateY(22px); transition: opacity 0.8s ease, transform 0.9s cubic-bezier(0.16, 1, 0.3, 1); transition-delay: calc(var(--i) * 90ms); }
.is-in .ani { opacity: 1; transform: none; }

/* ---------- Responsive ---------- */
@media (max-width: 900px) {
  .tq__wrap { grid-template-columns: 1fr; }
  .deck { height: 360px; }
  .qcard { height: 320px; }
}
@media (max-width: 520px) {
  .qcard { padding: 22px 20px 18px; height: 340px; }
  .deck { height: 380px; }
  .qcard blockquote { font-size: 15px; -webkit-line-clamp: 7; }
  .stack .av { width: 32px; height: 32px; font-size: 10px; margin-left: -9px; }
}
@media (prefers-reduced-motion: reduce) {
  .grad, .qcard.is-front::before, .ctrl__bar span { animation: none !important; }
  .qcard, .qcard > * { transition: none !important; }
  .qcard.is-out { animation: none; opacity: 0; }
  .ani { opacity: 1; transform: none; transition: none; }
}
</style>
