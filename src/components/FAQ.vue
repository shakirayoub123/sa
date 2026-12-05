<template>
  <section class="fq" id="faq" ref="root" :class="{ 'is-in': inView }">

    <!-- Background -->
    <div class="fq__bg" aria-hidden="true">
      <div class="fq__glow fq__glow--a"></div>
      <div class="fq__glow fq__glow--b"></div>
      <div class="fq__grid"></div>
    </div>

    <div class="fq__wrap">

      <!-- Heading -->
      <header class="fq__head">
        <div class="fq__head-l ani" style="--i:0">
          <p class="fq__eyebrow"><i class="fa-regular fa-circle-question"></i> Queries resolved</p>
          <h2 class="fq__title">
            <span class="fq__num">07.</span> Frequently Asked Questions
          </h2>
          <p class="fq__sub">Everything you might wonder about my stack, engagement model, and how I ship software.</p>
        </div>
        <div class="fq__head-r ani" style="--i:1">
          <button
            type="button"
            class="fq__toggle-all"
            @click="toggleAll"
            :aria-pressed="allOpen"
          >
            <i :class="allOpen ? 'fa-solid fa-chevron-up' : 'fa-solid fa-chevron-down'"></i>
            <span>{{ allOpen ? 'Collapse all' : 'Expand all' }}</span>
          </button>
        </div>
      </header>

      <!-- Accordion -->
      <div class="fq__list">
        <div
          v-for="(faq, index) in faqs"
          :key="index"
          class="fq__item ani"
          :class="{ 'is-open': openSet[index] }"
          :style="{ '--i': 2 + index }"
        >
          <button
            type="button"
            class="fq__q"
            @click="toggle(index)"
            :aria-expanded="openSet[index]"
            :aria-controls="'fq-panel-' + index"
          >
            <span class="fq__q-idx">{{ String(index + 1).padStart(2, '0') }}</span>
            <span class="fq__q-text">{{ faq.question }}</span>
            <span class="fq__q-ico" aria-hidden="true">
              <i class="fa-solid fa-plus"></i>
            </span>
          </button>

          <transition
            name="collapse"
            @enter="onEnter"
            @after-enter="onAfterEnter"
            @before-leave="onBeforeLeave"
            @leave="onLeave"
          >
            <div
              v-show="openSet[index]"
              class="fq__a-wrap"
              :id="'fq-panel-' + index"
              role="region"
            >
              <div class="fq__a">
                <p>{{ faq.answer }}</p>
                <div class="fq__a-meta" v-if="faq.tags && faq.tags.length">
                  <span v-for="t in faq.tags" :key="t" class="fq__tag">{{ t }}</span>
                </div>
              </div>
            </div>
          </transition>
        </div>
      </div>

      <!-- Outro CTA -->
      <div class="fq__cta ani" :style="{ '--i': 2 + faqs.length }">
        <p>Didn't find what you were looking for?</p>
        <router-link to="/#contact" class="fq__btn">
          Contact me directly <i class="fa-solid fa-arrow-right"></i>
        </router-link>
      </div>

    </div>
  </section>
</template>

<script>
export default {
  name: 'FAQ',
  data() {
    return {
      inView: false,
      openSet: { 0: true },
      faqs: [
        {
          question: 'What is your primary technology stack?',
          answer: 'Day-to-day I work across two stacks: Salesforce (Apex, LWC, Flows, OmniStudio, integration patterns) for enterprise CRM work, and the MERN/JS ecosystem (React, Vue, Node, MongoDB) for modern web apps. I also build AI agents on Agentforce and lightweight Python services.',
          tags: ['Salesforce', 'MERN', 'Agentforce']
        },
        {
          question: 'Do you take on freelance or consulting work alongside your full-time role?',
          answer: 'Yes — I partner with a small number of clients at a time on well-scoped engagements: architecture reviews, Salesforce implementations, Agentforce integrations, and full-stack web builds. Please share scope and timeline so we can see if it fits.',
          tags: ['Freelance', 'Consulting']
        },
        {
          question: 'How do you approach reliability and deployment?',
          answer: 'Every component gets reviewed, tested where it matters, and shipped through a repeatable pipeline. I favour boring over clever: typed interfaces, clear data contracts, observable services, and incremental rollouts — so issues surface before they reach users.',
          tags: ['Testing', 'CI/CD', 'Observability']
        },
        {
          question: 'What does your typical delivery workflow look like?',
          answer: 'Short cycles: (1) understand the problem and constraints, (2) agree on the smallest useful slice, (3) build and ship it, (4) review in production with real data, then (5) iterate. I keep stakeholders in the loop with concise weekly notes, not slide decks.',
          tags: ['Agile', 'Iteration']
        },
        {
          question: 'Do you work with international / remote teams?',
          answer: 'Yes. I regularly collaborate async with clients across the US, EU and GCC. Expect written-first communication, overlap windows when needed, and clear handoffs so the work continues while your timezone sleeps.',
          tags: ['Remote', 'Async']
        }
      ]
    }
  },
  computed: {
    allOpen() {
      return this.faqs.every((_, i) => this.openSet[i])
    }
  },
  mounted() {
    this.io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !this.inView) this.inView = true
    }, { threshold: 0.12 })
    this.io.observe(this.$refs.root)
  },
  beforeUnmount() { this.io && this.io.disconnect() },
  methods: {
    toggle(i) {
      const next = { ...this.openSet }
      if (next[i]) delete next[i]
      else next[i] = true
      this.openSet = next
    },
    toggleAll() {
      if (this.allOpen) {
        this.openSet = {}
      } else {
        const next = {}
        this.faqs.forEach((_, i) => (next[i] = true))
        this.openSet = next
      }
    },
    onEnter(el) {
      el.style.height = '0px'
      el.offsetHeight
      el.style.height = el.scrollHeight + 'px'
    },
    onAfterEnter(el) {
      el.style.height = ''
    },
    onBeforeLeave(el) {
      el.style.height = el.scrollHeight + 'px'
      el.offsetHeight
    },
    onLeave(el) {
      el.style.height = '0px'
    }
  }
}
</script>

<style scoped>
.fq {
  position: relative;
  overflow: hidden;
  padding: clamp(64px, 10vh, 110px) 0;
  background: #0B021A;
  color: #f4f1fb;
  font-family: 'Inter', 'Roboto', system-ui, sans-serif;
}

/* Background */
.fq__bg { position: absolute; inset: 0; pointer-events: none; }
.fq__glow { position: absolute; border-radius: 999px; filter: blur(140px); }
.fq__glow--a { width: 40vw; height: 35vw; left: -12vw; top: 10%; background: rgba(109, 40, 217, 0.16); }
.fq__glow--b { width: 45vw; height: 35vw; right: -14vw; bottom: 5%; background: rgba(168, 85, 247, 0.12); }
.fq__grid {
  position: absolute; inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 60px 60px;
  -webkit-mask-image: radial-gradient(ellipse 70% 60% at 50% 40%, #000 10%, transparent 75%);
  mask-image: radial-gradient(ellipse 70% 60% at 50% 40%, #000 10%, transparent 75%);
}

.fq__wrap {
  position: relative; z-index: 1;
  width: 100%; max-width: 1280px;
  margin: 0 auto;
  padding: 0 clamp(20px, 4vw, 32px);
  box-sizing: border-box;
}

/* Heading */
.fq__head {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 24px;
  align-items: end;
  margin-bottom: clamp(28px, 4vh, 44px);
}
.fq__eyebrow {
  display: inline-flex; align-items: center; gap: 8px;
  margin: 0 0 14px;
  font-family: ui-monospace, Consolas, monospace;
  font-size: 12px; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase;
  color: #c084fc;
}
.fq__eyebrow i { color: #a855f7; font-size: 12px; }
.fq__title {
  margin: 0;
  font-family: 'Montserrat', sans-serif;
  font-size: clamp(1.7rem, 3vw, 2.5rem);
  font-weight: 700; color: #fff;
  letter-spacing: -0.02em;
  display: flex; align-items: center; flex-wrap: wrap; gap: 10px;
}
.fq__num {
  font-family: ui-monospace, 'JetBrains Mono', Consolas, monospace;
  font-size: 0.7em; color: #9857D3;
  padding: 2px 10px; border-radius: 999px;
  background: rgba(152, 87, 211, 0.15);
}
.fq__sub { margin: 14px 0 0; max-width: 560px; font-size: clamp(14px, 1vw, 15.5px); line-height: 1.6; color: #b9b3c9; }

/* Expand all toggle */
.fq__toggle-all {
  display: inline-flex; align-items: center; gap: 10px;
  height: 40px; padding: 0 18px; border-radius: 999px;
  font-size: 13px; font-weight: 600; color: #e9d5ff;
  background: rgba(168, 85, 247, 0.08);
  border: 1px solid rgba(192, 132, 252, 0.3);
  cursor: pointer;
  transition: background 0.35s cubic-bezier(0.4, 0, 0.2, 1),
              border-color 0.35s cubic-bezier(0.4, 0, 0.2, 1),
              color 0.35s cubic-bezier(0.4, 0, 0.2, 1),
              transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
              box-shadow 0.4s ease;
}
.fq__toggle-all i {
  font-size: 11px;
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.fq__toggle-all:hover {
  color: #fff;
  background: rgba(168, 85, 247, 0.18);
  border-color: rgba(192, 132, 252, 0.5);
  transform: translateY(-2px);
  box-shadow: 0 14px 30px -12px rgba(168, 85, 247, 0.5);
}
.fq__toggle-all:hover i { transform: translateY(2px); }

/* List */
.fq__list { display: grid; gap: 14px; }
.fq__item {
  position: relative;
  border-radius: 18px;
  background: linear-gradient(160deg, rgba(34, 18, 62, 0.55), rgba(16, 8, 32, 0.85));
  border: 1px solid rgba(255, 255, 255, 0.06);
  box-shadow: 0 20px 50px -30px rgba(0, 0, 0, 0.9);
  overflow: hidden;
  transition:
    transform 0.5s cubic-bezier(0.16, 1, 0.3, 1),
    border-color 0.5s cubic-bezier(0.4, 0, 0.2, 1),
    box-shadow 0.5s cubic-bezier(0.4, 0, 0.2, 1),
    background 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}
.fq__item:hover {
  transform: translateY(-2px);
  border-color: rgba(192, 132, 252, 0.3);
  box-shadow: 0 30px 60px -30px rgba(168, 85, 247, 0.3);
}
.fq__item.is-open {
  border-color: rgba(192, 132, 252, 0.45);
  background: linear-gradient(160deg, rgba(60, 25, 100, 0.55), rgba(16, 8, 32, 0.9));
  box-shadow: 0 30px 70px -30px rgba(168, 85, 247, 0.35);
}

/* Question button */
.fq__q {
  width: 100%;
  display: grid;
  grid-template-columns: 44px 1fr 44px;
  gap: 16px;
  align-items: center;
  padding: 20px 22px;
  background: transparent;
  border: 0;
  text-align: left;
  color: #fff;
  cursor: pointer;
  font-family: inherit;
  transition: padding 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}
.fq__q-idx {
  font-family: ui-monospace, Consolas, monospace;
  font-size: 11px;
  font-weight: 700;
  color: #c084fc;
  padding: 4px 8px;
  border-radius: 8px;
  background: rgba(192, 132, 252, 0.12);
  border: 1px solid rgba(192, 132, 252, 0.25);
  text-align: center;
  transition: background 0.4s ease, border-color 0.4s ease, color 0.4s ease;
}
.fq__item.is-open .fq__q-idx {
  background: linear-gradient(135deg, #a855f7, #9333ea);
  color: #fff;
  border-color: transparent;
}
.fq__q-text {
  font-family: 'Montserrat', sans-serif;
  font-size: clamp(14.5px, 1.1vw, 16.5px);
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 1.4;
  color: #fff;
  transition: color 0.4s ease;
}
.fq__item:hover .fq__q-text { color: #e9d5ff; }
.fq__q-ico {
  width: 36px; height: 36px; border-radius: 50%;
  display: inline-flex; align-items: center; justify-content: center;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #cdc8da;
  transition:
    transform 0.55s cubic-bezier(0.16, 1, 0.3, 1),
    background 0.5s cubic-bezier(0.4, 0, 0.2, 1),
    border-color 0.5s cubic-bezier(0.4, 0, 0.2, 1),
    color 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}
.fq__q-ico i { font-size: 13px; transition: transform 0.55s cubic-bezier(0.16, 1, 0.3, 1); }
.fq__item:hover .fq__q-ico {
  background: rgba(168, 85, 247, 0.12);
  border-color: rgba(192, 132, 252, 0.35);
  color: #fff;
  transform: rotate(90deg);
}
.fq__item.is-open .fq__q-ico {
  background: rgba(168, 85, 247, 0.22);
  border-color: rgba(192, 132, 252, 0.6);
  color: #fff;
  transform: rotate(135deg);
}
.fq__q:focus-visible { outline: 2px solid rgba(192, 132, 252, 0.5); outline-offset: -2px; }

/* Answer collapse */
.fq__a-wrap {
  overflow: hidden;
  will-change: height;
}
.fq__a {
  padding: 4px 24px 22px 82px;
  font-size: 14.5px;
  line-height: 1.7;
  color: #cdc8da;
}
.fq__a p { margin: 0; }
.fq__a-meta { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; }
.fq__tag {
  padding: 4px 10px; border-radius: 999px;
  font-size: 11px; font-weight: 600; letter-spacing: 0.03em; color: #c084fc;
  background: rgba(168, 85, 247, 0.1);
  border: 1px solid rgba(192, 132, 252, 0.25);
  transition: background 0.35s ease, color 0.35s ease, border-color 0.35s ease;
}
.fq__tag:hover { background: rgba(168, 85, 247, 0.22); color: #fff; }

/* Collapse transition */
.collapse-enter-active,
.collapse-leave-active {
  transition: height 0.5s cubic-bezier(0.16, 1, 0.3, 1),
              opacity 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}
.collapse-enter-from,
.collapse-leave-to { opacity: 0; }
.collapse-enter-to,
.collapse-leave-from { opacity: 1; }

/* Outro */
.fq__cta {
  margin-top: clamp(40px, 6vh, 64px);
  padding: clamp(22px, 3.5vw, 32px);
  border-radius: 24px;
  background: linear-gradient(135deg, rgba(168, 85, 247, 0.12), rgba(79, 70, 229, 0.06));
  border: 1px solid rgba(192, 132, 252, 0.2);
  text-align: center;
  display: flex; flex-direction: column; align-items: center; gap: 16px;
}
.fq__cta p { margin: 0; font-size: 15.5px; color: #e9d5ff; }
.fq__btn {
  display: inline-flex; align-items: center; gap: 10px;
  height: 46px; padding: 0 24px; border-radius: 999px;
  font-size: 14px; font-weight: 600; color: #fff; text-decoration: none;
  background: linear-gradient(90deg, #a21caf, #9333ea 45%, #a855f7);
  box-shadow: 0 12px 30px -10px rgba(168, 85, 247, 0.7);
  transition:
    transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
    box-shadow 0.45s cubic-bezier(0.4, 0, 0.2, 1),
    gap 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.fq__btn i {
  font-size: 12px;
  transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
}
.fq__btn:hover {
  color: #fff;
  transform: translateY(-2px);
  box-shadow: 0 18px 40px -8px rgba(168, 85, 247, 0.95);
  gap: 14px;
}
.fq__btn:hover i { transform: translateX(4px); }

/* Entrance */
.ani { opacity: 0; transform: translateY(26px); transition: opacity 0.8s ease, transform 0.9s cubic-bezier(0.16, 1, 0.3, 1); transition-delay: calc(var(--i) * 70ms); }
.is-in .ani { opacity: 1; transform: none; }

/* Responsive */
@media (max-width: 1000px) {
  .fq__head { grid-template-columns: 1fr; gap: 16px; }
  .fq__head-r { justify-self: start; }
}
@media (max-width: 560px) {
  .fq__eyebrow { font-size: 11px; }
  .fq__q { grid-template-columns: 38px 1fr 32px; gap: 12px; padding: 16px 16px; }
  .fq__q-idx { font-size: 10px; padding: 3px 6px; }
  .fq__q-text { font-size: 14px; }
  .fq__q-ico { width: 30px; height: 30px; }
  .fq__q-ico i { font-size: 11px; }
  .fq__a { padding: 2px 18px 18px 66px; font-size: 13.5px; line-height: 1.65; }
  .fq__cta { padding: 20px; }
  .fq__cta p { font-size: 14px; }
}

@media (prefers-reduced-motion: reduce) {
  .ani, .fq__item, .fq__q-ico, .fq__q-ico i, .fq__btn, .fq__toggle-all, .fq__toggle-all i {
    transition: none !important;
    transform: none !important;
  }
  .collapse-enter-active, .collapse-leave-active { transition: none; }
}
</style>
