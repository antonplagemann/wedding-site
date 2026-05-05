<template>
  <UContainer class="py-8">
    <div class="mb-6">
      <div class="flex flex-col gap-4">
        <div class="flex items-center justify-between">
          <UButton variant="ghost" to="/admin" icon="i-lucide-arrow-left">
            Zurück
          </UButton>
        </div>
        <div
          class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <h1 class="text-2xl font-bold sm:text-3xl">Rückmeldungen</h1>
          <div class="flex flex-wrap gap-2">
            <UButton
              variant="soft"
              icon="i-lucide-refresh-cw"
              class="flex-1 sm:flex-none"
              @click="() => refresh()"
            >
              Aktualisieren
            </UButton>
            <UButton
              variant="soft"
              icon="i-lucide-download"
              class="flex-1 sm:flex-none"
              to="/api/admin/export/responses"
              target="_blank"
            >
              Export CSV
            </UButton>
          </div>
        </div>
      </div>
    </div>

    <div v-if="pending" class="flex justify-center py-8">
      <UIcon name="i-lucide-loader-2" class="h-8 w-8 animate-spin" />
    </div>

    <div v-else-if="fetchError" class="flex justify-center py-8">
      <UAlert
        color="error"
        variant="soft"
        title="Fehler beim Laden der Rückmeldungen"
        :description="
          fetchError?.data?.message ||
          fetchError?.message ||
          'Die Rückmeldungen konnten nicht geladen werden. Bitte versuche es erneut.'
        "
      >
        <template #footer>
          <UButton variant="soft" @click="() => refresh()">
            Erneut versuchen
          </UButton>
        </template>
      </UAlert>
    </div>

    <UCard v-else>
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-gray-200 dark:border-gray-700">
              <th class="p-3 text-left text-sm">Titel</th>
              <th class="hidden p-3 text-left text-sm lg:table-cell">
                Gäste & Zusagen
              </th>
              <th class="hidden p-3 text-left text-sm xl:table-cell">
                Anmerkungen
              </th>
              <th class="hidden p-3 text-left text-sm xl:table-cell">Datum</th>
              <th class="p-3 text-right text-sm">Aktionen</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="response in responses?.responses"
              :key="response.id"
              class="border-b border-gray-200 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800"
            >
              <td class="p-3">
                <div class="flex flex-col gap-1">
                  <span v-if="response.internal_title" class="font-medium">
                    {{ response.internal_title }}
                  </span>
                  <span
                    v-else
                    class="font-medium text-gray-400 dark:text-gray-500"
                  >
                    Unbekannt
                  </span>
                  <!-- Mobile: Show guest details inline -->
                  <div class="flex flex-wrap gap-1 lg:hidden">
                    <UBadge
                      v-for="(guest, idx) in parseGuestDetails(
                        response.guest_details,
                      )"
                      :key="idx"
                      :color="
                        guest.zusage === 'Ja'
                          ? 'success'
                          : guest.zusage === 'Nein'
                            ? 'error'
                            : 'warning'
                      "
                      variant="soft"
                      size="sm"
                    >
                      {{ guest.name }}: {{ guest.zusage }}
                      <span
                        v-if="
                          guest.zusage !== 'Nein' &&
                          guest.essenswuensche.length > 0
                        "
                        class="ml-1"
                      >
                        ({{ guest.essenswuensche.join(", ") }})
                      </span>
                    </UBadge>
                  </div>
                </div>
              </td>
              <td class="hidden p-3 lg:table-cell">
                <div class="flex flex-wrap gap-1">
                  <UBadge
                    v-for="(guest, idx) in parseGuestDetails(
                      response.guest_details,
                    )"
                    :key="idx"
                    :color="
                      guest.zusage === 'Ja'
                        ? 'success'
                        : guest.zusage === 'Nein'
                          ? 'error'
                          : 'warning'
                    "
                    variant="soft"
                  >
                    {{ guest.name }}: {{ guest.zusage }}
                    <span
                      v-if="
                        guest.zusage !== 'Nein' &&
                        guest.essenswuensche.length > 0
                      "
                      class="ml-1"
                    >
                      ({{ guest.essenswuensche.join(", ") }})
                    </span>
                  </UBadge>
                </div>
              </td>
              <td class="hidden max-w-xs truncate p-3 text-sm xl:table-cell">
                {{ response.anmerkungen || "-" }}
              </td>
              <td
                class="hidden p-3 text-sm text-gray-600 xl:table-cell dark:text-gray-400"
              >
                {{ new Date(response.created_at).toLocaleDateString("de-DE") }}
              </td>
              <td class="p-3">
                <div
                  class="flex flex-col items-end gap-1 sm:flex-row sm:items-center sm:justify-end"
                >
                  <UButton
                    size="sm"
                    variant="soft"
                    icon="i-lucide-pencil"
                    @click="openEditModal(response)"
                  >
                    Bearbeiten
                  </UButton>
                  <UButton
                    size="sm"
                    variant="soft"
                    color="error"
                    icon="i-lucide-trash-2"
                    @click="openDeleteModal(response)"
                  >
                    Löschen
                  </UButton>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </UCard>

    <!-- Edit Modal -->
    <UModal v-model:open="showEditModal" title="Rückmeldung bearbeiten">
      <template #body>
        <FormsResponse v-model="editForm" />
      </template>

      <template #footer>
        <div class="flex justify-end gap-2">
          <UButton variant="ghost" @click="showEditModal = false">
            Abbrechen
          </UButton>
          <UButton :loading="editLoading" @click="saveEdit">
            Speichern
          </UButton>
        </div>
      </template>
    </UModal>
  </UContainer>
</template>

<script setup lang="ts">
interface GuestDetail {
  name: string;
  zusage: "Ja" | "Nein" | "Sonstige";
  essenswuensche: string[];
}

definePageMeta({
  middleware: "admin-auth",
});

const toast = useToast();

// Parse guest details helper
const parseGuestDetails = (jsonStr: string): GuestDetail[] => {
  try {
    return JSON.parse(jsonStr);
  } catch {
    return [];
  }
};

// Fetch responses
const {
  data: responses,
  pending,
  refresh,
  error: fetchError,
} = useFetch("/api/admin/responses");

// Edit modal state
const showEditModal = ref(false);
const editLoading = ref(false);
const editForm = ref({
  id: 0,
  guest_details: [] as GuestDetail[],
  anmerkungen: "",
  datenschutz: true,
});

const openEditModal = (response: any) => {
  editForm.value = {
    id: response.id,
    guest_details: parseGuestDetails(response.guest_details),
    anmerkungen: response.anmerkungen || "",
    datenschutz: response.datenschutz,
  };
  showEditModal.value = true;
};

const saveEdit = async () => {
  editLoading.value = true;
  try {
    await $fetch(`/api/admin/responses/${editForm.value.id}`, {
      method: "PUT",
      body: {
        guest_details: editForm.value.guest_details,
        anmerkungen: editForm.value.anmerkungen,
        datenschutz: editForm.value.datenschutz,
      },
    });

    toast.add({
      icon: "i-lucide-check-circle",
      title: "Rückmeldung gespeichert",
      description: "Die Rückmeldung wurde erfolgreich aktualisiert.",
      color: "success",
    });

    showEditModal.value = false;
    await refresh();
  } catch (error: any) {
    toast.add({
      icon: "i-lucide-alert-circle",
      title: "Fehler",
      description:
        error?.data?.message ||
        error?.message ||
        "Die Rückmeldung konnte nicht gespeichert werden.",
      color: "error",
    });
  } finally {
    editLoading.value = false;
  }
};

// Delete modal state
const deleteLoading = ref(false);

const openDeleteModal = async (response: any) => {
  const confirmed = await useConfirmModal({
    title: "Rückmeldung löschen",
    body: "Möchtest du diese Rückmeldung wirklich löschen? Diese Aktion kann nicht rückgängig gemacht werden.",
    confirmBtn: "Löschen",
    cancelBtn: "Abbrechen",
    danger: true,
  });

  if (confirmed) {
    await confirmDelete(response.id);
  }
};

const confirmDelete = async (id: number) => {
  deleteLoading.value = true;
  try {
    await $fetch(`/api/admin/responses/${id}`, {
      method: "DELETE",
    });

    toast.add({
      icon: "i-lucide-check-circle",
      title: "Rückmeldung gelöscht",
      description: "Die Rückmeldung wurde erfolgreich entfernt.",
      color: "success",
    });

    await refresh();
  } catch (error: any) {
    toast.add({
      icon: "i-lucide-alert-circle",
      title: "Fehler",
      description:
        error?.data?.message ||
        error?.message ||
        "Die Rückmeldung konnte nicht gelöscht werden.",
      color: "error",
    });
  } finally {
    deleteLoading.value = false;
  }
};
</script>
