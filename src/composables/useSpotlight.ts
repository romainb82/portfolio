import { onMounted, onUnmounted } from 'vue'

/* Halo lumineux qui suit la souris : deux variables CSS, un seul listener, mis à jour par rAF. */
export function useSpotlight(selector = '.spotlight') {
    let el: HTMLElement | null = null
    let raf = 0
    let x = 0
    let y = 0

    const paint = () => {
        raf = 0
        if (!el) return
        el.style.setProperty('--spot-x', `${x}px`)
        el.style.setProperty('--spot-y', `${y}px`)
    }
    const onMove = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return
        x = e.clientX
        y = e.clientY
        if (!raf) raf = requestAnimationFrame(paint)
        el?.classList.add('is-on')
    }
    const onLeave = () => el?.classList.remove('is-on')

    onMounted(() => {
        el = document.querySelector<HTMLElement>(selector)
        if (!el || !window.matchMedia('(hover: hover)').matches) return
        window.addEventListener('pointermove', onMove, { passive: true })
        document.documentElement.addEventListener('mouseleave', onLeave)
    })
    onUnmounted(() => {
        window.removeEventListener('pointermove', onMove)
        document.documentElement.removeEventListener('mouseleave', onLeave)
        if (raf) cancelAnimationFrame(raf)
    })
}
