<template>
    <div
        v-if="data?.Projects"
        class="flex flex-col gap-2.5 pt-[30px] md:pt-0 2xl:pt-[80px]"
    >
        <a id="projects" />
        <SectionTitle># previous work</SectionTitle>
        <div class="flex gap-[50px] pb-[25px] overflow-x-scroll">
            <div
                v-for="project of data?.Projects?.docs"
                :key="project.id"
                class="flex w-[300px] shrink-0 flex-col gap-2.5 text-[20px]"
            >
                <NuxtImg
                    v-if="project?.picture?.url"
                    class="rounded-[10px]"
                    :src="project.picture.url"
                    :alt="project.picture.alt"
                    format="webp"
                />
                <div class="flex h-[250px] flex-col gap-[15px] leading-6">
                    <h3 class="font-medium text-[32px]/normal">
                        {{ project.name }}
                    </h3>
                    <div>
                        {{ project.description }}
                    </div>
                    <div>
                        <span>Built with </span>
                        <span>
                            {{
                                project?.skills
                                    ?.map((skill: any) => skill.name)
                                    ?.join(", ")
                            }}.
                        </span>
                    </div>
                </div>
                <div class="flex gap-5 [&>a]:underline">
                    <NuxtLink
                        v-if="project.url"
                        :href="project.url"
                        target="_blank"
                        >Visit</NuxtLink
                    >
                    <NuxtLink
                        v-if="project.githubUrl"
                        :href="project.githubUrl"
                        target="_blank"
                        >GitHub</NuxtLink
                    >
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
const { data } = await useAsyncGql({
    operation: "projects",
});
</script>
