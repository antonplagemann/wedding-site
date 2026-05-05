<template>
  <section id="form" class="mx-auto max-w-2xl space-y-4">
    <div class="space-y-2 text-center">
      <h2 class="text-3xl font-bold">
        Wir freuen uns auf {{ plural.possessive() }} Zusage!
      </h2>
      <p>
        Bitte {{ plural.verb({ singular: "gib", plural: "gebt" }) }} uns bis zum
        {{ weddingConfig.rsvp.deadline }} Bescheid, ob
        {{ plural.pronoun() }}
        dabei sein
        {{ plural.verb({ singular: "kannst", plural: "könnt" }) }}.
      </p>
    </div>

    <UCard>
      <div class="w-full space-y-4">
        <UAlert
          color="info"
          variant="soft"
          :description="`Noch unsicher? Die Anmeldung kann bis zum ${weddingConfig.rsvp.deadline} jederzeit hier bearbeitet werden.`"
          class="w-full"
        />

        <UAlert color="info" variant="soft" class="w-full">
          <template #description>
            Etwas funktioniert nicht oder es sind noch Fragen offen?<br />
            {{
              plural.capitalize(
                plural.verb({ singular: "Melde", plural: "Meldet" }),
              )
            }}
            {{ plural.pronoun({ singular: "dich", plural: "euch" }) }} gern
            unter
            <a
              :href="`mailto:${contactEmail}`"
              class="hover:text-primary underline"
              >{{ contactEmail }}</a
            >
            oder via
            <a
              :href="`tel:${contactPhone}`"
              class="hover:text-primary underline"
              >{{ contactPhoneDisplay ?? contactPhone }}</a
            >
            (<a
              :href="`https://signal.me/#p/${contactPhone}`"
              target="_blank"
              rel="noopener noreferrer"
              class="hover:text-primary underline"
              >Signal</a
            >/<a
              :href="`https://wa.me/${contactPhone}`"
              target="_blank"
              rel="noopener noreferrer"
              class="hover:text-primary underline"
              >WhatsApp</a
            >).
          </template>
        </UAlert>

        <FormsResponse
          v-model="rsvpForm"
          :guest-count="guestNames.length"
          @submit.prevent="submitRSVP"
        />

        <div class="flex gap-2">
          <UButton
            type="submit"
            :loading="rsvpLoading"
            form="response-form"
            class="w-full justify-center"
          >
            {{ hasExistingRSVP ? "Speichern" : "Absenden" }}
          </UButton>

          <UButton
            v-if="hasExistingRSVP"
            variant="soft"
            class="w-full justify-center"
            @click="loadExistingRSVP"
          >
            Zurücksetzen
          </UButton>
        </div>
      </div>
    </UCard>
  </section>
</template>

<script setup lang="ts">
import { FetchError } from "ofetch";
import JSConfetti from "js-confetti";
import { weddingConfig } from "~/wedding.config";

interface GuestDetail {
  name: string;
  zusage: "Ja" | "Nein" | "Sonstige";
  essenswuensche: string[];
}

interface ExistingRsvp {
  guest_details: string; // JSON string
  anmerkungen?: string;
  datenschutz: boolean;
}

const {
  code,
  guestNames,
  existingRsvp,
  contactEmail,
  contactPhone,
  contactPhoneDisplay,
} = defineProps<{
  code: string;
  guestNames: string[];
  existingRsvp: ExistingRsvp | null;
  contactEmail: string;
  contactPhone: string;
  contactPhoneDisplay?: string;
}>();

const emit = defineEmits<{
  "update:existingRsvp": [value: ExistingRsvp];
}>();

const toast = useToast();
const plural = usePlural(computed(() => guestNames.length));

// Initialize confetti once
let jsConfetti: JSConfetti | null = null;
onMounted(() => {
  jsConfetti = new JSConfetti();
});

// RSVP state
const hasExistingRSVP = computed(() => Boolean(existingRsvp));
const rsvpForm = ref<{
  guest_details: GuestDetail[];
  anmerkungen: string;
  datenschutz: boolean;
}>({
  guest_details: guestNames.map((name) => ({
    name,
    zusage: "Ja" as const,
    essenswuensche: [],
  })),
  anmerkungen: "",
  datenschutz: false,
});
const rsvpLoading = ref(false);

const response = computed(() => {
  if (rsvpForm.value.guest_details.every((d) => d.zusage === "Ja")) {
    return `Wir freuen uns sehr, dass ${plural.pronoun()} diesen besonderen Tag mit uns feiern ${plural.verb({ singular: "wirst", plural: "werdet" })}.`;
  } else if (rsvpForm.value.guest_details.every((d) => d.zusage === "Nein")) {
    return `Schade, dass ${plural.pronoun()} nicht dabei sein ${plural.verb({ singular: "kannst", plural: "könnt" })}. Wir werden ${plural.pronoun({ singular: "dich", plural: "euch" })} vermissen!`;
  } else if (rsvpForm.value.guest_details.some((d) => d.zusage === "Nein")) {
    return `Schade, dass nicht alle dabei sein können. Wir werden ${plural.pronoun({ singular: "dich", plural: "euch" })} vermissen!`;
  } else {
    return `Wir melden uns bei ${plural.pronoun({ singular: "dir", plural: "euch" })} sollte es noch Fragen geben.`;
  }
});

// Load existing RSVP if available
const loadExistingRSVP = () => {
  if (existingRsvp) {
    try {
      const parsedDetails: GuestDetail[] = JSON.parse(
        existingRsvp.guest_details,
      );

      // Match existing details with current guests by name
      rsvpForm.value.guest_details = guestNames.map((name) => {
        const existing = parsedDetails.find((d) => d.name === name);
        return existing || { name, zusage: "Ja" as const, essenswuensche: [] };
      });

      rsvpForm.value.anmerkungen = existingRsvp.anmerkungen || "";
      rsvpForm.value.datenschutz = existingRsvp.datenschutz;
    } catch {
      // Reset to default on parse error
      rsvpForm.value.guest_details = guestNames.map((name) => ({
        name,
        zusage: "Ja" as const,
        essenswuensche: [],
      }));
      rsvpForm.value.anmerkungen = "";
      rsvpForm.value.datenschutz = false;
    }
  }
};

// Load existing RSVP on mount
if (hasExistingRSVP.value) {
  loadExistingRSVP();
}

// Submit RSVP
const submitRSVP = async () => {
  // Validate datenschutz checkbox
  if (!rsvpForm.value.datenschutz) {
    toast.add({
      icon: "i-lucide-alert-circle",
      title: "Datenschutzeinwilligung erforderlich",
      description: "Die Checkbox haben wir ja nicht zum Spaß eingebaut 😉",
      color: "error",
    });
    return;
  }

  rsvpLoading.value = true;

  try {
    const method = hasExistingRSVP.value ? "PUT" : "POST";
    const result = await $fetch(`/api/invitation/${code}/rsvp`, {
      method,
      body: {
        guest_details: rsvpForm.value.guest_details,
        anmerkungen: rsvpForm.value.anmerkungen,
        datenschutz: rsvpForm.value.datenschutz,
      },
    });

    // Show success toast
    toast.add({
      icon: "i-lucide-check-circle",
      title: `Vielen Dank für ${plural.possessive()} Rückmeldung!`,
      description: response.value,
      color: "success",
    });

    // Trigger confetti if not all answers are "Nein"
    const hasPositiveResponse = rsvpForm.value.guest_details.some(
      (d) => d.zusage !== "Nein",
    );
    if (hasPositiveResponse && jsConfetti) {
      jsConfetti.addConfetti({
        confettiColors: ["#2f6076", "#e53e13", "#ed970f", "#edbaa9"],
        confettiNumber: 500,
      });
    }

    // Emit the updated RSVP - this ensures hasExistingRSVP becomes true
    if (result.rsvp) {
      emit("update:existingRsvp", result.rsvp);
    }
  } catch (error) {
    let errorMessage = "Ein Fehler ist aufgetreten. Bitte versuche es erneut.";
    if (error instanceof FetchError) {
      errorMessage += ` (${error.response?._data?.message || error.message})`;
    }
    toast.add({
      icon: "i-lucide-alert-circle",
      title: "Fehler",
      description: errorMessage,
      color: "error",
    });
  } finally {
    rsvpLoading.value = false;
  }
};
</script>
