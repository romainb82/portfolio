<template>
    <section id="contact" class="contact" ref="root">
        <SectionHead index="05" :title="t('contact.title')" />
        <p class="contact-lead display">{{ t('contact.lead') }}</p>

        <div class="contact-email">
            <a class="email-link" :href="'mailto:' + EMAIL">{{ EMAIL }}</a>
            <button type="button" class="copy-btn" :aria-label="t('ui.copy')" :title="t('ui.copy')" @click="copy">
                <Check v-if="copied" />
                <Copy v-else />
                <span class="mono">{{ copied ? t('ui.copied') : t('ui.copy') }}</span>
            </button>
        </div>

        <a class="cta" :href="'mailto:' + EMAIL">
            {{ t('contact.cta') }}
            <ArrowRight />
        </a>

        <div class="contact-elsewhere">
            <span class="mono muted">{{ t('contact.elsewhere') }}</span>
            <ul>
                <li v-for="s in socials.filter(s => s.id !== 'email')" :key="s.id">
                    <a class="link-arrow" :href="s.href" target="_blank" rel="noopener noreferrer">
                        {{ s.label }}
                        <ArrowUpRight />
                    </a>
                </li>
            </ul>
        </div>
    </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ArrowRight, ArrowUpRight, Check, Copy } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'
import SectionHead from '@/components/Molecules/SectionHead/SectionHead.vue'
import { EMAIL, socials } from '@/data/portfolio'
import { useReveal } from '@/composables/useReveal'

const { t } = useI18n()
const root = ref<HTMLElement | null>(null)
const copied = ref(false)
useReveal(root, '.section-head, .contact-lead, .contact-email, .cta, .contact-elsewhere')

const copy = async () => {
    try {
        await navigator.clipboard.writeText(EMAIL)
        copied.value = true
        setTimeout(() => (copied.value = false), 2000)
    } catch { /* presse-papiers indisponible : le lien mailto reste utilisable */ }
}
</script>

<style scoped lang="scss">
.contact {
    display: flex;
    flex-direction: column;
    gap: 28px;
}

.contact-lead {
    font-size: clamp(26px, 3.2vw, 40px);
    font-weight: 600;
    max-width: 22ch;
    margin-top: -8px;
}

.contact-email {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 16px;

    .email-link {
        font-family: var(--font-mono);
        font-size: clamp(16px, 2vw, 22px);
        color: var(--fg);
        background-image: linear-gradient(var(--accent), var(--accent)), linear-gradient(var(--line-strong), var(--line-strong));
        background-size: 0% 2px, 100% 1px;
        background-position: 0 100%, 0 100%;
        background-repeat: no-repeat;
        padding-bottom: 4px;
        transition: color 0.25s ease, background-size 0.5s var(--ease);

        &:hover,
        &:focus-visible {
            color: var(--accent-text);
            background-size: 100% 2px, 100% 1px;
        }
    }

    .copy-btn {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        height: 36px;
        padding: 0 12px;
        border: 1px solid var(--line);
        border-radius: 999px;
        color: var(--fg-muted);
        transition: color 0.25s ease, border-color 0.25s ease, background 0.25s ease;

        svg {
            width: 14px;
            height: 14px;
        }

        &:hover,
        &:focus-visible {
            color: var(--fg);
            border-color: var(--line-strong);
            background: var(--bg-hover);
        }
    }
}

.cta {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    width: max-content;
    height: 48px;
    padding: 0 22px;
    border-radius: 999px;
    background: var(--fg);
    color: var(--bg);
    font-weight: 600;
    transition: transform 0.3s var(--ease), box-shadow 0.3s ease, background 0.25s ease;

    svg {
        width: 16px;
        height: 16px;
        transition: transform 0.3s var(--ease);
    }

    &:hover,
    &:focus-visible {
        transform: translateY(-2px);
        box-shadow: 0 14px 30px -12px var(--glow), var(--shadow);
        background: var(--accent);
        color: var(--accent-ink);

        svg {
            transform: translateX(4px);
        }
    }

    &:active {
        transform: translateY(0) scale(0.97);
    }
}

.contact-elsewhere {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-top: 12px;

    ul {
        display: flex;
        flex-wrap: wrap;
        gap: 20px;
        font-size: 15px;
    }
}
</style>
