import { onMounted, onUnmounted, type Ref } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* Apparition douce des éléments d'une section quand elle entre dans la fenêtre. */
export function useReveal(root: Ref<HTMLElement | null>, selector: string) {
    let ctx: gsap.Context | null = null

    onMounted(() => {
        if (!root.value) return
        ctx = gsap.context(() => {
            const targets = root.value!.querySelectorAll(selector)
            if (!targets.length) return
            gsap.from(targets, {
                y: 28,
                opacity: 0,
                filter: 'blur(8px)',
                duration: 0.9,
                stagger: 0.09,
                ease: 'power3.out',
                clearProps: 'transform,opacity,filter',
                onStart: () => root.value?.classList.add('is-revealed'),
                scrollTrigger: { trigger: root.value, start: 'top 80%', once: true },
            })
        }, root.value)
    })
    onUnmounted(() => ctx?.revert())
}
