<template>
    <section id="projects" class="projects" ref="root">
        <SectionHead index="03" :title="t('projects.title')" />
        <p class="projects-intro">{{ t('projects.intro') }}</p>
        <div class="projects-list">
            <ProjectCase v-for="(p, i) in projects" :key="p.id" :project="p" :index="String(i + 1).padStart(2, '0')" />
        </div>
    </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import SectionHead from '@/components/Molecules/SectionHead/SectionHead.vue'
import ProjectCase from '@/components/Molecules/ProjectCase/ProjectCase.vue'
import { projects } from '@/data/portfolio'
import { useReveal } from '@/composables/useReveal'

const { t } = useI18n()
const root = ref<HTMLElement | null>(null)
useReveal(root, '.section-head, .projects-intro, .case')
</script>

<style scoped lang="scss">
.projects-intro {
    color: var(--fg-muted);
    max-width: 60ch;
    margin-top: -16px;
    margin-bottom: 40px;
}

.projects-list {
    display: flex;
    flex-direction: column;
    gap: 56px;
}
</style>
