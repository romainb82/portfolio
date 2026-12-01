<template>
    <div class="lang-toggle" role="group" :aria-label="t('ui.lang')">
        <button v-for="l in langs" :key="l" type="button" :class="{ 'is-selected': locale === l }"
            :aria-pressed="locale === l" :lang="l" @click="setLang(l)">{{ l.toUpperCase() }}</button>
    </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t, locale } = useI18n()
const langs = ['fr', 'en'] as const

const setLang = (l: 'fr' | 'en') => {
    locale.value = l
    try { localStorage.setItem('lang', l) } catch { /* ignore */ }
}
</script>

<style scoped lang="scss">
.lang-toggle {
    display: inline-flex;
    height: 38px;
    padding: 3px;
    border: 1px solid var(--line);
    border-radius: 999px;

    button {
        padding: 0 11px;
        border-radius: 999px;
        font-family: var(--font-mono);
        font-size: 11px;
        letter-spacing: 0.08em;
        color: var(--fg-muted);
        transition: color 0.25s ease, background 0.25s ease;

        &:hover {
            color: var(--fg);
        }

        &.is-selected {
            background: var(--fg);
            color: var(--bg);
        }
    }
}
</style>
