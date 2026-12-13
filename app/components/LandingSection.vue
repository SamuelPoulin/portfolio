<template>
    <div class="flex flex-col">
        <div class="flex min-h-[450px] flex-col md:min-h-[575px] md:flex-row">
            <div class="flex flex-1 flex-col select-none">
                <h1
                    class="whitespace-nowrap font-bold text-[35px]/[40px] sm:pt-[15px] sm:text-[46px]/[52px] md:pt-[25px] md:text-[56px]/[64px] lg:pt-[50px] lg:text-[84px]/[96px] 2xl:pt-[100px] 2xl:text-[112px]/[128px]"
                >
                    SAMUEL POULIN
                </h1>
                <div
                    class="font-medium text-[20px]/[23px] sm:text-[24px]/[28px] md:text-[30px]/[34px] 2xl:text-[40px]/[34px]"
                >
                    <p>{{ data?.LandingPageDescription?.description }}</p>
                    <p
                        class="flex items-center gap-[3px] md:gap-[5px] 2xl:gap-2.5 2xl:leading-[60px]"
                    >
                        based in
                        <button
                            class="underline tracking-tighter"
                            @click="showBagel = !showBagel"
                        >
                            {{ showBagel ? "the city of bagels" : "Montréal" }}
                        </button>
                        <MontrealLogo class="max-2xl:size-[30px] max-lg:size-5" />
                    </p>
                </div>
            </div>
            <div
                v-if="showBagel"
                class="flex min-h-0 min-w-0 flex-1 items-center justify-center"
            >
                <LazyBagelScene />
            </div>
        </div>
        <div class="flex gap-[25px] font-medium text-[20px] [&>a]:underline">
            <NuxtLink
                v-if="data?.AboutMe?.resume?.url"
                :href="data?.AboutMe?.resume?.url"
                target="_blank"
                >Resume</NuxtLink
            >
            <NuxtLink href="https://linkedin.com/in/samuel-poulin" target="_blank"
                >LinkedIn</NuxtLink
            >
            <NuxtLink href="https://github.com/samuelpoulin" target="_blank"
                >Github</NuxtLink
            >
        </div>
    </div>
</template>

<script setup lang="ts">
const { data } = await useAsyncGql({
    operation: "landingPage",
});

const showBagel = ref(false);
</script>
