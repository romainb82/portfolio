<template>
    <div class="lang-toggle" :class="{ 'is-en': locale === 'en' }" role="group" :aria-label="t('ui.lang')">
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
    position: relative;
    display: inline-flex;
    height: 38px;
    padding: 3px;
    border: 1px solid var(--line);
    border-radius: 999px;

    /* Pastille qui glisse d'une langue à l'autre */
    &::before {
        content: '';
        position: absolute;
        top: 3px;
        left: 3px;
        width: 40px;
        height: calc(100% - 6px);
        border-radius: 999px;
        background: var(--fg);
        transition: transform 0.35s var(--ease);
    }

    &.is-en::before {
        transform: translateX(40px);
    }

    button {
        position: relative;
        width: 40px;
        border-radius: 999px;
        font-family: var(--font-mono);
        font-size: 11px;
        letter-spacing: 0.08em;
        color: var(--fg-muted);
        transition: color 0.3s ease;

        &:hover {
            color: var(--fg);
        }

        &.is-selected {
            color: var(--bg);
        }
    }
}
</style>
