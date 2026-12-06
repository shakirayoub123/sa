import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home'
import Projects from '../views/Projects'
import About from '../views/About'
import ProjectDetail from '../views/ProjectDetail'
import { data } from '@/data'

const SITE = 'https://shakirayoub.online'
const BRAND = 'Shakir Ayoub'

const routes = [
    {
        path: '/',
        name: 'Home',
        component: Home,
        meta: {
            title: 'Shakir Ayoub | Senior Consultant · Salesforce & Full-Stack Developer',
            description: 'Shakir Ayoub is a Senior Consultant at Protiviti India and a Salesforce & Full-Stack (MERN) developer from Kulgam, Kashmir with 5+ years building enterprise CRM, Agentforce AI and scalable web solutions.'
        }
    },
    {
        path: '/projects',
        name: 'Projects',
        component: Projects,
        meta: {
            title: 'Projects | ' + BRAND + ' · Salesforce & MERN Portfolio',
            description: 'Salesforce (Sales, Health & Experience Cloud, OmniStudio, LWC, Apex) and MERN projects built by Shakir Ayoub, Senior Consultant.'
        }
    },
    {
        path: '/about',
        name: 'About',
        component: About,
        meta: {
            title: 'About ' + BRAND + ' | Senior Consultant, Protiviti India',
            description: 'About Shakir Ayoub: Senior Consultant at Protiviti India from Kulgam, Kashmir. Experience, skills and certifications in Salesforce, Agentforce AI and full-stack development.'
        }
    },
    {
        path: '/project/:id',
        name: 'ProjectDetail',
        component: ProjectDetail
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) return savedPosition
        if (to.hash) {
            const delay = to.path === from.path ? 0 : 280
            return new Promise(resolve => {
                setTimeout(() => {
                    resolve({ el: to.hash, behavior: 'smooth' })
                }, delay)
            })
        }
        return { top: 0, behavior: 'smooth' }
    }
})

// Per-page <title>, description and canonical URL for search engines
function setMeta(attr, key, content) {
    let el = document.head.querySelector(`meta[${attr}="${key}"]`)
    if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el) }
    el.setAttribute('content', content)
}
router.afterEach(to => {
    let { title, description } = to.meta
    if (to.name === 'ProjectDetail') {
        const p = data.items.find(i => i.id === parseInt(to.params.id))
        if (p) {
            title = `${p.name} | ${BRAND} Projects`
            description = p.description.slice(0, 158)
        }
    }
    title = title || routes[0].meta.title
    description = description || routes[0].meta.description
    const url = SITE + (to.path === '/' ? '/' : to.path)
    document.title = title
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', description)
    let link = document.head.querySelector('link[rel="canonical"]')
    if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link) }
    link.href = url
})

export default router