<template>
  <section class="ct" id="contact" ref="root" :class="{ 'is-in': inView }">
    <div class="ct__bg" aria-hidden="true">
      <div class="ct__glow ct__glow--a"></div>
      <div class="ct__glow ct__glow--b"></div>
      <div class="ct__grid"></div>
    </div>

    <div class="ct__wrap">
      <!-- ===== Banner ===== -->
      <div class="banner ani" style="--i:0">
        <div class="banner__orb" aria-hidden="true"></div>
        <span class="avail"><span class="avail__dot"><span></span></span>Open to new roles &amp; projects</span>
        <h2 class="banner__title">
          I'm currently looking to join a<br />
          <span class="grad">cross-functional</span> team
        </h2>
        <p class="banner__sub">that values improving people's lives through accessible design or development.</p>
      </div>

      <div class="ct__body">
        <!-- ===== Left: details ===== -->
        <div class="info">
          <h3 class="info__title ani" style="--i:1">Let's Connect</h3>
          <p class="info__sub ani" style="--i:2">Have a project in mind, or just want to say hi? Send a message and I'll get back to you as soon as I can.</p>

          <div class="tiles">
            <div class="tile ani" style="--i:3">
              <span class="tile__ico"><i class="fa-regular fa-envelope"></i></span>
              <span class="tile__txt"><small>Email</small><a href="mailto:shakirayoub0198@gmail.com">shakirayoub0198@gmail.com</a></span>
              <button type="button" class="tile__act" @click="copyEmail" :aria-label="copied ? 'Copied' : 'Copy email'">
                <i :class="copied ? 'fa-solid fa-check' : 'fa-regular fa-copy'"></i>
              </button>
            </div>
            <a href="tel:+917006354926" class="tile ani" style="--i:4">
              <span class="tile__ico"><i class="fa-solid fa-phone"></i></span>
              <span class="tile__txt"><small>Phone</small><b>+91 70063 54926</b></span>
              <span class="tile__act"><i class="fa-solid fa-arrow-right"></i></span>
            </a>
            <div class="tile ani" style="--i:5">
              <span class="tile__ico"><i class="fa-solid fa-location-dot"></i></span>
              <span class="tile__txt"><small>Location</small><b>Kulgam, Kashmir, India</b></span>
              <span class="tile__clock" :title="'Local time (IST)'"><i class="fa-regular fa-clock"></i> {{ localTime }}</span>
            </div>
          </div>

          <div class="socials ani" style="--i:6">
            <a v-for="s in socials" :key="s.label" :href="s.url" target="_blank" rel="noopener" class="soc" :aria-label="s.label" :title="s.label">
              <i :class="s.icon"></i>
            </a>
          </div>
        </div>

        <!-- ===== Right: form ===== -->
        <div class="formcard ani" style="--i:3">
          <transition name="swap" mode="out-in">
            <form v-if="!formSubmitted" key="form" @submit.prevent="handleSubmit" name="contactForm" class="form" novalidate>
              <div class="form__head">
                <b>Send a message</b>
                <small>All fields are required</small>
              </div>

              <fieldset class="topics">
                <legend>I'd like to talk about</legend>
                <button v-for="t in topics" :key="t" type="button" class="topic" :class="{ 'is-on': form.topic === t }"
                        :aria-pressed="form.topic === t" @click="form.topic = t">{{ t }}</button>
              </fieldset>

              <div class="frow">
                <label class="field">
                  <input type="text" v-model.trim="form.name" placeholder=" " required autocomplete="name" />
                  <span>Your name</span>
                </label>
                <label class="field">
                  <input type="email" v-model.trim="form.email" placeholder=" " required autocomplete="email" />
                  <span>Your email</span>
                </label>
              </div>
              <label class="field">
                <textarea v-model.trim="form.message" rows="4" placeholder=" " required></textarea>
                <span>Tell me about your project</span>
              </label>

              <div v-if="error" class="form__err" role="alert">
                <p><i class="fa-solid fa-circle-exclamation"></i> {{ error }}</p>
                <a v-if="showMailtoFallback" :href="mailtoHref" class="form__mailto">
                  <i class="fa-regular fa-envelope"></i> Send via Email App
                </a>
              </div>

              <button type="submit" class="send" :disabled="sending">
                <span v-if="!sending">Send Message <i class="fa-solid fa-paper-plane"></i></span>
                <span v-else><i class="fa-solid fa-circle-notch fa-spin"></i> Sending…</span>
              </button>
            </form>

            <div v-else key="done" class="done" role="status">
              <div class="done__ico"><i class="fa-solid fa-check"></i></div>
              <h3>Message sent!</h3>
              <p>Thanks for reaching out. I'll get back to you shortly.</p>
              <button type="button" class="again" @click="formSubmitted = false">Send another</button>
            </div>
          </transition>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { collection, addDoc, Timestamp } from 'firebase/firestore'
import { db, hasFirebaseConfig } from '../firebase'

export default {
  name: 'Contact',
  data() {
    return {
      inView: false,
      form: { name: '', email: '', message: '', topic: 'Full-time role' },
      topics: ['Full-time role', 'Freelance project', 'Salesforce consulting', 'Just saying hi'],
      formSubmitted: false,
      sending: false,
      error: '',
      showMailtoFallback: false,
      copied: false,
      localTime: '',
      socials: [
        { label: 'GitHub', icon: 'fa-brands fa-github', url: 'https://github.com/shakirayoub123' },
        { label: 'LinkedIn', icon: 'fa-brands fa-linkedin-in', url: 'https://www.linkedin.com/in/shakir-ayoub-412a30147/' },
        { label: 'Stack Overflow', icon: 'fa-brands fa-stack-overflow', url: 'https://stackoverflow.com/users/18450548/shakir-ayoub' },
        { label: 'HackerRank', icon: 'fa-brands fa-hackerrank', url: 'https://www.hackerrank.com/shakirayoubbhat?hr_r=1' }
      ]
    }
  },
  computed: {
    mailtoHref() {
      const { name, email, message, topic } = this.form
      const subject = `New Portfolio Lead from ${name || 'Visitor'} (${topic})`
      const body = `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`
      return `mailto:shakirayoub0198@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    }
  },
  mounted() {
    this.tickClock()
    this.clock = setInterval(this.tickClock, 30000)
    this.io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { this.inView = true; this.io.disconnect() } }, { threshold: 0.15 })
    this.io.observe(this.$refs.root)
  },
  beforeUnmount() {
    clearInterval(this.clock)
    clearTimeout(this.copyT)
    this.io && this.io.disconnect()
  },
  methods: {
    tickClock() {
      this.localTime = new Date().toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' })
    },
    async copyEmail() {
      try {
        await navigator.clipboard.writeText('shakirayoub0198@gmail.com')
        this.copied = true
        clearTimeout(this.copyT)
        this.copyT = setTimeout(() => { this.copied = false }, 1800)
      } catch { window.location.href = 'mailto:shakirayoub0198@gmail.com' }
    },
    async handleSubmit() {
      this.error = ''
      this.showMailtoFallback = false
      const { name, email, message, topic } = this.form
      if (!name || !email || !message) { this.error = 'Please fill in your name, email and message.'; return }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { this.error = 'Please enter a valid email address.'; return }
      this.sending = true
      try {
        // 1. Email delivery via Web3Forms (FormData avoids CORS preflight)
        const body = new FormData()
        body.append('access_key', '2c9a08da-7178-4eb3-a6cf-f80219e96b82')
        body.append('name', name)
        body.append('email', email)
        body.append('topic', topic)
        body.append('message', message)
        body.append('subject', `New Portfolio Lead from ${name} (${topic})`)

        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body
        })
        const data = await res.json().catch(() => ({}))
        if (!res.ok || data.success === false || data.success === 'false') {
          throw new Error(data.message || `Request failed with status ${res.status}`)
        }

        // 2. Optional Firebase backup (non-blocking if unconfigured or offline)
        if (hasFirebaseConfig) {
          addDoc(collection(db, 'portfolioContact'), { name, email, message, topic, datetime: Timestamp.now() })
            .catch(err => console.warn('Firebase backup failed:', err))
        }

        this.formSubmitted = true
        this.form = { name: '', email: '', message: '', topic: this.topics[0] }
      } catch (err) {
        console.error('Error submitting form:', err)
        this.error = 'Something went wrong sending your message. Please try again, or send it directly via your email app.'
        this.showMailtoFallback = true
      } finally {
        this.sending = false
      }
    }
  }
}
</script>

<style scoped>
/* Custom class names only — global Bootstrap overrides .card/.btn/.form-*. */
.ct {
  position: relative; overflow: hidden;
  padding: clamp(64px, 10vh, 112px) 0 clamp(56px, 8vh, 88px);
  color: #f4f1fb;
  font-family: 'Inter', 'Roboto', system-ui, sans-serif;
  background: #0c0619;
}
.ct__bg { position: absolute; inset: 0; pointer-events: none; }
.ct__glow { position: absolute; border-radius: 999px; filter: blur(140px); }
.ct__glow--a { width: 40vw; height: 40vw; left: 30%; top: -12vw; background: rgba(147, 51, 234, 0.2); }
.ct__glow--b { width: 30vw; height: 30vw; right: -8vw; bottom: -8vw; background: rgba(192, 38, 211, 0.12); }
.ct__grid {
  position: absolute; inset: 0;
  background-image: linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 64px 64px;
  -webkit-mask-image: radial-gradient(ellipse 60% 50% at 50% 30%, #000, transparent 75%);
  mask-image: radial-gradient(ellipse 60% 50% at 50% 30%, #000, transparent 75%);
}
.ct__wrap { position: relative; z-index: 1; max-width: 1200px; margin: 0 auto; padding: 0 24px; }

/* ---------- Banner ---------- */
.banner {
  position: relative; overflow: hidden; text-align: center;
  padding: clamp(36px, 5vw, 60px) 24px;
  border-radius: 28px;
  background:
    radial-gradient(70% 120% at 50% 0%, rgba(147, 51, 234, 0.3), transparent 60%),
    linear-gradient(160deg, rgba(34, 18, 62, 0.85), rgba(14, 7, 28, 0.9));
  border: 1px solid rgba(192, 132, 252, 0.22);
  box-shadow: 0 40px 90px -50px rgba(168, 85, 247, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.06);
}
.banner::after {
  content: ''; position: absolute; inset: 0; border-radius: inherit; padding: 1px; pointer-events: none;
  background: conic-gradient(from var(--ang, 0deg), transparent 0 70%, rgba(216, 180, 254, 0.8) 82%, transparent 92%);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor; mask-composite: exclude;
  animation: border 9s linear infinite;
}
@property --ang { syntax: '<angle>'; inherits: false; initial-value: 0deg; }
@keyframes border { to { --ang: 360deg; } }
.banner__orb {
  position: absolute; left: 50%; bottom: -260px; width: 520px; height: 520px; transform: translateX(-50%);
  border-radius: 50%;
  background: radial-gradient(circle at 50% 30%, rgba(216, 180, 254, 0.35), rgba(147, 51, 234, 0.12) 40%, transparent 65%);
  animation: orb 8s ease-in-out infinite;
}
@keyframes orb { 50% { transform: translateX(-50%) scale(1.08); opacity: 0.8; } }
.avail {
  position: relative; display: inline-flex; align-items: center; gap: 10px;
  height: 34px; padding: 0 16px; border-radius: 999px;
  font-size: 13.5px; font-weight: 600; color: #34d399;
  background: rgba(52, 211, 153, 0.08); border: 1px solid rgba(52, 211, 153, 0.28);
}
.avail__dot { position: relative; width: 8px; height: 8px; }
.avail__dot::before, .avail__dot span { content: ''; position: absolute; inset: 0; border-radius: 50%; background: #34d399; }
.avail__dot::before { animation: ping 1.8s cubic-bezier(0, 0, 0.2, 1) infinite; }
@keyframes ping { 75%, 100% { transform: scale(2.6); opacity: 0; } }
.banner__title {
  position: relative; margin: 20px 0 0;
  font-family: 'Montserrat', sans-serif; font-weight: 700;
  font-size: clamp(1.9rem, 4vw, 3.2rem); line-height: 1.12; letter-spacing: -0.02em; color: #fff;
}
.grad { background: linear-gradient(90deg, #a855f7, #c084fc 35%, #f0abfc 50%, #a855f7 70%); background-size: 200% auto; -webkit-background-clip: text; background-clip: text; color: transparent; animation: shimmer 6s linear infinite; }
@keyframes shimmer { to { background-position: 200% center; } }
.banner__sub { position: relative; margin: 16px auto 0; max-width: 560px; font-size: clamp(15px, 1.2vw, 17px); line-height: 1.6; color: #bdb6cd; }

/* ---------- Body ---------- */
.ct__body { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); gap: clamp(28px, 4vw, 56px); margin-top: clamp(36px, 5vw, 56px); align-items: start; }

.info__title { margin: 0; font-family: 'Montserrat', sans-serif; font-size: clamp(1.6rem, 2.4vw, 2.1rem); font-weight: 700; color: #fff; }
.info__sub { margin: 12px 0 0; max-width: 430px; font-size: 15.5px; line-height: 1.65; color: #b4aec4; }

.tiles { display: grid; gap: 12px; margin-top: 26px; }
.tile {
  display: flex; align-items: center; gap: 14px;
  padding: 14px 14px 14px 14px; border-radius: 18px; text-decoration: none; color: inherit;
  background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.07);
  transition: border-color 0.3s ease, background 0.3s ease, transform 0.3s ease;
}
.tile:hover { border-color: rgba(192, 132, 252, 0.35); background: rgba(168, 85, 247, 0.06); transform: translateX(4px); }
.tile__ico {
  flex: none; width: 46px; height: 46px; border-radius: 14px; display: grid; place-items: center;
  font-size: 18px; color: #e9d5ff;
  background: linear-gradient(135deg, rgba(147, 51, 234, 0.35), rgba(147, 51, 234, 0.1));
  border: 1px solid rgba(192, 132, 252, 0.3);
}
.tile__txt { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.tile__txt small { font-size: 12px; letter-spacing: 0.06em; text-transform: uppercase; color: #8f88a3; }
.tile__txt b, .tile__txt a { margin-top: 2px; font-size: 15.5px; font-weight: 600; color: #fff; text-decoration: none; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tile__txt a:hover { color: #d8b4fe; }
.tile__act {
  flex: none; width: 38px; height: 38px; border-radius: 50%; display: grid; place-items: center; cursor: pointer;
  color: #c4b5fd; font-size: 14px; background: transparent; border: 1px solid rgba(192, 132, 252, 0.3);
  transition: background 0.3s ease, color 0.3s ease;
}
.tile:hover .tile__act, .tile__act:focus-visible { background: linear-gradient(135deg, #9333ea, #a855f7); color: #fff; border-color: transparent; }
.tile__clock { flex: none; font-size: 12.5px; color: #a39cb6; padding: 6px 10px; border-radius: 999px; background: rgba(255, 255, 255, 0.04); }

.socials { display: flex; gap: 10px; margin-top: 22px; }
.soc {
  width: 46px; height: 46px; border-radius: 14px; display: grid; place-items: center;
  font-size: 18px; color: #e5e0f0; text-decoration: none;
  background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.08);
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.3s ease, color 0.3s ease, box-shadow 0.3s ease;
}
.soc:hover { color: #fff; transform: translateY(-4px); background: linear-gradient(135deg, #9333ea, #a855f7); box-shadow: 0 10px 24px -8px rgba(168, 85, 247, 0.8); }

/* ---------- Form ---------- */
.formcard {
  position: relative; min-height: 470px;
  padding: clamp(22px, 3vw, 32px); border-radius: 26px;
  background: linear-gradient(160deg, rgba(30, 15, 56, 0.85), rgba(14, 7, 28, 0.92));
  border: 1px solid rgba(192, 132, 252, 0.22);
  box-shadow: 0 40px 90px -45px rgba(0, 0, 0, 0.95), inset 0 1px 0 rgba(255, 255, 255, 0.06);
}
.form { display: flex; flex-direction: column; gap: 16px; }
.form__head { display: flex; align-items: baseline; justify-content: space-between; }
.form__head b { font-family: 'Montserrat', sans-serif; font-size: 19px; color: #fff; }
.form__head small { font-size: 12px; color: #8f88a3; }

.topics { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; border: 0; min-width: 0; }
.topics legend { float: left; width: 100%; margin: 0 0 10px; padding: 0; font-size: 13px; color: #a39cb6; }
.topic {
  height: 36px; padding: 0 14px; border-radius: 999px; cursor: pointer;
  font-size: 13px; font-weight: 500; color: #ddd6ee;
  background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.25s ease;
}
.topic:hover { border-color: rgba(192, 132, 252, 0.45); }
.topic.is-on { color: #fff; background: linear-gradient(135deg, rgba(147, 51, 234, 0.55), rgba(168, 85, 247, 0.35)); border-color: rgba(216, 180, 254, 0.6); box-shadow: 0 0 16px -4px rgba(168, 85, 247, 0.7); }
.topic:focus-visible { outline: 2px solid #c084fc; outline-offset: 2px; }

.frow { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.field { position: relative; display: block; margin: 0; }
.field input, .field textarea {
  width: 100%; padding: 22px 16px 10px; border-radius: 14px;
  font: inherit; font-size: 15px; color: #fff;
  background: rgba(6, 2, 14, 0.55); border: 1px solid rgba(255, 255, 255, 0.1);
  outline: none; resize: none;
  transition: border-color 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
}
.field textarea { min-height: 128px; }
.field span {
  position: absolute; left: 17px; top: 17px; pointer-events: none;
  font-size: 15px; color: #8f88a3; transform-origin: left top;
  transition: transform 0.2s ease, color 0.2s ease;
}
.field input:focus, .field textarea:focus { border-color: rgba(192, 132, 252, 0.7); box-shadow: 0 0 0 4px rgba(168, 85, 247, 0.15); background: rgba(10, 4, 22, 0.7); }
.field input:focus + span, .field input:not(:placeholder-shown) + span,
.field textarea:focus + span, .field textarea:not(:placeholder-shown) + span { transform: translateY(-10px) scale(0.78); color: #c084fc; }

.form__err { display: flex; flex-direction: column; align-items: flex-start; gap: 10px; margin: 0; padding: 12px 14px; border-radius: 12px; font-size: 13.5px; color: #fecaca; background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.3); }
.form__err p { margin: 0; }
.form__mailto {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 7px 14px; border-radius: 999px; text-decoration: none;
  font-size: 13px; font-weight: 600; color: #fff;
  background: rgba(168, 85, 247, 0.28); border: 1px solid rgba(216, 180, 254, 0.45);
  transition: background 0.25s ease, transform 0.25s ease;
}
.form__mailto:hover { background: rgba(168, 85, 247, 0.48); transform: translateY(-1px); }
.send {
  position: relative; overflow: hidden;
  height: 54px; border: 0; border-radius: 999px; cursor: pointer;
  font: inherit; font-size: 16px; font-weight: 600; color: #fff;
  background: linear-gradient(90deg, #a21caf, #9333ea 45%, #a855f7);
  box-shadow: 0 14px 34px -12px rgba(168, 85, 247, 0.9);
  transition: transform 0.3s ease, box-shadow 0.3s ease, opacity 0.3s ease;
}
.send span { display: inline-flex; align-items: center; gap: 10px; }
.send::after {
  content: ''; position: absolute; top: 0; bottom: 0; left: -60%; width: 40%;
  background: linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.35), transparent);
  transform: skewX(-20deg); transition: left 0.7s ease;
}
.send:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 18px 40px -10px rgba(168, 85, 247, 1); }
.send:hover:not(:disabled)::after { left: 130%; }
.send:hover:not(:disabled) .fa-paper-plane { transform: translate(3px, -3px); }
.send .fa-paper-plane { transition: transform 0.3s ease; }
.send:disabled { opacity: 0.7; cursor: progress; }
.send:focus-visible { outline: 2px solid #f0abfc; outline-offset: 3px; }

.done { min-height: 400px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
.done__ico {
  width: 76px; height: 76px; border-radius: 50%; display: grid; place-items: center;
  font-size: 30px; color: #fff; background: linear-gradient(135deg, #10b981, #34d399);
  box-shadow: 0 0 0 10px rgba(52, 211, 153, 0.12), 0 0 40px rgba(52, 211, 153, 0.5);
  animation: popIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
}
@keyframes popIn { from { transform: scale(0.3); opacity: 0; } }
.done h3 { margin: 22px 0 0; font-family: 'Montserrat', sans-serif; font-size: 24px; color: #fff; }
.done p { margin: 8px 0 0; font-size: 15px; color: #b4aec4; }
.again { margin-top: 22px; height: 42px; padding: 0 20px; border-radius: 999px; cursor: pointer; font: inherit; font-size: 14px; color: #e9d5ff; background: transparent; border: 1px solid rgba(192, 132, 252, 0.4); }
.again:hover { background: rgba(168, 85, 247, 0.15); }

.swap-enter-active, .swap-leave-active { transition: opacity 0.35s ease, transform 0.45s cubic-bezier(0.16, 1, 0.3, 1); }
.swap-enter-from { opacity: 0; transform: translateY(12px) scale(0.98); }
.swap-leave-to { opacity: 0; transform: translateY(-8px); }

/* ---------- Entrance ---------- */
.ani { opacity: 0; transform: translateY(22px); transition: opacity 0.8s ease, transform 0.9s cubic-bezier(0.16, 1, 0.3, 1); transition-delay: calc(var(--i) * 80ms); }
.is-in .ani { opacity: 1; transform: none; }
.is-in .tile.ani:hover { transform: translateX(4px); transition-delay: 0s; }

/* ---------- Responsive ---------- */
@media (max-width: 900px) {
  .ct__body { grid-template-columns: 1fr; }
}
@media (max-width: 520px) {
  .frow { grid-template-columns: 1fr; }
  .tile__clock { display: none; }
  .formcard { min-height: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .grad, .banner::after, .banner__orb, .avail__dot::before, .done__ico { animation: none !important; }
  .ani { opacity: 1; transform: none; transition: none; }
}
</style>
