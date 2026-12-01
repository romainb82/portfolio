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
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

const theme = ref<Theme>(readInitial())

watch(theme, (t) => {
    document.documentElement.setAttribute('data-theme', t)
    try { localStorage.setItem(STORAGE_KEY, t) } catch { /* ignore */ }
}, { immediate: true })

export function useTheme() {
    const toggle = () => { theme.value = theme.value === 'dark' ? 'light' : 'dark' }
    return { theme, toggle }
}
