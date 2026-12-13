<template>
    <div
        class="mx-1.5 flex w-[120px] shrink-0 flex-col items-center gap-2 rounded-xl border border-black/5 bg-neutral-100 dark:border-white/10 dark:bg-neutral-900 p-3 md:mx-2 md:w-[140px] md:gap-3 md:p-4 lg:w-[160px] lg:p-5"
    >
        <div class="flex size-8 items-center justify-center md:size-9 lg:size-10">
            <NuxtImg
                class="max-h-full max-w-full object-contain"
                :src="skill.logo?.url ?? undefined"
                :alt="skill.logo?.alt"
                format="webp"
                width="40"
                height="40"
                fit="inside"
                loading="lazy"
            />
        </div>
        <div class="text-center">
            <div
                class="mb-1 font-semibold text-[13px] text-black/90 dark:text-white/90 md:text-[14px] lg:text-[15px]"
            >
                {{ skill.name }}
            </div>
            <div class="text-[11px] text-black/70 dark:text-white/60 md:text-[12px]">
                {{ skill.experience }}
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import type { SkillsQuery } from "#gql";

defineProps<{
    skill: NonNullable<SkillsQuery["Skills"]>["docs"][number];
}>();
</script>
