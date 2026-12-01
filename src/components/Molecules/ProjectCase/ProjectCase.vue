<template>
    <article class="case" :id="'project-' + project.id" :data-index="index">
        <header class="case-head">
            <span class="case-index mono">{{ index }}</span>
            <div class="case-titles">
                <h3 class="case-title display">{{ t(`projects.items.${project.id}.title`) }}</h3>
                <p class="case-meta">
                    <span>{{ t(`projects.items.${project.id}.category`) }}</span>
                    <span class="dot" aria-hidden="true">·</span>
                    <span>{{ t(`projects.items.${project.id}.client`) }}</span>
                    <span class="dot" aria-hidden="true">·</span>
                    <span>{{ project.year }}</span>
                </p>
            </div>
            <div class="case-links">
                <a v-if="project.live" class="link-arrow" :href="project.live" target="_blank" rel="noopener noreferrer">
                    {{ t('projects.labels.live') }}
                    <ArrowUpRight />
                </a>
                <a v-if="project.repo" class="link-arrow" :href="project.repo" target="_blank" rel="noopener noreferrer">
                    {{ t('projects.labels.repo') }}
                    <ArrowUpRight />
                </a>
            </div>
        </header>

        <p class="case-summary">{{ t(`projects.items.${project.id}.summary`) }}</p>

        <div class="case-gallery">
            <button v-for="(img, i) in project.images" :key="img.src" type="button" class="case-shot"
                :class="{ 'is-main': i === 0 }" :aria-label="t('lightbox.open', { label: img.label })" @click="openAt(i)">
                <img :src="img.src" :alt="t(`projects.items.${project.id}.title`) + ', ' + img.label" loading="lazy"
                    decoding="async">
                <span class="shot-label mono" aria-hidden="true">{{ img.label }}</span>
            </button>
        </div>

        <dl class="case-facts">
            <div class="fact">
                <dt class="mono">{{ t('projects.labels.context') }}</dt>
                <dd>{{ t(`projects.items.${project.id}.context`) }}</dd>
            </div>
            <div class="fact">
                <dt class="mono">{{ t('projects.labels.work') }}</dt>
                <dd>{{ t(`projects.items.${project.id}.work`) }}</dd>
            </div>
            <div class="fact fact-stack">
                <dt class="mono">{{ t('projects.labels.stack') }}</dt>
                <dd>
                    <ul class="tags">
                        <li v-for="tech in project.tech" :key="tech" class="tag">{{ tech }}</li>
                    </ul>
                </dd>
            </div>
        </dl>

        <Lightbox v-model:open="lightboxOpen" :images="lightboxImages" :start-index="lightboxIndex"
            :title="t(`projects.items.${project.id}.title`)" />
    </article>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowUpRight } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'
import Lightbox, { type LightboxImage } from '@/components/Molecules/Lightbox/Lightbox.vue'
import type { ProjectItem } from '@/data/portfolio'

const props = defineProps<{ project: ProjectItem; index: string }>()
const { t } = useI18n()

const lightboxOpen = ref(false)
const lightboxIndex = ref(0)
const lightboxImages = computed<LightboxImage[]>(() => props.project.images.map(img => ({
    src: img.src,
    alt: `${t(`projects.items.${props.project.id}.title`)}, ${img.label}`,
    label: img.label,
})))
const openAt = (i: number) => { lightboxIndex.value = i; lightboxOpen.value = true }
</script>

<style scoped lang="scss">
.case {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 24px;
    padding: clamp(20px, 3vw, 32px);
    border: 1px solid var(--line);
    border-radius: 16px;
    background: var(--bg-card);
    overflow: hidden;
    transition: border-color 0.3s ease, box-shadow 0.3s ease, transform 0.4s var(--ease);

    /* Numéro en filigrane */
    &::before {
        content: attr(data-index);
        position: absolute;
        bottom: -0.18em;
        right: 0.04em;
        font-family: var(--font-display);
        font-variation-settings: 'opsz' 96;
        font-size: clamp(96px, 14vw, 180px);
        font-weight: 800;
        line-height: 1;
        letter-spacing: -0.05em;
        color: var(--fg);
        opacity: 0.045;
        pointer-events: none;
        user-select: none;
    }

    &:hover {
        border-color: var(--line-strong);
        box-shadow: var(--shadow);
        transform: translateY(-3px);
    }
}

.case-head {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 12px 20px;
    align-items: start;

    @media (min-width: 720px) {
        grid-template-columns: auto 1fr auto;
    }
}

.case-index {
    color: var(--accent-text);
    padding-top: 10px;
}

.case-title {
    font-size: clamp(28px, 3.4vw, 40px);
    font-weight: 700;
}

.case-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 6px;
    color: var(--fg-muted);
    font-size: 14px;

    .dot {
        color: var(--fg-faint);
    }
}

.case-links {
    grid-column: 2;
    display: flex;
    flex-wrap: wrap;
    gap: 18px;
    font-size: 14px;

    @media (min-width: 720px) {
        grid-column: 3;
        padding-top: 10px;
    }
}

.case-summary {
    font-size: 17px;
    line-height: 1.65;
    color: var(--fg);
    max-width: 64ch;
}

/* Galerie : grande capture + trois vignettes, toutes cliquables */
.case-gallery {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;

    .case-shot {
        position: relative;
        display: block;
        width: 100%;
        padding: 0;
        border-radius: var(--radius-sm);
        overflow: hidden;
        border: 1px solid var(--line);
        background: var(--bg-elev);
        aspect-ratio: 4 / 3;
        cursor: zoom-in;
        transition: border-color 0.25s ease, transform 0.35s var(--ease), box-shadow 0.35s ease;

        &.is-main {
            grid-column: 1 / -1;
            aspect-ratio: 16 / 9;
        }

        img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            object-position: top;
            transition: transform 0.6s var(--ease);
        }

        /* Reflet qui balaie l'image une fois au survol */
        &::after {
            content: '';
            position: absolute;
            top: 0;
            bottom: 0;
            left: 0;
            width: 45%;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.18), transparent);
            transform: translateX(-130%) skewX(-18deg);
            pointer-events: none;
        }

        &:hover::after {
            animation: sheen 0.9s var(--ease);
        }

        .shot-label {
            position: absolute;
            left: 10px;
            bottom: 10px;
            padding: 4px 8px;
            border-radius: 4px;
            background: rgba(11, 13, 16, 0.75);
            color: #E8E6E0;
            font-size: 10px;
            opacity: 0;
            transform: translateY(4px);
            transition: opacity 0.25s ease, transform 0.25s var(--ease);
            backdrop-filter: blur(6px);
        }

        &:hover,
        &:focus-visible {
            border-color: var(--line-strong);
            box-shadow: var(--shadow);

            img {
                transform: scale(1.025);
            }

            .shot-label {
                opacity: 1;
                transform: none;
            }
        }

        @media (hover: none) {
            &.is-main .shot-label {
                opacity: 1;
                transform: none;
            }
        }

        @media (max-width: 639px) {
            &:not(.is-main) .shot-label {
                display: none;
            }
        }
    }
}

.case-facts {
    display: grid;
    grid-template-columns: 1fr;
    gap: 20px 32px;

    @media (min-width: 720px) {
        grid-template-columns: 1fr 1fr;
    }

    .fact {
        display: flex;
        flex-direction: column;
        gap: 8px;

        dt {
            color: var(--fg-faint);
        }

        dd {
            color: var(--fg-muted);
            font-size: 15px;
            line-height: 1.7;
        }
    }

    .fact-stack {
        grid-column: 1 / -1;
    }
}
</style>
