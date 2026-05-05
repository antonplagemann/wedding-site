<template>
  <section id="content" class="mx-auto max-w-2xl space-y-4">
    <div class="space-y-2 text-center">
      <h2 class="text-3xl font-bold">Beitrag zur Hochzeit</h2>
      <p>
        {{ plural.capitalize(plural.pronoun()) }}
        {{ plural.verb({ singular: "hast", plural: "habt" }) }} eine Idee für
        ein Spiel, einen Vortrag oder etwas anderes?
        {{
          plural.capitalize(plural.verb({ singular: "lass", plural: "lasst" }))
        }}
        es uns gerne wissen über das folgende Formular!
      </p>
    </div>

    <!-- Existing Contributions -->
    <div v-if="existingContributions.length > 0" class="space-y-2">
      <h3 class="text-center text-xl font-semibold">
        {{ plural.capitalize(plural.possessive()) }} eingereichten Beiträge
      </h3>
      <UCard
        v-for="contribution in existingContributions"
        :key="contribution.id"
      >
        <div class="space-y-3">
          <div class="flex items-start justify-between">
            <div class="flex-1 space-y-2">
              <div>
                <span class="text-sm font-medium text-gray-500"
                  >Art des Beitrags:</span
                >
                <p class="text-base">{{ contribution.art_beitrag }}</p>
              </div>
              <div>
                <span class="text-sm font-medium text-gray-500">Dauer:</span>
                <p class="text-base">{{ contribution.dauer }}</p>
              </div>
              <div v-if="contribution.sonstiges">
                <span class="text-sm font-medium text-gray-500"
                  >Sonstiges:</span
                >
                <p class="text-base">{{ contribution.sonstiges }}</p>
              </div>
              <div>
                <span class="text-sm text-gray-400"
                  >Eingereicht am:
                  {{ formatDate(contribution.created_at) }}</span
                >
              </div>
            </div>
            <div class="flex gap-2">
              <UButton
                color="primary"
                variant="ghost"
                size="lg"
                icon="i-lucide-pencil"
                @click="startEditContribution(contribution)"
              />
              <UButton
                color="error"
                variant="ghost"
                size="lg"
                icon="i-lucide-trash-2"
                :loading="deletingId === contribution.id"
                @click="deleteContribution(contribution.id)"
              />
            </div>
          </div>
        </div>
      </UCard>
    </div>

    <!-- Contribution Form -->
    <UCard>
      <div class="w-full space-y-4">
        <h3 v-if="editingContribution" class="text-lg font-semibold">
          Beitrag bearbeiten
        </h3>
        <h3 v-else class="text-lg font-semibold">Neuer Beitrag</h3>

        <FormsContribution
          v-model="contributionForm"
          :guest-count="guestCount"
        />

        <div class="flex gap-2">
          <UButton
            v-if="editingContribution"
            color="neutral"
            variant="outline"
            class="flex-1 justify-center"
            @click="cancelEdit"
          >
            Abbrechen
          </UButton>
          <UButton
            type="submit"
            :loading="contributionLoading"
            class="flex-1 justify-center"
            @click="submitContribution"
          >
            {{ editingContribution ? "Aktualisieren" : "Beitrag einreichen" }}
          </UButton>
        </div>
      </div>
    </UCard>
  </section>
</template>

<script setup lang="ts">
import { FetchError } from "ofetch";

interface ContentContribution {
  id: number;
  invite_code: string;
  art_beitrag: string;
  dauer: string;
  sonstiges: string;
  created_at: string;
}

const { code, guestCount = 1 } = defineProps<{
  code: string;
  guestCount?: number;
}>();

const toast = useToast();
const plural = usePlural(guestCount);

// Content contribution state
const contributionForm = ref({
  art_beitrag: "",
  dauer: "",
  sonstiges: "",
});
const contributionLoading = ref(false);

// Existing contributions
const existingContributions = ref<ContentContribution[]>([]);
const editingContribution = ref<ContentContribution | null>(null);
const deletingId = ref<number | null>(null);

// Fetch existing contributions
const fetchContributions = async () => {
  try {
    const response = await $fetch<{ contributions: ContentContribution[] }>(
      `/api/invitation/${code}/content`,
    );
    existingContributions.value = response.contributions;
  } catch {
    // Silently fail - contributions are optional
  }
};

// Format date helper
const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

// Start editing a contribution
const startEditContribution = (contribution: ContentContribution) => {
  editingContribution.value = contribution;
  contributionForm.value = {
    art_beitrag: contribution.art_beitrag,
    dauer: contribution.dauer,
    sonstiges: contribution.sonstiges,
  };

  // Scroll to form
  const formElement = document.querySelector(
    "#content .space-y-4 > :last-child",
  );
  if (formElement) {
    formElement.scrollIntoView({ behavior: "smooth", block: "center" });
  }
};

// Cancel editing
const cancelEdit = () => {
  editingContribution.value = null;
  contributionForm.value = {
    art_beitrag: "",
    dauer: "",
    sonstiges: "",
  };
};

// Delete contribution
const deleteContribution = async (id: number) => {
  const confirmed = await useConfirmModal({
    title: "Beitrag löschen",
    body: `${plural.capitalize(
      plural.verb({ singular: "Möchtest", plural: "Möchtet" }),
    )} ${plural.pronoun()} diesen Beitrag wirklich löschen? Diese Aktion kann nicht rückgängig gemacht werden.`,
    confirmBtn: "Löschen",
    cancelBtn: "Abbrechen",
    danger: true,
  });

  if (!confirmed) {
    return;
  }

  deletingId.value = id;

  try {
    await $fetch(`/api/invitation/${code}/content/${id}`, {
      method: "DELETE",
    });

    // Refresh the list
    await fetchContributions();

    // Clear form if editing this contribution
    if (editingContribution.value?.id === id) {
      cancelEdit();
    }

    toast.add({
      icon: "i-lucide-check-circle",
      title: "Beitrag gelöscht",
      description: "Der Beitrag wurde erfolgreich gelöscht.",
      color: "success",
    });
  } catch (error) {
    let errorMessage = "Ein Fehler ist aufgetreten. Bitte versuche es erneut.";
    if (error instanceof FetchError) {
      errorMessage = `Fehler beim Löschen: ${error.response?._data?.message || error.message}`;
    }
    toast.add({
      icon: "i-lucide-alert-circle",
      title: "Fehler",
      description: errorMessage,
      color: "error",
    });
  } finally {
    deletingId.value = null;
  }
};

// Submit content contribution
const submitContribution = async () => {
  if (!contributionForm.value.art_beitrag || !contributionForm.value.dauer) {
    toast.add({
      icon: "i-lucide-alert-circle",
      title: "Fehler",
      description: "Bitte fülle alle Pflichtfelder aus.",
      color: "error",
    });
    return;
  }

  contributionLoading.value = true;

  try {
    const isEditing = Boolean(editingContribution.value);

    await (isEditing && editingContribution.value
      ? $fetch(
          `/api/invitation/${code}/content/${editingContribution.value.id}`,
          {
            method: "PUT",
            body: contributionForm.value,
          },
        )
      : $fetch(`/api/invitation/${code}/content`, {
          method: "POST",
          body: contributionForm.value,
        }));

    // Show success toast
    toast.add({
      icon: "i-lucide-check-circle",
      title: isEditing
        ? "Beitrag erfolgreich aktualisiert!"
        : `Vielen Dank für ${plural.possessive({ singular: "deinen", plural: "euren" })} Beitrag!`,
      description: isEditing
        ? `${plural.capitalize(plural.possessive())} Beitrag wurde erfolgreich aktualisiert.`
        : `Wir melden uns demnächst bei ${plural.pronoun({ singular: "dir", plural: "euch" })}.`,
      color: "success",
    });

    // Reset form
    contributionForm.value = {
      art_beitrag: "",
      dauer: "",
      sonstiges: "",
    };
    editingContribution.value = null;

    // Refresh the list
    await fetchContributions();
  } catch (error) {
    let errorMessage = "Ein Fehler ist aufgetreten. Bitte versuche es erneut.";
    if (error instanceof FetchError) {
      errorMessage = `Ein Fehler ist aufgetreten: ${error.response?._data?.message || error.message}`;
    }
    toast.add({
      icon: "i-lucide-alert-circle",
      title: "Fehler",
      description: errorMessage,
      color: "error",
    });
  } finally {
    contributionLoading.value = false;
  }
};

// Load contributions on mount
onMounted(fetchContributions);
</script>
