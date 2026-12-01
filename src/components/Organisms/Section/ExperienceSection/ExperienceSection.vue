<template>
    <section id="experience" class="experience" ref="root">
        <SectionHead index="02" :title="t('experience.title')" />
        <ol class="exp-list">
            <li v-for="x in experiences" :key="x.id" class="exp-row" :class="{ 'is-current': x.current }">
                <span class="exp-period mono">
                    <span class="exp-dot" aria-hidden="true"></span>
                    {{ t(`experience.items.${x.id}.period`) }}
                </span>
                <div class="exp-body">
                    <h3 class="exp-role">
                        {{ t(`experience.items.${x.id}.role`) }}
                        <span class="exp-company">· {{ x.company }}, {{ x.location }}</span>
                    </h3>
                    <p class="exp-note">{{ t(`experience.items.${x.id}.note`) }}</p>
                    <ul class="tags">
                        <li v-for="tech in x.tech" :key="tech" class="tag">{{ tech }}</li>
                    </ul>
                </div>
            </li>
        </ol>
        <p class="exp-total mono">{{ t('experience.total') }}</p>
    </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import SectionHead from '@/components/Molecules/SectionHead/SectionHead.vue'
import { experiences } from '@/data/portfolio'
import { useReveal } from '@/composables/useReveal'

const { t } = useI18n()
const root = ref<HTMLElement | null>(null)
useReveal(root, '.section-head, .exp-row, .exp-total')
</script>

<style scoped lang="scss">
.exp-list {
    display: flex;
    flex-direction: column;
    position: relative;

    /* Frise verticale reliant les points */
    @media (min-width: 640px) {
        &::before {
            content: '';
            position: absolute;
            top: 0;
            bottom: 0;
            left: -1px;
            width: 1px;
            background: var(--line);
        }
    }

    /* Au survol d'une ligne, les autres s'estompent (focus sur l'entrée lue) */
    @media (hover: hover) {
        &:hover .exp-row:not(:hover) {
            opacity: 0.55;
        }
    }
}

.exp-row {
    display: grid;
    grid-template-columns: 1fr;
    gap: 8px;
    padding: 22px 16px 22px 28px;
    margin: 0 -16px;
    border-radius: var(--radius);
    transition: background 0.25s ease, opacity 0.3s ease;

    @media (max-width: 639px) {
        padding-left: 16px;
        border-top: 1px solid var(--line);

        &:last-child {
            border-bottom: 1px solid var(--line);
        }
    }

    @media (min-width: 640px) {
        grid-template-columns: 170px minmax(0, 1fr);
        gap: 24px;
    }

    &:hover {
        background: var(--bg-hover);
    }

    &.is-current .exp-period {
        color: var(--accent-text);
    }
}

.exp-period {
    position: relative;
    color: var(--fg-faint);
    padding-top: 5px;
    line-height: 1.5;

    .exp-dot {
        display: none;

        @media (min-width: 640px) {
            display: block;
            position: absolute;
            left: -33px;
            top: 10px;
            width: 9px;
            height: 9px;
            border-radius: 50%;
            background: var(--bg);
            border: 2px solid var(--fg-faint);
            transition: border-color 0.25s ease, background 0.25s ease, transform 0.3s var(--ease);
        }
    }
}

.exp-row:hover .exp-dot,
.exp-row.is-current .exp-dot {
    border-color: var(--accent);
}

.exp-row:hover .exp-dot {
    transform: scale(1.35);
}

.exp-row.is-current .exp-dot {
    background: var(--accent);
}

.exp-body {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.exp-role {
    font-size: 17px;
    font-weight: 600;
    line-height: 1.35;
    color: var(--fg);

    .exp-company {
        font-weight: 400;
        color: var(--fg-muted);
    }
}

.exp-note {
    color: var(--fg-muted);
    font-size: 15px;
    max-width: 60ch;
}

.exp-total {
    margin-top: 20px;
    color: var(--fg-faint);
}
</style>
