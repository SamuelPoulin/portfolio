<template>
    <div class="flex h-24 w-full items-center justify-between text-xl">
        <NuxtLink href="/" class="font-bold">SP</NuxtLink>
        <div class="hidden items-center gap-2.5 select-none lg:flex">
            <div class="flex items-center text-3xl">
                {{ result?.HeaderAlert?.emojiLeft }}
            </div>
            <div>{{ result?.HeaderAlert?.alert }}</div>
            <div class="flex items-center text-3xl">
                {{ result?.HeaderAlert?.emojiRight }}
            </div>
        </div>
        <div class="flex gap-2.5 sm:gap-6 lg:gap-12 [&>a]:underline">
            <NuxtLink to="#projects">projects</NuxtLink>
            <NuxtLink to="#about">about</NuxtLink>
            <NuxtLink to="#skills">skills</NuxtLink>
        </div>
        <div class="flex items-center gap-2.5 sm:gap-6">
            <NuxtLink
                class="hidden underline sm:inline"
                href="mailto:samuel-poulin@outlook.com"
                >contact me</NuxtLink
            >
            <ColorModeToggle />
        </div>
    </div>
</template>

<script lang="ts" setup>
const { data: result } = await useAsyncGql({
    operation: "headerAlert",
});
</script>
