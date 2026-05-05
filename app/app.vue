<!-- app/app.vue -->
<template>
  <UApp>
    <UColorModeSwitch class="absolute top-4 right-4 z-50 shadow-2xl" />
    <div
      class="font-primary h-svh text-left text-[#2c3e50] [-webkit-font-smoothing:antialiased] [-moz-osx-font-smoothing:grayscale] dark:text-[#f8f8f8]"
    >
      <NuxtPage />
    </div>
  </UApp>
</template>

<script setup lang="ts">
const colorMode = useColorMode();

defineShortcuts({
  shift_z: () => {
    colorMode.preference = colorMode.value === "dark" ? "light" : "dark";
  },
});

useHead({
  link: [
    { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
    { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
  ],
});
</script>
