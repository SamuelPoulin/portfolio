<template>
    <div
        class="flex flex-col-reverse items-center justify-between gap-5 py-12 text-lg md:h-24 md:flex-row md:py-0"
    >
        <div class="flex gap-2.5 select-none">
            <div>Made with</div>
            <div class="animate-pulse-custom">💖</div>
            <div>in Montreal</div>
        </div>
        <div class="flex items-center border-b-2 border-black">
            <button v-on:click="scrollToTop">back to top</button>
            <Icon name="uil:arrow-up" size="24" />
        </div>
        <div class="select-none font-semibold">
            © {{ currentYear }} Samuel Poulin
        </div>
    </div>
</template>

<script setup lang="ts">
const scrollToTop = () => {
    window.scrollTo(0, 0);
};

const currentYear = new Date().getFullYear();
</script>
