<template>
    <button type="button" class="theme-toggle" :aria-label="theme === 'dark' ? t('ui.themeLight') : t('ui.themeDark')"
        :title="theme === 'dark' ? t('ui.themeLight') : t('ui.themeDark')" @click="toggle">
        <Sun v-if="theme === 'dark'" />
        <Moon v-else />
    </button>
</template>

<script setup lang="ts">
import { Sun, Moon } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'
import { useTheme } from '@/composables/useTheme'

const { t } = useI18n()
const { theme, toggle } = useTheme()
</script>

<style scoped lang="scss">
.theme-toggle {
    width: 38px;
    height: 38px;
    border-radius: 999px;
    border: 1px solid var(--line);
    color: var(--fg-muted);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    transition: color 0.25s ease, border-color 0.25s ease, background 0.25s ease, transform 0.25s var(--ease);

    svg {
        width: 16px;
        height: 16px;
    }

    &:hover,
    &:focus-visible {
        color: var(--fg);
        border-color: var(--line-strong);
        background: var(--bg-hover);
        transform: rotate(15deg);
    }
}
</style>
