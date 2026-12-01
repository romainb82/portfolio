<template>
    <section id="about" class="about" ref="root">
        <SectionHead index="01" :title="t('about.title')" />
        <div class="about-grid">
            <div class="about-text">
                <p class="lead">{{ t('about.p1') }}</p>
                <p>{{ t('about.p2') }}</p>
                <p>{{ t('about.p3') }}</p>
            </div>
            <figure class="about-photo">
                <img src="/pp.jpg" :alt="t('about.photoCaption')" width="640" height="800" loading="lazy" decoding="async">
            </figure>
        </div>
    </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import SectionHead from '@/components/Molecules/SectionHead/SectionHead.vue'
import { useReveal } from '@/composables/useReveal'

const { t } = useI18n()
const root = ref<HTMLElement | null>(null)
useReveal(root, '.section-head, .about-text > *, .about-photo')
</script>

<style scoped lang="scss">
.about-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 32px;

    @media (min-width: 720px) {
        grid-template-columns: 1fr 200px;
        gap: 48px;
        align-items: start;
    }
}

.about-text {
    display: flex;
    flex-direction: column;
    gap: 18px;
    color: var(--fg-muted);
    font-size: 16px;
    line-height: 1.7;
    max-width: 62ch;

    .lead {
        color: var(--fg);
        font-size: 18px;
    }
}

.about-photo {
    position: relative;
    border-radius: var(--radius);
    overflow: hidden;
    border: 1px solid var(--line);
    aspect-ratio: 4 / 5;
    background: var(--bg-elev);

    img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        filter: saturate(0.85);
        transition: filter 0.4s ease, transform 0.6s var(--ease);
    }

    &:hover img {
        filter: saturate(1);
        transform: scale(1.03);
    }

    @media (max-width: 719px) {
        max-width: 220px;
    }
}
</style>
