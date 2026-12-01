<template>
    <a class="skip-link" href="#main" @click.prevent="focusMain">{{ $t('ui.skip') }}</a>
    <div class="ambient" aria-hidden="true"></div>
    <div class="spotlight" aria-hidden="true"></div>

    <div class="shell" id="top">
        <Sidebar />
        <main id="main" ref="mainRef" tabindex="-1" class="content">
            <RouterView />
            <footer class="colophon">
                <p>{{ $t('colophon.made') }}</p>
                <p class="muted">{{ $t('colophon.stack') }} ·
                    <a class="link" href="https://github.com/romainb82/portfolio" target="_blank" rel="noopener noreferrer">
                        {{ $t('colophon.source') }}
                    </a>
                </p>
            </footer>
        </main>
    </div>

    <BackToTop />
</template>

<script setup lang='ts'>
import { ref } from 'vue';
import { RouterView } from 'vue-router';
import Sidebar from '@/components/Organisms/Sidebar/Sidebar.vue';
import BackToTop from '@/components/Atoms/BackToTop/BackToTop.vue';
import { useSpotlight } from '@/composables/useSpotlight';

const mainRef = ref<HTMLElement | null>(null)
useSpotlight()

const focusMain = () => {
    mainRef.value?.focus()
    mainRef.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<style scoped lang='scss'>
.shell {
    /* Pleine largeur : la grille occupe tout l'écran, seules les marges latérales restent */
    width: 100%;
    padding: 0 var(--gutter);
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 48px;

    > * {
        min-width: 0;
    }

    @media (min-width: 1024px) {
        grid-template-columns: minmax(300px, 2fr) minmax(0, 3fr);
        gap: clamp(48px, 8vw, 160px);
    }
}

.content {
    padding: clamp(40px, 8vh, 64px) 0 48px;
    display: flex;
    flex-direction: column;
    gap: var(--section-gap);

    @media (min-width: 1024px) {
        padding-top: clamp(56px, 10vh, 96px);
    }

    &:focus {
        outline: none;
    }
}

.colophon {
    padding-top: 24px;
    border-top: 1px solid var(--line);
    font-size: 13px;
    color: var(--fg-muted);
    display: flex;
    flex-direction: column;
    gap: 4px;
}
</style>
