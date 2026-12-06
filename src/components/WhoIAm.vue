<template>
  <div class="ab" ref="root">
    <!-- ===== Atmospheric Background ===== -->
    <div class="ab__bg" aria-hidden="true">
      <div class="ab__glow ab__glow--a"></div>
      <div class="ab__glow ab__glow--b"></div>
      <div class="ab__grid"></div>
    </div>

    <div class="ab__wrap">
      <!-- ===== 1. Hero Section ===== -->
      <section class="ab-hero">
        <div class="ab-hero__inner">
          <span class="ab-badge ab-rise" style="--d:0">
            <span class="ab-badge__dot"><span></span></span>
            Senior Consultant · Salesforce &amp; Full-Stack
          </span>

          <h1 class="ab-title ab-rise" style="--d:1">
            Systems engineered for scale,<br />
            <span class="ab-grad">designed for humans.</span>
          </h1>

          <p class="ab-lead ab-rise" style="--d:2">
            5+ years building enterprise Salesforce ecosystems, AI-driven Agentforce workflows,
            and full-stack web applications that turn complex business logic into seamless digital experiences.
          </p>

          <div class="ab-hero__ctas ab-rise" style="--d:3">
            <router-link to="/#portfolio" class="ab-btn ab-btn--primary">
              View Projects <i class="fa-solid fa-arrow-right"></i>
            </router-link>
            <router-link to="/#contact" class="ab-btn ab-btn--outline">
              <i class="fa-regular fa-paper-plane"></i> Let's Connect
            </router-link>
            <a href="/Shakir_Ayoub_B.docx" download class="ab-btn ab-btn--ghost">
              <i class="fa-solid fa-download"></i> Resume
            </a>
          </div>

          <div class="ab-hero__stats ab-rise" style="--d:4">
            <div class="ab-stat">
              <b>5+</b>
              <small>Years Experience</small>
            </div>
            <div class="ab-stat">
              <b>20+</b>
              <small>Projects Delivered</small>
            </div>
            <div class="ab-stat">
              <b>15+</b>
              <small>Enterprise Clients</small>
            </div>
            <div class="ab-stat">
              <b>Noida, IN</b>
              <small>Current Base</small>
            </div>
          </div>
        </div>
      </section>

      <!-- ===== 2. Who I Am (Bio & Portrait) ===== -->
      <section class="ab-bio">
        <div class="ab-bio__media">
          <div class="ab-photo-card" @mousemove="spot">
            <div class="ab-photo-card__frame">
              <img src="../assets/hero-photo.png" alt="Shakir Ayoub" />
            </div>
            <div class="ab-photo-card__meta">
              <div>
                <b>Shakir Ayoub</b>
                <small>Protiviti India · Senior Consultant</small>
              </div>
              <span class="ab-pill">Available</span>
            </div>
          </div>
        </div>

        <div class="ab-bio__copy">
          <span class="ab-eyebrow"><span class="ab-eyebrow__num">01.</span> Who I Am</span>
          <h2 class="ab-h2">Bridging enterprise architecture with intuitive product craft.</h2>

          <div class="ab-bio__text">
            <p>
              I'm a Senior Software &amp; Salesforce Consultant based in Noida, India, with 5+ years of hands-on
              experience architecting production systems across Salesforce, React, Vue.js, Node.js, and AI-powered automation.
            </p>
            <p>
              My work focuses on building reliable, scalable digital infrastructure—from custom Lightning Web Components,
              Apex, and OmniStudio flows to full-stack web platforms and RESTful API integrations.
            </p>
            <p>
              To me, great engineering isn't just about clean syntax—it's about turning heavy, data-intensive
              enterprise workflows into fast, frictionless experiences for the people who use them every day.
            </p>
          </div>
        </div>
      </section>

      <!-- ===== 3. The Architectural Ecosystem ===== -->
      <section class="ab-section">
        <div class="ab-section__head">
          <span class="ab-eyebrow"><span class="ab-eyebrow__num">02.</span> Core Capabilities</span>
          <h2 class="ab-h2">The Architectural Ecosystem</h2>
          <p class="ab-sub">End-to-end delivery across CRM platforms, modern frontends, scalable backends, and AI agents.</p>
        </div>

        <div class="ab-eco">
          <article v-for="item in ecosystem" :key="item.title" class="ab-card" @mousemove="spot">
            <span class="ab-card__ico" :class="item.icoClass"><i :class="item.icon"></i></span>
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
            <div class="ab-tags">
              <span v-for="t in item.tags" :key="t">{{ t }}</span>
            </div>
          </article>
        </div>
      </section>

      <!-- ===== 4. Career & Academic Journey ===== -->
      <section class="ab-section">
        <div class="ab-section__head">
          <span class="ab-eyebrow"><span class="ab-eyebrow__num">03.</span> Background</span>
          <h2 class="ab-h2">Experience &amp; Academic Roots</h2>
        </div>

        <div class="ab-journey">
          <article class="ab-card ab-journey__col" @mousemove="spot">
            <div class="ab-journey__head">
              <div>
                <span class="ab-kicker">Career Timeline</span>
                <h3>Consulting &amp; Engineering Impact</h3>
              </div>
              <span class="ab-card__ico ico--violet"><i class="fa-solid fa-briefcase"></i></span>
            </div>

            <div class="ab-timeline">
              <div v-for="role in roles" :key="role.company" class="ab-role">
                <div class="ab-role__top">
                  <b>{{ role.company }}</b>
                  <span>{{ role.period }}</span>
                </div>
                <small>{{ role.title }}</small>
                <p>{{ role.summary }}</p>
              </div>
            </div>
          </article>

          <article class="ab-card ab-journey__col" @mousemove="spot">
            <div class="ab-journey__head">
              <div>
                <span class="ab-kicker">Education &amp; Principles</span>
                <h3>Academic Roots &amp; Craft</h3>
              </div>
              <span class="ab-card__ico ico--sky"><i class="fa-solid fa-graduation-cap"></i></span>
            </div>

            <div class="ab-edu">
              <div class="ab-edu__box">
                <b>B.Tech in Computer Science &amp; Engineering</b>
                <small>Algorithms · Distributed Systems · Web Architecture</small>
                <p>
                  Built a strong foundation in data structures, databases, and software design—translating
                  computer science fundamentals directly into enterprise CRM and full-stack delivery.
                </p>
              </div>

              <div class="ab-principles">
                <h4>Engineering Ethos</h4>
                <ul>
                  <li><i class="fa-solid fa-check"></i> Clean, maintainable architecture over quick hacks</li>
                  <li><i class="fa-solid fa-check"></i> Security-first integrations and governor-limit discipline</li>
                  <li><i class="fa-solid fa-check"></i> Direct, transparent communication from scoping to launch</li>
                </ul>
              </div>
            </div>
          </article>
        </div>
      </section>

      <!-- ===== 5. Closing CTA ===== -->
      <section class="ab-cta-box" @mousemove="spot">
        <span class="ab-eyebrow"><span class="ab-eyebrow__num">04.</span> Let's Collaborate</span>
        <h2>Have a complex system or product to build?</h2>
        <p>
          Whether you're scaling a Salesforce org, integrating AI agents, or shipping a full-stack web product,
          I'm ready to help you design and deliver it cleanly.
        </p>
        <div class="ab-hero__ctas">
          <router-link to="/#contact" class="ab-btn ab-btn--primary">
            Let's Build Something <i class="fa-solid fa-arrow-right"></i>
          </router-link>
          <router-link to="/#portfolio" class="ab-btn ab-btn--outline">
            Explore Case Studies
          </router-link>
        </div>
      </section>
    </div>
  </div>
</template>

<script>
export default {
  name: 'WhoIAm',
  data() {
    return {
      ecosystem: [
        {
          title: 'Salesforce Platform',
          icon: 'fa-brands fa-salesforce',
          icoClass: 'ico--sky',
          desc: 'Enterprise CRM delivery across Sales, Service, Health & Experience Cloud with scalable automation.',
          tags: ['Apex', 'LWC', 'OmniStudio', 'Flows']
        },
        {
          title: 'AI & Agentforce',
          icon: 'fa-solid fa-wand-magic-sparkles',
          icoClass: 'ico--violet',
          desc: 'Autonomous AI agents, prompt orchestration, and intelligent case/lead qualification workflows.',
          tags: ['Agentforce', 'OpenAI', 'Prompt Studio']
        },
        {
          title: 'Full-Stack Web',
          icon: 'fa-brands fa-react',
          icoClass: 'ico--cyan',
          desc: 'Responsive, high-throughput web applications with modern component architectures and clean APIs.',
          tags: ['React', 'Vue.js', 'Node.js', 'Tailwind']
        },
        {
          title: 'Cloud & Integrations',
          icon: 'fa-solid fa-diagram-project',
          icoClass: 'ico--green',
          desc: 'Reliable data sync and event-driven middleware connecting CRMs, payment gateways, and external services.',
          tags: ['REST / SOAP', 'MongoDB', 'SOQL', 'Firebase']
        }
      ],
      roles: [
        {
          company: 'Protiviti India Member Firm',
          title: 'Senior Consultant',
          period: 'Present',
          summary: 'Leading enterprise Salesforce & OmniStudio implementations, complex integrations, and scalable cloud architecture.'
        },
        {
          company: 'GetOnCRM Solutions Inc',
          title: 'Software Engineer',
          period: '2025 – 2026',
          summary: 'Delivered Service & Health Cloud customizations with Apex, LWC, Flows, and external REST API integrations.'
        },
        {
          company: 'Faveo',
          title: 'Associate Software Engineer',
          period: '2022 – 2025',
          summary: 'Built responsive web interfaces in Vue.js, React, and LWC backed by custom Node.js API services.'
        }
      ]
    }
  },
  methods: {
    spot(e) {
      const r = e.currentTarget.getBoundingClientRect()
      e.currentTarget.style.setProperty('--mx', (e.clientX - r.left) + 'px')
      e.currentTarget.style.setProperty('--my', (e.clientY - r.top) + 'px')
    }
  }
}
</script>

<style scoped>
.ab {
  position: relative;
  overflow: hidden;
  padding: clamp(104px, 14vh, 140px) 0 clamp(64px, 8vh, 100px);
  color: #f4f1fb;
  font-family: 'Inter', 'Roboto', system-ui, sans-serif;
}

/* ---------- Background ---------- */
.ab__bg { position: absolute; inset: 0; pointer-events: none; }
.ab__glow { position: absolute; border-radius: 999px; filter: blur(130px); }
.ab__glow--a { width: 45vw; height: 45vw; left: -14vw; top: -6vw; background: rgba(109, 40, 217, 0.24); }
.ab__glow--b { width: 42vw; height: 42vw; right: -14vw; top: 38%; background: rgba(168, 85, 247, 0.16); }
.ab__grid {
  position: absolute; inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 64px 64px;
  -webkit-mask-image: radial-gradient(ellipse 75% 55% at 50% 18%, #000 10%, transparent 78%);
  mask-image: radial-gradient(ellipse 75% 55% at 50% 18%, #000 10%, transparent 78%);
}

.ab__wrap {
  position: relative; z-index: 1;
  width: 100%; max-width: 1280px; margin: 0 auto;
  padding: 0 clamp(20px, 4vw, 32px);
  box-sizing: border-box;
  display: flex; flex-direction: column;
  gap: clamp(56px, 8vw, 96px);
}

/* ---------- Hero ---------- */
.ab-hero { text-align: center; }
.ab-hero__inner { max-width: 860px; margin: 0 auto; }

.ab-badge {
  display: inline-flex; align-items: center; gap: 10px;
  height: 36px; padding: 0 16px; border-radius: 999px;
  font-size: 13px; font-weight: 600; color: #34d399;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
.ab-badge__dot { position: relative; width: 8px; height: 8px; }
.ab-badge__dot::before, .ab-badge__dot span { content: ''; position: absolute; inset: 0; border-radius: 999px; background: #34d399; }
.ab-badge__dot span { box-shadow: 0 0 8px #34d399; }
.ab-badge__dot::before { animation: ping 1.8s cubic-bezier(0, 0, 0.2, 1) infinite; }
@keyframes ping { 75%, 100% { transform: scale(2.5); opacity: 0; } }

.ab-title {
  margin: 24px 0 0;
  font-family: 'Montserrat', sans-serif;
  font-weight: 800;
  font-size: clamp(2.1rem, 5.2vw, 4rem);
  line-height: 1.08;
  letter-spacing: -0.025em;
  color: #fff;
}
.ab-grad {
  background: linear-gradient(90deg, #a855f7 0%, #c084fc 30%, #f0abfc 50%, #a855f7 70%, #c084fc 100%);
  background-size: 220% auto;
  -webkit-background-clip: text; background-clip: text; color: transparent;
  animation: shimmer 6s linear infinite;
}
@keyframes shimmer { to { background-position: 220% center; } }

.ab-lead {
  margin: 20px auto 0;
  max-width: 640px;
  font-size: clamp(15px, 1.5vw, 18px);
  line-height: 1.65;
  color: #cdc8da;
}

.ab-hero__ctas {
  display: flex; flex-wrap: wrap; justify-content: center; gap: 14px;
  margin-top: 30px;
}
.ab-btn {
  position: relative; overflow: hidden;
  display: inline-flex; align-items: center; justify-content: center; gap: 10px;
  height: 48px; padding: 0 26px; border-radius: 999px;
  font-size: 14.5px; font-weight: 600; color: #fff; text-decoration: none; white-space: nowrap;
  transition: transform 0.3s ease, box-shadow 0.3s ease, background 0.3s ease, border-color 0.3s ease;
}
.ab-btn--primary {
  background: linear-gradient(90deg, #a21caf 0%, #9333ea 45%, #a855f7 100%);
  box-shadow: 0 10px 30px -8px rgba(168, 85, 247, 0.65);
}
.ab-btn--primary:hover { color: #fff; transform: translateY(-2px); box-shadow: 0 14px 36px -6px rgba(192, 132, 252, 0.85); }
.ab-btn--outline {
  border: 1.5px solid #a855f7;
  background: rgba(16, 8, 32, 0.6);
}
.ab-btn--outline:hover { color: #fff; background: rgba(168, 85, 247, 0.2); transform: translateY(-2px); }
.ab-btn--ghost {
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.04);
  color: #e4dff0;
}
.ab-btn--ghost:hover { color: #fff; border-color: rgba(192, 132, 252, 0.5); background: rgba(168, 85, 247, 0.12); transform: translateY(-2px); }

.ab-hero__stats {
  margin-top: 42px;
  display: grid; grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
  padding: 20px 24px;
  border-radius: 22px;
  background: rgba(20, 10, 40, 0.65);
  border: 1px solid rgba(192, 132, 252, 0.16);
  backdrop-filter: blur(14px);
}
.ab-stat { display: flex; flex-direction: column; align-items: center; gap: 4px; }
.ab-stat b { font-family: 'Montserrat', sans-serif; font-size: clamp(1.35rem, 2.4vw, 1.9rem); font-weight: 800; color: #fff; }
.ab-stat small { font-size: 12.5px; color: #b9b3c9; }

/* ---------- Section Headings ---------- */
.ab-eyebrow {
  display: inline-flex; align-items: center; gap: 10px;
  height: 32px; padding: 0 14px 0 10px; border-radius: 999px;
  font-size: 12px; font-weight: 600; letter-spacing: 0.04em; color: #c084fc;
  background: rgba(168, 85, 247, 0.08); border: 1px solid rgba(168, 85, 247, 0.28);
}
.ab-eyebrow__num {
  font-family: ui-monospace, 'JetBrains Mono', Consolas, monospace;
  font-size: 11.5px; font-weight: 700; color: #9857d3;
  padding: 2px 7px; border-radius: 999px;
  background: rgba(152, 87, 211, 0.16);
}
.ab-h2 {
  margin: 16px 0 0;
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  font-size: clamp(1.65rem, 3.2vw, 2.5rem);
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: #fff;
}
.ab-sub { margin: 12px 0 0; max-width: 600px; font-size: 15px; line-height: 1.6; color: #b9b3c9; }
.ab-section__head { margin-bottom: 28px; }

/* ---------- Bio Split ---------- */
.ab-bio {
  display: grid; grid-template-columns: 360px 1fr; gap: clamp(28px, 5vw, 56px);
  align-items: center;
}
.ab-photo-card {
  --mx: 50%; --my: 50%;
  position: relative; border-radius: 26px; padding: 12px;
  background: linear-gradient(160deg, rgba(34, 18, 62, 0.8), rgba(16, 8, 32, 0.9));
  border: 1px solid rgba(192, 132, 252, 0.24);
  box-shadow: 0 28px 60px -25px rgba(0, 0, 0, 0.9);
}
.ab-photo-card__frame {
  border-radius: 18px; overflow: hidden;
  background: radial-gradient(circle at 50% 25%, rgba(168, 85, 247, 0.24), #0c0619 75%);
}
.ab-photo-card__frame img {
  width: 100%; height: 380px; display: block;
  object-fit: cover; object-position: top center;
}
.ab-photo-card__meta {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding: 14px 8px 4px;
}
.ab-photo-card__meta b { display: block; font-size: 16px; color: #fff; }
.ab-photo-card__meta small { font-size: 12.5px; color: #b9b3c9; }
.ab-pill {
  padding: 5px 12px; border-radius: 999px;
  font-size: 11.5px; font-weight: 600; color: #34d399;
  background: rgba(52, 211, 153, 0.12); border: 1px solid rgba(52, 211, 153, 0.3);
}
.ab-bio__text { margin-top: 20px; display: flex; flex-direction: column; gap: 16px; }
.ab-bio__text p { margin: 0; font-size: 16px; line-height: 1.7; color: #cdc8da; }

/* ---------- Spotlight Cards (Ecosystem & Journey) ---------- */
.ab-eco { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
.ab-card {
  --mx: 50%; --my: 50%;
  position: relative; overflow: hidden;
  padding: 24px; border-radius: 22px;
  background: linear-gradient(160deg, rgba(34, 18, 62, 0.72), rgba(16, 8, 32, 0.86));
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 24px 60px -30px rgba(0, 0, 0, 0.9);
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.35s ease;
  isolation: isolate;
}
.ab-card::before {
  content: ''; position: absolute; inset: 0; z-index: -1; border-radius: inherit;
  background: radial-gradient(380px circle at var(--mx) var(--my), rgba(168, 85, 247, 0.16), transparent 45%);
  opacity: 0; transition: opacity 0.35s ease;
}
.ab-card:hover { transform: translateY(-4px); border-color: rgba(192, 132, 252, 0.38); }
.ab-card:hover::before { opacity: 1; }

.ab-card__ico {
  width: 44px; height: 44px; border-radius: 13px;
  display: inline-flex; align-items: center; justify-content: center; font-size: 19px;
  border: 1px solid rgba(255, 255, 255, 0.08);
}
.ico--sky { color: #38bdf8; background: rgba(56, 189, 248, 0.12); }
.ico--violet { color: #c084fc; background: rgba(168, 85, 247, 0.14); }
.ico--cyan { color: #61dafb; background: rgba(97, 218, 251, 0.12); }
.ico--green { color: #34d399; background: rgba(52, 211, 153, 0.12); }

.ab-card h3 { margin: 16px 0 0; font-family: 'Montserrat', sans-serif; font-size: 18px; font-weight: 700; color: #fff; }
.ab-card p { margin: 8px 0 0; font-size: 14px; line-height: 1.6; color: #b9b3c9; }
.ab-tags { display: flex; flex-wrap: wrap; gap: 7px; margin-top: 16px; }
.ab-tags span {
  padding: 4px 10px; border-radius: 999px; font-size: 11.5px; font-weight: 500; color: #e4dff0;
  background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.09);
}

/* ---------- Journey ---------- */
.ab-journey { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
.ab-journey__head {
  display: flex; align-items: flex-start; justify-content: space-between; gap: 16px;
  padding-bottom: 18px; border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}
.ab-kicker { font-size: 11px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: #a855f7; }
.ab-journey__head h3 { margin-top: 6px; font-size: 21px; }

.ab-timeline { margin-top: 20px; display: flex; flex-direction: column; gap: 18px; }
.ab-role { padding-left: 16px; border-left: 2px solid rgba(168, 85, 247, 0.35); }
.ab-role__top { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; }
.ab-role__top b { font-size: 15.5px; color: #fff; }
.ab-role__top span { font-size: 12px; font-weight: 600; color: #c084fc; white-space: nowrap; }
.ab-role small { display: block; margin-top: 2px; font-size: 12.5px; color: #9e98b0; }
.ab-role p { margin-top: 6px; font-size: 13.5px; }

.ab-edu { margin-top: 20px; display: flex; flex-direction: column; gap: 22px; }
.ab-edu__box {
  padding: 18px; border-radius: 16px;
  background: rgba(12, 6, 25, 0.55); border: 1px solid rgba(255, 255, 255, 0.07);
}
.ab-edu__box b { display: block; font-size: 16px; color: #fff; }
.ab-edu__box small { display: block; margin-top: 4px; font-size: 12.5px; color: #c084fc; }
.ab-edu__box p { margin-top: 10px; font-size: 13.5px; }

.ab-principles h4 { margin: 0 0 12px; font-family: 'Montserrat', sans-serif; font-size: 15px; font-weight: 700; color: #fff; }
.ab-principles ul { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px; }
.ab-principles li { display: flex; align-items: center; gap: 10px; font-size: 14px; color: #cdc8da; }
.ab-principles i { color: #34d399; font-size: 12px; }

/* ---------- Closing CTA ---------- */
.ab-cta-box {
  text-align: center;
  padding: clamp(32px, 5vw, 56px) clamp(20px, 4vw, 48px);
  border-radius: 28px;
  background: linear-gradient(160deg, rgba(44, 18, 80, 0.65), rgba(16, 8, 32, 0.9));
  border: 1px solid rgba(192, 132, 252, 0.25);
  box-shadow: 0 30px 80px -30px rgba(109, 40, 217, 0.35);
}
.ab-cta-box h2 {
  margin: 18px auto 0; max-width: 680px;
  font-family: 'Montserrat', sans-serif; font-weight: 800;
  font-size: clamp(1.6rem, 3.4vw, 2.5rem); line-height: 1.15; color: #fff;
}
.ab-cta-box p { margin: 14px auto 0; max-width: 580px; font-size: 15.5px; line-height: 1.65; color: #cdc8da; }

/* ---------- Entrance ---------- */
.ab-rise { opacity: 0; transform: translateY(16px); animation: abRise 0.85s cubic-bezier(0.16, 1, 0.3, 1) forwards; animation-delay: calc(var(--d) * 90ms + 100ms); }
@keyframes abRise { to { opacity: 1; transform: none; } }

/* ---------- Responsive ---------- */
@media (max-width: 1023px) {
  .ab-bio { grid-template-columns: 1fr; }
  .ab-photo-card { max-width: 380px; margin: 0 auto; }
  .ab-eco { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .ab-journey { grid-template-columns: 1fr; }
}
@media (max-width: 640px) {
  .ab { padding-top: 96px; }
  .ab-hero__stats { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; padding: 18px 16px; }
  .ab-eco { grid-template-columns: 1fr; }
  .ab-hero__ctas .ab-btn { flex: 1 1 100%; }
  .ab-photo-card__frame img { height: 320px; }
}
@media (prefers-reduced-motion: reduce) {
  .ab-badge__dot::before, .ab-grad { animation: none !important; }
  .ab-rise { animation: none; opacity: 1; transform: none; }
}
</style>
