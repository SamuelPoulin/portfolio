<template>
    <div class="flex flex-col gap-2.5 pt-[100px]">
        <a id="about" />
        <SectionTitle> # about me </SectionTitle>
        <div
            class="flex flex-col gap-[25px] md:gap-[50px] lg:flex-row lg:gap-[150px] lg:pr-[150px]"
        >
            <NuxtImg
                v-if="data?.AboutMe?.picture?.url"
                class="w-[350px] min-w-[350px] rounded-[10px] object-cover max-sm:w-full"
                :src="data?.AboutMe?.picture?.url"
                :alt="data?.AboutMe?.picture?.alt"
                format="webp"
            />
            <div
                class="flex flex-col gap-[25px] select-none text-[20px] md:gap-[50px] md:text-[40px]"
            >
                <div class="font-medium">
                    {{ data?.AboutMe?.opener }}
                </div>
                <div class="leading-6 md:leading-[50px]">
                    {{ data?.AboutMe?.description }}
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
const { data } = await useAsyncGql({
    operation: "aboutMe",
});
</script>
