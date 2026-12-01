<template>
    <div class="loader">
        <p class="loader-name display" aria-label="Romain Bessede">
            <span v-for="(letter, index) in 'Romain'" :key="index" class="letter-wrapper">
                <span class="letter">{{ letter }}</span>
            </span>
        </p>
        <span class="loader-bar" aria-hidden="true"></span>
    </div>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import gsap from "gsap";
import router from "@/router";

onMounted(async () => {
    try { await document.fonts.ready } catch { /* navigateur sans Font Loading API */ }

    gsap.set(".letter", { visibility: "visible" });
    const tl = gsap.timeline({
        onComplete: () => {
            sessionStorage.setItem('loaderScreen', 'true');
            router.push({ name: 'HomePage' });
        }
    });
    tl.from(".letter", { y: "110%", duration: 1, stagger: 0.07, ease: "power4.out" })
        .fromTo(".loader-bar", { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: "power2.inOut" }, "<0.2")
        .to(".loader", { opacity: 0, duration: 0.5, delay: 0.2, pointerEvents: "none" });
});
</script>

<style scoped lang="scss">
.loader {
    background: var(--bg);
    position: fixed;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 24px;
    z-index: 9999;
}

.loader-name {
    color: var(--fg);
    font-size: clamp(3rem, 12vw, 8rem);
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1;
    display: flex;
    overflow: hidden;
    padding: 0.05em 0.1em 0.12em;
}

.letter-wrapper {
    display: inline-block;
}

.letter {
    display: inline-block;
    visibility: hidden;
    will-change: transform;
}

.loader-bar {
    width: min(240px, 50vw);
    height: 2px;
    background: var(--accent);
    transform-origin: left center;
    transform: scaleX(0);
}
</style>
