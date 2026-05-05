<template>
  <form id="response-form" class="space-y-4">
    <!-- Guest Response Cards -->
    <div
      class="grid gap-4"
      :class="{
        'grid-cols-1 md:grid-cols-2': form.guest_details.length > 1,
        'lg:grid-cols-3': form.guest_details.length > 2,
      }"
    >
      <div
        v-for="(guest, idx) in form.guest_details"
        :key="idx"
        :class="[
          'space-y-2',
          form.guest_details.length > 1
            ? 'border border-gray-200 p-4 dark:border-gray-700'
            : '',
        ]"
      >
        <h3 v-if="form.guest_details.length > 1" class="font-semibold">
          {{ guest.name }}
        </h3>

        <UFormField label="Zusage" required>
          <USelect
            v-model="guest.zusage"
            :items="zusageOptions"
            value-key="value"
            required
          />
        </UFormField>

        <UFormField v-if="guest.zusage !== 'Nein'" label="Essenswünsche">
          <UCheckboxGroup
            v-model="guest.essenswuensche"
            :items="essenswuenscheOptions"
          />
        </UFormField>
      </div>
    </div>

    <!-- Shared Fields -->
    <UFormField
      label="Sonstige Anmerkungen"
      description="Weitere Hinweise oder Wünsche"
      class="w-full"
      :required="
        form.guest_details.some((guest) => guest.zusage === 'Sonstige')
      "
    >
      <UTextarea
        v-model="form.anmerkungen"
        :rows="3"
        autoresize
        :required="
          form.guest_details.some((guest) => guest.zusage === 'Sonstige')
        "
      />
    </UFormField>

    <UFormField required class="w-full">
      <UCheckbox
        v-model="form.datenschutz"
        required
        :label="`Ich stimme zu, dass ${plural.possessive({ singular: 'meine', plural: 'unsere' })} Daten von ${weddingConfig.couple.namesLegal} und mit der Unterstützung beauftragten Personen zum Zweck der Veranstaltungsplanung gespeichert und verarbeitet werden 😉`"
      />
    </UFormField>
  </form>
</template>

<script setup lang="ts">
import { weddingConfig } from "~/wedding.config";
interface GuestDetail {
  name: string;
  zusage: "Ja" | "Nein" | "Sonstige";
  essenswuensche: string[];
}

interface ResponseFormData {
  guest_details: GuestDetail[];
  anmerkungen: string;
  datenschutz: boolean;
}

const { guestCount = 1 } = defineProps<{
  guestCount?: number;
}>();

const plural = usePlural(guestCount);
const form = defineModel<ResponseFormData>({ required: true });

const zusageOptions = [
  { value: "Ja", label: "Ja" },
  { value: "Nein", label: "Nein" },
  { value: "Sonstige", label: "Sonstige" },
];

const essenswuenscheOptions = [
  { value: "Glutenfrei", label: "Glutenfrei" },
  { value: "Laktosefrei", label: "Laktosefrei" },
  { value: "Vegan", label: "Vegan" },
  { value: "Vegetarisch", label: "Vegetarisch" },
  { value: "Sonstige", label: "Sonstige" },
];
</script>
