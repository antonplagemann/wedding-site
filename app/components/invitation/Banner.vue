<template>
  <div
    class="absolute -z-5 h-50 w-full bg-cover bg-center brightness-95 dark:brightness-60"
    :style="{ backgroundImage: `url('${bg}')` }"
  />
  <div class="flex h-50 w-full items-center justify-center">
    <div
      class="@container flex w-full max-w-(--ui-container) justify-center px-8 sm:px-10 lg:px-25"
    >
      <h1
        class="text-primary dark:text-primary-800 text-center text-3xl font-light tracking-[0.2em] text-shadow-[#f2f2f2] text-shadow-lg sm:text-[6.3cqw] sm:whitespace-nowrap dark:text-shadow-[#999999]"
      >
        <span class="-me-[0.2em]">HERZLICHE EINLADUNG</span>
      </h1>
    </div>
  </div>
  <div class="bg-primary-100 dark:bg-primary-950 flex w-full justify-center">
    <div
      class="flex w-full max-w-(--ui-container) flex-col items-center gap-8 px-8 py-12 sm:gap-16 sm:px-10 sm:py-16 lg:flex-row lg:px-25 lg:py-16"
    >
      <div class="grow basis-0">
        <h2
          class="text-default text-xl font-bold tracking-tight text-pretty whitespace-pre-line sm:text-2xl lg:text-3xl"
        >
          {{ invitation.invitation_greeting }}
        </h2>
        <div class="mt-6 text-pretty whitespace-pre-line">
          <p class="text-default text-base whitespace-pre-line sm:text-lg">
            {{
              invitation.invitation_text ||
              "Herzliche Einladung zu unserer Hochzeit"
            }}
          </p>
          <p
            class="font-parisienne dark:text-primary-400 text-primary mt-6 text-3xl"
          >
            {{ weddingConfig.couple.names }}
          </p>
        </div>
        <!--v-if-->
        <div class="mt-8 flex flex-wrap gap-x-6 gap-y-3">
          <UButton to="#form"> Zur Rückmeldung </UButton>
          <UButton variant="outline" to="#details"> Zu den Details </UButton>
        </div>
      </div>
      <div>
        <img
          :src="`/${image}`"
          alt="Hochzeitseinladung"
          class="h-150 max-h-150 object-contain brightness-90 saturate-110"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import bg from "~/assets/background.jpg";
import { weddingConfig } from "~/wedding.config";

interface Invitation {
  invitation_greeting: string;
  invitation_text?: string;
  guest_names?: string[];
}

const { invitation } = defineProps<{
  invitation: Invitation;
  image: string;
}>();
</script>
