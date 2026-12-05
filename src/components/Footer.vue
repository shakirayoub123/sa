<template>
  <footer class="ft">
    <div class="ft__bg" aria-hidden="true">
      <div class="ft__glow"></div>
      <div class="ft__line"></div>
    </div>

    <div class="ft__wrap">
      <!-- ===== CTA strip ===== -->
      <div class="cta">
        <div>
          <h2 class="cta__title">Have an idea? <span class="grad">Let's build it.</span></h2>
          <p class="cta__sub">Salesforce, full-stack or AI: I'm happy to talk through what you need.</p>
        </div>
        <div class="cta__btns">
          <router-link to="/#contact" class="fbtn fbtn--primary">Start a conversation <i class="fa-solid fa-arrow-right"></i></router-link>
          <a href="/Shakir_Ayoub_B.docx" download class="fbtn fbtn--ghost"><i class="fa-solid fa-download"></i> Resume</a>
        </div>
      </div>

      <!-- ===== Columns ===== -->
      <div class="cols">
        <div class="brand">
          <router-link to="/" class="brand__link" aria-label="Shakir Ayoub, home">
            <img src="../assets/sa-logo.png" alt="" class="brand__logo" />
            <span><b>Shakir Ayoub</b><small>Senior Consultant · Full-Stack &amp; Salesforce</small></span>
          </router-link>
          <p class="brand__text">
            Senior Consultant at Protiviti India, building enterprise Salesforce solutions,
            AI-powered automation and modern MERN applications.
          </p>
          <span class="avail"><span></span>Available for opportunities</span>
        </div>

        <nav class="fcol" aria-label="Footer">
          <h4>Navigate</h4>
          <ul>
            <li v-for="l in links" :key="l.label"><router-link :to="l.to">{{ l.label }}</router-link></li>
          </ul>
        </nav>

        <div class="fcol">
          <h4>Expertise</h4>
          <ul class="plain">
            <li>Salesforce · LWC · Apex</li>
            <li>OmniStudio &amp; Health Cloud</li>
            <li>Agentforce &amp; AI</li>
            <li>MERN · Python</li>
          </ul>
        </div>

        <div class="fcol">
          <h4>Get in touch</h4>
          <ul>
            <li><a href="mailto:shakirayoub0198@gmail.com"><i class="fa-regular fa-envelope"></i> Email me</a></li>
            <li><a href="tel:+917006354926"><i class="fa-solid fa-phone"></i> +91 70063 54926</a></li>
            <li class="plain-item"><i class="fa-solid fa-location-dot"></i> Kulgam, Kashmir, India</li>
          </ul>
          <div class="socials">
            <a v-for="s in socials" :key="s.label" :href="s.url" target="_blank" rel="noopener" :aria-label="s.label" :title="s.label">
              <i :class="s.icon"></i>
            </a>
          </div>
        </div>
      </div>

      <!-- ===== Giant wordmark ===== -->
      <div class="mark" aria-hidden="true">SHAKIR AYOUB</div>

      <!-- ===== Bottom bar ===== -->
      <div class="bottom">
        <p>© {{ year }} Shakir Ayoub. All rights reserved.</p>
        <p class="bottom__made">Designed &amp; built with <i class="fa-solid fa-heart"></i> using Vue.js</p>
        <button type="button" class="top" @click="toTop" aria-label="Back to top">
          <i class="fa-solid fa-arrow-up"></i>
        </button>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'Footer',
  data() {
    return {
      year: new Date().getFullYear(),
      links: [
        { label: 'Home', to: '/' },
        { label: 'About', to: '/about' },
        { label: 'Skills', to: '/#skills' },
        { label: 'Services', to: '/#services' },
        { label: 'Projects', to: '/#portfolio' },
        { label: 'Testimonials', to: '/#testimonials' },
        { label: 'Contact', to: '/#contact' }
      ],
      socials: [
        { label: 'GitHub', icon: 'fa-brands fa-github', url: 'https://github.com/shakirayoub123' },
        { label: 'LinkedIn', icon: 'fa-brands fa-linkedin-in', url: 'https://www.linkedin.com/in/shakir-ayoub-412a30147/' },
        { label: 'Stack Overflow', icon: 'fa-brands fa-stack-overflow', url: 'https://stackoverflow.com/users/18450548/shakir-ayoub' },
        { label: 'HackerRank', icon: 'fa-brands fa-hackerrank', url: 'https://www.hackerrank.com/shakirayoubbhat?hr_r=1' }
      ]
    }
  },
  methods: {
    toTop() { window.scrollTo({ top: 0, behavior: 'smooth' }) }
  }
}
</script>

<style scoped>
/* Custom class names only — global Bootstrap overrides .btn etc. */
.ft {
  position: relative; overflow: hidden; margin-top: auto;
  color: #f4f1fb;
  font-family: 'Inter', 'Roboto', system-ui, sans-serif;
  background: linear-gradient(180deg, #0c0619 0%, #080313 100%);
}
.ft__bg { position: absolute; inset: 0; pointer-events: none; }
.ft__glow { position: absolute; left: 50%; bottom: -30%; width: 70vw; height: 40vw; transform: translateX(-50%); border-radius: 50%; background: rgba(147, 51, 234, 0.18); filter: blur(140px); }
.ft__line { position: absolute; left: 0; right: 0; top: 0; height: 1px; background: linear-gradient(90deg, transparent, rgba(192, 132, 252, 0.6), transparent); }
.ft__wrap { position: relative; z-index: 1; max-width: 1200px; margin: 0 auto; padding: clamp(48px, 7vh, 72px) 24px 24px; }

/* CTA */
.cta {
  display: flex; align-items: center; justify-content: space-between; gap: 28px;
  padding: clamp(24px, 3vw, 36px) clamp(24px, 3.5vw, 44px);
  border-radius: 24px;
  background: radial-gradient(90% 140% at 0% 0%, rgba(147, 51, 234, 0.28), transparent 55%), rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(192, 132, 252, 0.22);
}
.cta__title { margin: 0; font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: clamp(1.5rem, 2.6vw, 2.2rem); line-height: 1.15; letter-spacing: -0.02em; color: #fff; }
.grad { background: linear-gradient(90deg, #a855f7, #c084fc 35%, #f0abfc 50%, #a855f7 70%); background-size: 200% auto; -webkit-background-clip: text; background-clip: text; color: transparent; animation: shimmer 6s linear infinite; }
@keyframes shimmer { to { background-position: 200% center; } }
.cta__sub { margin: 8px 0 0; font-size: 15px; color: #b4aec4; }
.cta__btns { display: flex; flex-wrap: wrap; gap: 12px; flex: none; }
.fbtn {
  position: relative; overflow: hidden;
  display: inline-flex; align-items: center; gap: 10px;
  height: 50px; padding: 0 24px; border-radius: 999px;
  font-size: 15px; font-weight: 600; color: #fff; text-decoration: none; white-space: nowrap;
  transition: transform 0.3s ease, box-shadow 0.3s ease, background 0.3s ease;
}
.fbtn--primary { background: linear-gradient(90deg, #a21caf, #9333ea 45%, #a855f7); box-shadow: 0 12px 30px -10px rgba(168, 85, 247, 0.85); }
.fbtn--primary:hover { color: #fff; transform: translateY(-2px); box-shadow: 0 16px 36px -8px rgba(168, 85, 247, 1); }
.fbtn--primary i { font-size: 13px; transition: transform 0.3s ease; }
.fbtn--primary:hover i { transform: translateX(4px); }
.fbtn--ghost { border: 1px solid rgba(192, 132, 252, 0.45); background: rgba(168, 85, 247, 0.06); }
.fbtn--ghost:hover { color: #fff; background: rgba(168, 85, 247, 0.18); }

/* Columns */
.cols { display: grid; grid-template-columns: 1.6fr 1fr 1fr 1.2fr; gap: 40px; margin-top: clamp(44px, 6vh, 64px); }
.brand__link { display: inline-flex; align-items: center; gap: 14px; text-decoration: none; }
.brand__logo { width: 48px; height: 48px; object-fit: contain; filter: drop-shadow(-2px 2px 0 #8b5cf6) drop-shadow(0 0 8px rgba(168, 85, 247, 0.6)); }
.brand__link b { display: block; font-size: 18px; color: #fff; }
.brand__link small { display: block; margin-top: 2px; font-size: 12px; color: #a39cb6; }
.brand__text { margin: 18px 0 0; max-width: 340px; font-size: 14.5px; line-height: 1.7; color: #b4aec4; }
.avail { display: inline-flex; align-items: center; gap: 8px; margin-top: 18px; padding: 6px 12px; border-radius: 999px; font-size: 12.5px; font-weight: 600; color: #34d399; background: rgba(52, 211, 153, 0.08); border: 1px solid rgba(52, 211, 153, 0.25); }
.avail span { width: 7px; height: 7px; border-radius: 50%; background: #34d399; box-shadow: 0 0 8px #34d399; animation: blink 2s ease-in-out infinite; }
@keyframes blink { 50% { opacity: 0.35; } }

.fcol h4 { margin: 6px 0 18px; font-size: 12.5px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #fff; }
.fcol ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 11px; }
.fcol li, .fcol a { font-size: 14.5px; color: #b4aec4; text-decoration: none; }
.fcol a { position: relative; display: inline-flex; align-items: center; gap: 10px; transition: color 0.25s ease, transform 0.25s ease; }
.fcol a::before { content: ''; position: absolute; left: 0; bottom: -3px; width: 100%; height: 1px; background: #c084fc; transform: scaleX(0); transform-origin: left; transition: transform 0.3s ease; }
.fcol a:hover { color: #fff; transform: translateX(3px); }
.fcol a:hover::before { transform: scaleX(1); }
.fcol i { width: 16px; color: #c084fc; text-align: center; }
.plain-item { display: flex; align-items: center; gap: 10px; }
.fcol .plain li { position: relative; padding-left: 16px; }
.fcol .plain li::before { content: ''; position: absolute; left: 0; top: 50%; width: 6px; height: 6px; border-radius: 50%; transform: translateY(-50%); background: linear-gradient(135deg, #c084fc, #a855f7); }

.socials { display: flex; gap: 8px; margin-top: 20px; }
.socials a {
  width: 40px; height: 40px; border-radius: 12px; display: grid; place-items: center;
  font-size: 16px; color: #e5e0f0; text-decoration: none;
  background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.08);
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.3s ease, box-shadow 0.3s ease;
}
.socials a::before { display: none; }
.socials a i { color: inherit; width: auto; }
.socials a:hover { color: #fff; transform: translateY(-3px); background: linear-gradient(135deg, #9333ea, #a855f7); box-shadow: 0 8px 20px -6px rgba(168, 85, 247, 0.8); }

/* Giant wordmark */
.mark {
  margin-top: clamp(40px, 6vh, 64px);
  font-family: 'Montserrat', sans-serif; font-weight: 800;
  font-size: clamp(2.6rem, 9.4vw, 8.6rem); line-height: 0.9; letter-spacing: -0.04em; text-align: center; white-space: nowrap; overflow: hidden;
  background: linear-gradient(180deg, rgba(192, 132, 252, 0.35) 0%, rgba(192, 132, 252, 0.04) 85%);
  -webkit-background-clip: text; background-clip: text; color: transparent;
  user-select: none;
}

/* Bottom bar */
.bottom { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding-top: 20px; margin-top: 8px; border-top: 1px solid rgba(255, 255, 255, 0.07); }
.bottom p { margin: 0; font-size: 13px; color: #8f88a3; }
.bottom__made i { color: #e879f9; margin: 0 2px; animation: beat 1.6s ease-in-out infinite; }
@keyframes beat { 0%, 100% { transform: scale(1); } 15% { transform: scale(1.25); } 30% { transform: scale(1); } }
.top {
  width: 44px; height: 44px; border-radius: 50%; cursor: pointer; flex: none;
  display: grid; place-items: center; color: #fff; font-size: 14px;
  background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(192, 132, 252, 0.4);
  transition: transform 0.3s ease, background 0.3s ease, box-shadow 0.3s ease;
}
.top:hover { transform: translateY(-3px); background: linear-gradient(135deg, #9333ea, #a855f7); box-shadow: 0 0 20px rgba(168, 85, 247, 0.6); }
.top:focus-visible { outline: 2px solid #c084fc; outline-offset: 3px; }

/* Responsive */
@media (max-width: 960px) {
  .cta { flex-direction: column; align-items: flex-start; }
  .cols { grid-template-columns: 1fr 1fr; }
  .brand { grid-column: 1 / -1; }
}
@media (max-width: 560px) {
  .cols { grid-template-columns: 1fr; gap: 30px; }
  .bottom { flex-direction: column; text-align: center; }
  .cta__btns, .fbtn { width: 100%; justify-content: center; }
}
@media (prefers-reduced-motion: reduce) {
  .grad, .avail span, .bottom__made i { animation: none; }
}
</style>
