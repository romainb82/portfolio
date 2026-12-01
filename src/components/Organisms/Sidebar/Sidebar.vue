<template>
    <aside class="sidebar" ref="root">
        <div class="sidebar-top">
            <a class="sidebar-name display" href="#top" @click.prevent="toTop">{{ t('sidebar.name') }}</a>
            <p class="sidebar-role">{{ t('sidebar.role') }}</p>
            <p class="sidebar-hook">{{ t('sidebar.hook') }}</p>

            <a class="availability" href="#contact" @click.prevent="go('contact')">
                <span class="dot" aria-hidden="true"></span>
                <span>{{ t('sidebar.availability') }}</span>
            </a>
            <p class="sidebar-meta mono">
                <span>{{ t('sidebar.location') }}</span>
                <span class="sep" aria-hidden="true">·</span>
                <time :datetime="isoTime">{{ localTime }}</time>
                <span class="sep" aria-hidden="true">·</span>
                <span>{{ t('sidebar.localTime') }}</span>
            </p>

            <nav class="sidebar-nav" :aria-label="t('ui.mainNav')">
                <ul>
                    <li v-for="item in items" :key="item.id">
                        <a :href="'#' + item.id" :class="{ 'is-active': active === item.id }"
                            :aria-current="active === item.id ? 'true' : undefined" @click.prevent="go(item.id)">
                            <span class="nav-line" aria-hidden="true"></span>
                            <span class="nav-label mono">{{ t(item.key) }}</span>
                        </a>
                    </li>
                </ul>
            </nav>
        </div>

        <div class="sidebar-bottom">
            <SocialLinks />
            <div class="sidebar-controls">
                <LangToggle />
                <ThemeToggle />
            </div>
        </div>
    </aside>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import gsap from 'gsap'
import { useI18n } from 'vue-i18n'
import SocialLinks from '@/components/Atoms/SocialLinks/SocialLinks.vue'
import LangToggle from '@/components/Atoms/LangToggle/LangToggle.vue'
import ThemeToggle from '@/components/Atoms/ThemeToggle/ThemeToggle.vue'
import { useScrollSpy } from '@/composables/useScrollSpy'
import { scrollToSection } from '@/composables/useScrollTo'

const { t } = useI18n()
const items = [
    { id: 'about', key: 'nav.about' },
    { id: 'experience', key: 'nav.experience' },
    { id: 'projects', key: 'nav.projects' },
    { id: 'skills', key: 'nav.skills' },
    { id: 'contact', key: 'nav.contact' },
]
const { active } = useScrollSpy(items.map(i => i.id))
const root = ref<HTMLElement | null>(null)

/* Heure locale à Castres, mise à jour chaque minute (clin d'œil « je suis là, maintenant ») */
const localTime = ref('')
const isoTime = ref('')
let clock: ReturnType<typeof setInterval> | null = null
const tick = () => {
    const now = new Date()
    localTime.value = new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Paris' }).format(now)
    isoTime.value = now.toISOString()
}

const go = (id: string) => scrollToSection(id)
const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

onMounted(() => {
    tick()
    clock = setInterval(tick, 30_000)
    if (!root.value) return
    gsap.from(root.value.querySelectorAll('.sidebar-top > *, .sidebar-bottom'), {
        y: 18, opacity: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out', clearProps: 'all'
    })
})
onUnmounted(() => { if (clock) clearInterval(clock) })
</script>

<style scoped lang="scss">
.sidebar {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 48px;

    @media (min-width: 1024px) {
        position: sticky;
        top: 0;
        height: 100vh;
        height: 100dvh;
        padding: clamp(56px, 10vh, 96px) 0;
    }
}

.sidebar-top {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.sidebar-name {
    font-size: clamp(38px, 4.2vw, 52px);
    font-weight: 700;
    color: var(--fg);
    width: fit-content;
    max-width: 100%;
    overflow-wrap: anywhere;
}

.sidebar-role {
    font-family: var(--font-display);
    font-variation-settings: 'opsz' 32;
    font-size: clamp(18px, 1.6vw, 22px);
    font-weight: 500;
    color: var(--fg);
    margin-top: -4px;
}

.sidebar-hook {
    max-width: 40ch;
    color: var(--fg-muted);
    font-size: 16px;
    line-height: 1.65;
}

.availability {
    display: inline-flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    width: fit-content;
    max-width: 100%;
    padding: 8px 14px 8px 10px;
    border: 1px solid var(--accent-soft);
    background: var(--accent-soft);
    border-radius: 999px;
    font-size: 13px;
    font-weight: 500;
    color: var(--fg);
    transition: border-color 0.25s ease, background 0.25s ease;

    .dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 0 0 var(--accent-soft);
        animation: pulse 2s ease-out infinite;
    }

    .sep {
        color: var(--fg-faint);
    }

    &:hover,
    &:focus-visible {
        border-color: var(--accent);
    }
}

.sidebar-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    color: var(--fg-faint);
    font-size: 11px;

    time {
        color: var(--fg-muted);
        font-variant-numeric: tabular-nums;
    }
}

@keyframes pulse {
    0% { box-shadow: 0 0 0 0 var(--accent-soft); }
    70% { box-shadow: 0 0 0 8px transparent; }
    100% { box-shadow: 0 0 0 0 transparent; }
}

.sidebar-nav {
    margin-top: 8px;

    /* Mobile et tablette : rangée de liens qui défile horizontalement */
    ul {
        display: flex;
        gap: 6px;
        overflow-x: auto;
        scrollbar-width: none;
        margin: 0 calc(-1 * var(--gutter));
        padding: 4px var(--gutter);

        &::-webkit-scrollbar {
            display: none;
        }
    }

    a .nav-line {
        display: none;
    }

    a .nav-label {
        padding: 8px 12px;
        border: 1px solid var(--line);
        border-radius: 999px;
    }

    a.is-active .nav-label {
        border-color: var(--line-strong);
        color: var(--fg);
    }

    /* Desktop : liste verticale avec trait */
    @media (min-width: 1024px) {
        margin-top: 32px;

        ul {
            flex-direction: column;
            gap: 6px;
            overflow: visible;
            margin: 0;
            padding: 0;
        }

        a .nav-line {
            display: block;
        }

        a .nav-label {
            padding: 0;
            border: none;
        }

        a.is-active .nav-label {
            border: none;
        }
    }

    a {
        display: inline-flex;
        align-items: center;
        gap: 14px;
        padding: 8px 0;
        color: var(--fg-muted);
        transition: color 0.25s ease;

        .nav-line {
            width: 28px;
            height: 1px;
            background: var(--fg-faint);
            transition: width 0.3s var(--ease), background 0.25s ease;
        }

        .nav-label {
            font-size: 12px;
            white-space: nowrap;
            transition: transform 0.3s var(--ease), letter-spacing 0.3s var(--ease);
        }

        &:hover,
        &:focus-visible,
        &.is-active {
            color: var(--fg);

            .nav-line {
                width: 56px;
                background: var(--fg);
            }

            .nav-label {
                letter-spacing: 0.12em;
            }
        }

        &.is-active .nav-line {
            background: var(--accent);
        }
    }
}

.sidebar-bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
}

.sidebar-controls {
    display: flex;
    align-items: center;
    gap: 8px;
}
</style>
