<template>
  <div class="flex justify-center gap-4">
    <svg
      :width="width"
      :viewBox="`0 0 ${width} ${height}`"
      class="h-auto max-w-full"
    >
      <defs>
        <mask id="round-mask">
          <rect :width="width" :height="height" fill="white" />
          <image
            :href="mask"
            :width="width"
            :height="height"
            class="invert-100"
          />
        </mask>
      </defs>
      <image
        :href="image"
        :width="width"
        :height="height - 5 /* slight adjustment to prevent overflow */"
        mask="url(#round-mask)"
        class="opacity-90 brightness-115 contrast-75 saturate-120"
        preserveAspectRatio="xMidYMid slice"
      />
    </svg>
  </div>
</template>

<script setup lang="ts">
import mask from "~/assets/mask_round_image.svg";

const { image } = defineProps<{ image: string }>();

const width = 500;
const height = 355;
</script>
