<template>
    <header class="section-head">
        <span class="section-index">{{ index }}</span>
        <h2 class="section-title">{{ title }}</h2>
    </header>
</template>

<script setup lang="ts">
defineProps<{ index: string; title: string }>()
</script>
