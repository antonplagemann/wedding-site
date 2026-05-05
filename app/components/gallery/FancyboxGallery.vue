<template>
  <div ref="container">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { Fancybox } from "@fancyapps/ui/dist/fancybox/";
import "@fancyapps/ui/dist/fancybox/fancybox.css";

const { options } = defineProps<{
  options?: Record<string, unknown>;
}>();

const container = ref<HTMLDivElement>();

onMounted(() => {
  if (!container.value) return;
  Fancybox.bind(container.value, "[data-fancybox]", {
    ...options,
  });
});

onUnmounted(() => {
  if (!container.value) return;
  Fancybox.unbind(container.value);
  Fancybox.close();
});
</script>
