<template>
  <div class="relative flex min-h-screen w-full min-w-0 flex-col items-center">
    <div
      class="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat brightness-95 dark:brightness-60"
      :style="{ backgroundImage: `url('${bg}')` }"
    />
    <div v-if="pending" class="flex min-h-[50vh] items-center justify-center">
      <div class="text-center">
        <UIcon
          name="i-lucide-loader-2"
          class="mx-auto mb-4 h-8 w-8 animate-spin"
        />
        <p>Lädt...</p>
      </div>
    </div>

    <div
      v-else-if="errorMessage"
      class="bg-default flex min-h-screen w-full max-w-2xl items-center justify-center p-8"
    >
      <div>
        <UAlert
          color="error"
          variant="soft"
          title="Fehler"
          :description="errorMessage"
        />
        <UButton class="mt-4" to="/" variant="soft">
          Zurück zur Startseite
        </UButton>
      </div>
    </div>

    <template v-else-if="invitation && staticData">
      <InvitationBanner
        :invitation="invitation.invitation"
        :image="staticData.imageBanner"
      />
      <div
        class="flex w-full max-w-(--ui-container) flex-col items-center space-y-16 px-8 py-12 sm:px-10 lg:px-25"
      >
        <InvitationDetails
          :guest-count="invitation.invitation.guest_names.length"
        />
        <InvitationRoundImage :image="ringhands" />
        <InvitationResponse
          :existing-rsvp="rsvp"
          :code="code"
          :guest-names="invitation.invitation.guest_names"
          :contact-email="staticData.email"
          :contact-phone="staticData.phoneNumber"
          :contact-phone-display="staticData?.phoneNumberDisplay"
          @update:existing-rsvp="handleRsvpUpdate"
        />

        <InvitationContribution
          :code="code"
          :guest-count="invitation.invitation.guest_names.length"
        />
        <InvitationRoundImage :image="snowhands" />
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import bg from "~/assets/background.jpg";
import ringhands from "~/assets/ringhands.jpg";
import snowhands from "~/assets/snowhands.jpg";

const route = useRoute();
const code = route.params.code as string;

// Fetch invitation data
const {
  data: invitation,
  pending,
  error,
} = await useFetch(`/api/invitation/${code}`);

// Fetch static data (phone number, background image, etc.)
const { data: staticData } = await useFetch(
  `/api/invitation/${code}/static-data`,
);

const errorMessage = computed(() => {
  if (error.value) {
    return error.value.statusCode === 404
      ? "Einladung nicht gefunden"
      : "Ein Fehler ist aufgetreten";
  }
  return null;
});

// Create reactive state for invitation that can be updated
const rsvp = ref(invitation.value?.rsvp ?? null);

// Handle RSVP update
const handleRsvpUpdate = (newRsvp: any) => {
  rsvp.value = newRsvp;
};
</script>
