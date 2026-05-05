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
          <h1 class="text-2xl font-bold sm:text-3xl">Programmbeiträge</h1>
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
              to="/api/admin/export/contributions"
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
        title="Fehler beim Laden der Beiträge"
        :description="
          fetchError?.data?.message ||
          fetchError?.message ||
          'Die Beiträge konnten nicht geladen werden. Bitte versuche es erneut.'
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
              <th class="hidden p-3 text-left text-sm md:table-cell">
                Art des Beitrags
              </th>
              <th class="hidden p-3 text-left text-sm lg:table-cell">Dauer</th>
              <th class="hidden p-3 text-left text-sm xl:table-cell">
                Sonstiges
              </th>
              <th class="hidden p-3 text-left text-sm xl:table-cell">
                Eingereicht
              </th>
              <th class="p-3 text-right text-sm">Aktionen</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="contribution in contributions?.contributions"
              :key="contribution.id"
              class="border-b border-gray-200 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800"
            >
              <td class="p-3">
                <div class="flex flex-col gap-1">
                  <span v-if="contribution.internal_title" class="font-medium">
                    {{ contribution.internal_title }}
                  </span>
                  <span
                    v-else
                    class="font-medium text-gray-400 dark:text-gray-500"
                  >
                    Unbekannt
                  </span>
                  <!-- Mobile: Show contribution details inline -->
                  <div
                    class="flex flex-col gap-1 text-sm text-gray-600 md:hidden dark:text-gray-400"
                  >
                    <span>{{ contribution.art_beitrag }}</span>
                    <span>{{ contribution.dauer }}</span>
                  </div>
                </div>
              </td>
              <td class="hidden p-3 md:table-cell">
                {{ contribution.art_beitrag }}
              </td>
              <td class="hidden p-3 lg:table-cell">
                {{ contribution.dauer }}
              </td>
              <td class="hidden max-w-xs truncate p-3 text-sm xl:table-cell">
                {{ contribution.sonstiges || "-" }}
              </td>
              <td
                class="hidden p-3 text-sm text-gray-600 xl:table-cell dark:text-gray-400"
              >
                {{
                  new Date(contribution.created_at).toLocaleDateString("de-DE")
                }}
              </td>
              <td class="p-3">
                <div
                  class="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-end"
                >
                  <UButton
                    size="sm"
                    variant="soft"
                    icon="i-lucide-pencil"
                    @click="openEditModal(contribution)"
                  >
                    Bearbeiten
                  </UButton>
                  <UButton
                    size="sm"
                    variant="soft"
                    color="error"
                    icon="i-lucide-trash-2"
                    @click="openDeleteModal(contribution.id)"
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
    <UModal v-model:open="showEditModal" title="Beitrag bearbeiten">
      <template #body>
        <FormsContribution v-model="editForm" />
      </template>

      <template #footer>
        <div class="flex justify-end gap-3">
          <UButton
            variant="ghost"
            :disabled="isSaving"
            @click="showEditModal = false"
          >
            Abbrechen
          </UButton>
          <UButton :loading="isSaving" @click="saveEdit"> Speichern </UButton>
        </div>
      </template>
    </UModal>
  </UContainer>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: "admin-auth",
});

const toast = useToast();

// Fetch contributions
const {
  data: contributions,
  pending,
  refresh,
  error: fetchError,
} = useFetch("/api/admin/contributions");

// Edit modal state
const showEditModal = ref(false);
const isSaving = ref(false);
const editForm = reactive({
  id: 0,
  art_beitrag: "",
  dauer: "",
  sonstiges: "",
});

const openEditModal = (contribution: {
  id: number;
  art_beitrag: string;
  dauer: string;
  sonstiges: string | null;
}) => {
  editForm.id = contribution.id;
  editForm.art_beitrag = contribution.art_beitrag;
  editForm.dauer = contribution.dauer;
  editForm.sonstiges = contribution.sonstiges || "";
  showEditModal.value = true;
};

const saveEdit = async () => {
  isSaving.value = true;
  try {
    await $fetch(`/api/admin/contributions/${editForm.id}`, {
      method: "PUT",
      body: {
        art_beitrag: editForm.art_beitrag,
        dauer: editForm.dauer,
        sonstiges: editForm.sonstiges || null,
      },
    });
    toast.add({
      icon: "i-lucide-check-circle",
      title: "Beitrag gespeichert",
      description: "Der Beitrag wurde erfolgreich aktualisiert.",
      color: "success",
    });
    await refresh();
    showEditModal.value = false;
  } catch (error: any) {
    toast.add({
      icon: "i-lucide-alert-circle",
      title: "Fehler",
      description:
        error?.data?.message ||
        error?.message ||
        "Der Beitrag konnte nicht gespeichert werden.",
      color: "error",
    });
  } finally {
    isSaving.value = false;
  }
};

// Delete modal state
const isDeleting = ref(false);

const openDeleteModal = async (id: number) => {
  const confirmed = await useConfirmModal({
    title: "Beitrag löschen",
    body: "Möchtest du diesen Beitrag wirklich löschen? Diese Aktion kann nicht rückgängig gemacht werden.",
    confirmBtn: "Löschen",
    cancelBtn: "Abbrechen",
    danger: true,
  });

  if (confirmed) {
    await confirmDelete(id);
  }
};

const confirmDelete = async (id: number) => {
  isDeleting.value = true;
  try {
    await $fetch(`/api/admin/contributions/${id}`, {
      method: "DELETE",
    });
    toast.add({
      icon: "i-lucide-check-circle",
      title: "Beitrag gelöscht",
      description: "Der Beitrag wurde erfolgreich entfernt.",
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
        "Der Beitrag konnte nicht gelöscht werden.",
      color: "error",
    });
  } finally {
    isDeleting.value = false;
  }
};
</script>
