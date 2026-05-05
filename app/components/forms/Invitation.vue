<template>
  <form id="invitation-form" class="space-y-4">
    <UFormField
      label="Titel"
      required
      description="Interner Name zur Identifikation (nicht sichtbar für Gäste)"
    >
      <UInput
        v-model="form.internal_title"
        placeholder="z.B. Familie Schmidt"
      />
    </UFormField>

    <UFormField
      label="Gästenamen"
      required
      description="Sichtbar auf der Einladung. Enter zum Hinzufügen"
    >
      <UInputTags v-model="form.guest_names" />
    </UFormField>

    <UFormField
      label="Anrede"
      required
      description="Persönliche Begrüßung auf der Einladungsseite"
    >
      <UTextarea
        v-model="form.invitation_greeting"
        placeholder="z.B. Liebe Familie Schmidt"
        :rows="1"
        autoresize
      />
    </UFormField>

    <UFormField
      label="Einladungstext"
      required
      description="Personalisierter Text unterhalb der Anrede auf der Einladungsseite"
    >
      <UTextarea v-model="form.invitation_text" :rows="4" autoresize />
    </UFormField>
  </form>
</template>

<script setup lang="ts">
interface InvitationFormData {
  internal_title: string;
  invitation_greeting: string;
  invitation_text: string;
  guest_names: string[];
}

const form = defineModel<InvitationFormData>({ required: true });
</script>
