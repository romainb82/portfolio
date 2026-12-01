import { onMounted, onUnmounted, ref } from 'vue'

/* Renvoie l'id de la section la plus visible parmi celles passées. */
export function useScrollSpy(ids: string[]) {
    const active = ref<string | null>(null)
    let observer: IntersectionObserver | null = null
    const ratios = new Map<string, number>()

    onMounted(() => {
        const targets = ids.map(id => document.getElementById(id)).filter((el): el is HTMLElement => !!el)
        if (!targets.length) return
        observer = new IntersectionObserver((entries) => {
            for (const e of entries) ratios.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0)
            let best: string | null = null
            let bestRatio = 0
            for (const id of ids) {
                const r = ratios.get(id) ?? 0
                if (r > bestRatio) { bestRatio = r; best = id }
            }
            if (best) active.value = best
        }, { rootMargin: '-20% 0px -55% 0px', threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] })
        targets.forEach(t => observer!.observe(t))
    })
    onUnmounted(() => observer?.disconnect())

    return { active }
}
