<template>
    <ul class="social-links" :aria-label="t('ui.socials')">
        <li v-for="s in socials" :key="s.id">
            <a :href="s.href" :target="isExternal(s.href) ? '_blank' : undefined"
                :rel="isExternal(s.href) ? 'noopener noreferrer' : undefined" :aria-label="s.label" :title="s.label">
                <component :is="s.icon" aria-hidden="true" />
            </a>
        </li>
    </ul>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { socials } from '@/data/portfolio'

const { t } = useI18n()
const isExternal = (href: string) => /^https?:/i.test(href)
</script>

<style scoped lang="scss">
.social-links {
    display: flex;
    gap: 6px;

    a {
        width: 38px;
        height: 38px;
        border-radius: 999px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        color: var(--fg-muted);
        transition: color 0.25s ease, background 0.25s ease, transform 0.25s var(--ease);

        svg {
            width: 18px;
            height: 18px;
        }

        &:hover,
        &:focus-visible {
            color: var(--fg);
            background: var(--bg-hover);
            transform: translateY(-2px);
        }
    }
}
</style>
