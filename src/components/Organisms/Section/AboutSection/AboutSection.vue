<template>
    <section id="about" class="about" ref="root">
        <p class="about-statement display">{{ t('about.statement') }}</p>
        <ul class="principles">
            <li v-for="k in ['fast', 'accessible', 'maintainable']" :key="k" class="principle">
                <span class="principle-title">{{ t(`about.principles.${k}.title`) }}</span>
                <span class="principle-text">{{ t(`about.principles.${k}.text`) }}</span>
            </li>
        </ul>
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
useReveal(root, '.about-statement, .principle, .section-head, .about-text > *, .about-photo')
</script>

<style scoped lang="scss">
.about {
    display: flex;
    flex-direction: column;
}

.about-statement {
    font-size: clamp(30px, 3.6vw, 46px);
    font-weight: 700;
    max-width: 20ch;
    margin-bottom: 36px;

    :deep(em) {
        font-style: normal;
        color: var(--accent-text);
    }
}

.principles {
    display: grid;
    grid-template-columns: 1fr;
    gap: 12px;
    margin-bottom: var(--section-gap);

    @media (min-width: 640px) {
        grid-template-columns: repeat(3, 1fr);
    }
}

.principle {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 18px 18px 20px;
    border: 1px solid var(--line);
    border-radius: var(--radius);
    background: var(--bg-card);
    transition: border-color 0.25s ease, transform 0.3s var(--ease);

    &::before {
        content: '';
        width: 28px;
        height: 2px;
        background: var(--accent);
        margin-bottom: 8px;
        transition: width 0.4s var(--ease);
    }

    &:hover::before {
        width: 56px;
    }

    .principle-title {
        font-family: var(--font-display);
        font-variation-settings: 'opsz' 32;
        font-size: 18px;
        font-weight: 600;
    }

    .principle-text {
        color: var(--fg-muted);
        font-size: 14px;
        line-height: 1.55;
    }

    &:hover {
        border-color: var(--line-strong);
        transform: translateY(-2px);
    }
}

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
