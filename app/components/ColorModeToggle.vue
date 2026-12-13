<template>
    <ClientOnly>
        <button
            class="flex items-center"
            :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
            @click="colorMode.preference = isDark ? 'light' : 'dark'"
        >
            <Icon :name="isDark ? 'uil:sun' : 'uil:moon'" size="24" />
        </button>
        <template #fallback>
            <div class="size-6" />
        </template>
    </ClientOnly>
</template>

<script setup lang="ts">
const colorMode = useColorMode();
const isDark = computed(() => colorMode.value === "dark");
</script>
