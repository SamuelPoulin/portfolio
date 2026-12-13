<template>
    <div class="flex flex-col px-[15px] sm:px-[50px]">
        <header>
            <slot name="header">
                <AppHeader />
            </slot>
        </header>
        <main>
            <slot />
        </main>
        <footer>
            <slot name="footer">
                <AppFooter />
            </slot>
        </footer>
    </div>
</template>

