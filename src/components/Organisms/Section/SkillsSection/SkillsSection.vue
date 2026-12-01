<template>
    <section id="skills" class="skills" ref="root">
        <SectionHead index="04" :title="t('skills.title')" />
        <p class="skills-intro">{{ t('skills.intro') }}</p>
        <dl class="skills-list">
            <div v-for="g in skillGroups" :key="g.id" class="skills-row">
                <dt class="mono">{{ t(`skills.groups.${g.id}`) }}</dt>
                <dd>
                    <ul class="tags">
                        <li v-for="s in g.items" :key="s" class="tag">{{ s }}</li>
                    </ul>
                </dd>
            </div>
        </dl>
    </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import SectionHead from '@/components/Molecules/SectionHead/SectionHead.vue'
import { skillGroups } from '@/data/portfolio'
import { useReveal } from '@/composables/useReveal'

const { t } = useI18n()
const root = ref<HTMLElement | null>(null)
useReveal(root, '.section-head, .skills-intro, .skills-row')
</script>

<style scoped lang="scss">
.skills-intro {
    color: var(--fg-muted);
    max-width: 60ch;
    margin-top: -16px;
    margin-bottom: 32px;
}

.skills-list {
    display: flex;
    flex-direction: column;
}

.skills-row {
    display: grid;
    grid-template-columns: 1fr;
    gap: 10px;
    padding: 18px 0;
    border-top: 1px solid var(--line);

    &:last-child {
        border-bottom: 1px solid var(--line);
    }

    @media (min-width: 640px) {
        grid-template-columns: 170px minmax(0, 1fr);
        gap: 24px;
        align-items: start;
    }

    dt {
        color: var(--fg-faint);
        padding-top: 6px;
    }
}
</style>
