import { ref, watch } from 'vue'

export type Theme = 'dark' | 'light'

const STORAGE_KEY = 'theme'

function readInitial(): Theme {
    const attr = document.documentElement.getAttribute('data-theme')
    if (attr === 'light' || attr === 'dark') return attr
    try {
        const saved = localStorage.getItem(STORAGE_KEY)
        if (saved === 'light' || saved === 'dark') return saved
    } catch { /* stockage indisponible */ }
    return 'light'
}

const theme = ref<Theme>(readInitial())

let transitionTimer: ReturnType<typeof setTimeout> | null = null

watch(theme, (t, previous) => {
    const html = document.documentElement
    if (previous) {
        html.classList.add('theme-transition')
        if (transitionTimer) clearTimeout(transitionTimer)
        transitionTimer = setTimeout(() => html.classList.remove('theme-transition'), 500)
    }
    html.setAttribute('data-theme', t)
    try { localStorage.setItem(STORAGE_KEY, t) } catch { /* ignore */ }
}, { immediate: true })

export function useTheme() {
    const toggle = () => { theme.value = theme.value === 'dark' ? 'light' : 'dark' }
    return { theme, toggle }
}
