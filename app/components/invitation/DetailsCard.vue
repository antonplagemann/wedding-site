<template>
  <div class="bg-default p-4 sm:px-6">
    <div class="flex items-center gap-2">
      <UIcon :name="icon" class="size-5" />
      <h3>{{ title }}</h3>
    </div>
    <USeparator class="mt-1 mb-5" :ui="{ border: 'border-neutral-500' }" />
    <div class="space-y-3">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
const { icon, title } = defineProps<{
  icon: string;
  title: string;
}>();
</script>
