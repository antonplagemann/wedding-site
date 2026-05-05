<template>
  <form id="contribution-form" class="space-y-4">
    <UFormField
      label="Art des Beitrags"
      description="z.B. Rede, Lied, Sketch"
      required
    >
      <UInput v-model="form.art_beitrag" />
    </UFormField>

    <UFormField
      label="Ungefähre Dauer"
      description="z.B. 5 Minuten, 10 Minuten"
      required
    >
      <UInput v-model="form.dauer" />
    </UFormField>

    <UFormField
      label="Details"
      :description="`Alles was ${plural.pronoun()} uns sonst noch mitteilen ${plural.verb({ singular: 'möchtest', plural: 'möchtet' })}`"
    >
      <UTextarea v-model="form.sonstiges" :rows="3" autoresize />
    </UFormField>
  </form>
</template>

<script setup lang="ts">
interface ContributionFormData {
  art_beitrag: string;
  dauer: string;
  sonstiges: string;
}

const { guestCount = 1 } = defineProps<{
  guestCount?: number;
}>();

const plural = usePlural(guestCount);
const form = defineModel<ContributionFormData>({ required: true });
</script>
