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
          <h1 class="text-2xl font-bold sm:text-3xl">Einladungsverwaltung</h1>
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
              to="/api/admin/export/invitations"
              target="_blank"
            >
              Export CSV
            </UButton>
            <UButton
              icon="i-lucide-plus"
              class="flex-1 sm:flex-none"
              @click="openFormModal()"
            >
              Hinzufügen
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
        title="Fehler beim Laden der Einladungen"
        :description="
          fetchError?.data?.message ||
          fetchError?.message ||
          'Die Einladungen konnten nicht geladen werden. Bitte versuche es erneut.'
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
              <th class="hidden p-3 text-left text-sm md:table-cell">Gäste</th>
              <th class="hidden p-3 text-center text-sm sm:table-cell">
                Antwort
              </th>
              <th class="hidden p-3 text-left text-sm lg:table-cell">
                Einladungscode
              </th>
              <th class="hidden p-3 text-left text-sm xl:table-cell">
                Erstellt
              </th>
              <th class="p-3 text-right text-sm">Aktionen</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="invitation in invitations?.invitations"
              :key="invitation.id"
              class="border-b border-gray-200 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800"
            >
              <td class="p-3">
                <div class="flex flex-col gap-1">
                  <span class="font-medium">{{
                    invitation.internal_title
                  }}</span>
                  <!-- Mobile: Show guests inline -->
                  <div class="flex flex-wrap gap-1 md:hidden">
                    <UBadge
                      v-for="(name, idx) in JSON.parse(invitation.guest_names)"
                      :key="idx"
                      variant="soft"
                      size="sm"
                    >
                      {{ name }}
                    </UBadge>
                  </div>
                  <!-- Mobile: Show response status inline -->
                  <div class="mt-1 flex sm:hidden">
                    <UIcon
                      :name="
                        invitation.has_response
                          ? 'i-lucide-check-circle'
                          : 'i-lucide-x-circle'
                      "
                      :class="
                        invitation.has_response
                          ? 'text-green-500'
                          : 'text-gray-400'
                      "
                      class="h-5 w-5"
                    />
                  </div>
                </div>
              </td>
              <td class="hidden p-3 md:table-cell">
                <div class="flex flex-wrap gap-1">
                  <UBadge
                    v-for="(name, idx) in JSON.parse(invitation.guest_names)"
                    :key="idx"
                    variant="soft"
                  >
                    {{ name }}
                  </UBadge>
                </div>
              </td>
              <td class="hidden sm:table-cell sm:p-3">
                <div class="flex justify-center">
                  <UIcon
                    :name="
                      invitation.has_response
                        ? 'i-lucide-check-circle'
                        : 'i-lucide-x-circle'
                    "
                    :class="
                      invitation.has_response
                        ? 'text-green-500'
                        : 'text-gray-400'
                    "
                    class="h-5 w-5"
                  />
                </div>
              </td>
              <td class="hidden p-3 lg:table-cell">
                <div class="flex items-center gap-2">
                  <span class="font-mono text-sm">{{
                    invitation.invite_code
                  }}</span>
                  <UButton
                    size="sm"
                    variant="ghost"
                    icon="i-lucide-copy"
                    @click="copyInvitationUrl(invitation.invite_code)"
                  />
                </div>
              </td>
              <td
                class="hidden p-3 text-sm text-gray-600 xl:table-cell dark:text-gray-400"
              >
                {{
                  new Date(invitation.created_at).toLocaleDateString("de-DE")
                }}
              </td>
              <td class="p-3">
                <div
                  class="flex flex-col items-end gap-1 sm:flex-row sm:items-center sm:justify-end"
                >
                  <!-- Mobile: Show copy button -->
                  <UButton
                    size="sm"
                    variant="soft"
                    icon="i-lucide-copy"
                    class="lg:hidden"
                    @click="copyInvitationUrl(invitation.invite_code)"
                  >
                    Link
                  </UButton>
                  <UButton
                    size="sm"
                    variant="soft"
                    icon="i-lucide-external-link"
                    :to="`/invitation/${invitation.invite_code}`"
                    target="_blank"
                  >
                    Öffnen
                  </UButton>
                  <UButton
                    size="sm"
                    variant="soft"
                    icon="i-lucide-pencil"
                    @click="openFormModal(invitation)"
                  >
                    Bearbeiten
                  </UButton>
                  <UButton
                    size="sm"
                    variant="soft"
                    color="error"
                    icon="i-lucide-trash-2"
                    @click="openDeleteModal(invitation.id)"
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

    <!-- Invitation Form Modal -->
    <UModal
      v-model:open="showFormModal"
      :title="isEditMode ? 'Einladung bearbeiten' : 'Neue Einladung hinzufügen'"
    >
      <template #body>
        <FormsInvitation v-model="invitationForm" />
      </template>

      <template #footer>
        <div class="flex justify-end gap-2">
          <UButton variant="ghost" :disabled="isSaving" @click="closeFormModal">
            Abbrechen
          </UButton>
          <UButton
            :loading="isSaving"
            :disabled="
              !invitationForm.internal_title ||
              !invitationForm.invitation_greeting ||
              invitationForm.guest_names.length === 0
            "
            @click="saveInvitation"
          >
            {{ isEditMode ? "Speichern" : "Hinzufügen" }}
          </UButton>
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
const { copy } = useClipboard();

// Fetch invitations
const {
  data: invitations,
  pending,
  refresh,
  error: fetchError,
} = useFetch("/api/admin/invitations");

const copyInvitationUrl = async (inviteCode: string) => {
  const url = `${globalThis.location.origin}/invitation/${inviteCode}`;
  await copy(url);
  toast.add({
    icon: "i-lucide-check-circle",
    title: "Link kopiert",
    description: "Der Einladungslink wurde in die Zwischenablage kopiert.",
    color: "success",
  });
};

// Unified form modal state
const showFormModal = ref(false);
const isEditMode = ref(false);
const isSaving = ref(false);

const invitationForm = reactive({
  id: 0,
  internal_title: "",
  invitation_greeting: "",
  invitation_text: "",
  guest_names: [] as string[],
});

const resetForm = () => {
  invitationForm.id = 0;
  invitationForm.internal_title = "";
  invitationForm.invitation_greeting = "";
  invitationForm.invitation_text = "";
  invitationForm.guest_names = [];
};

const openFormModal = (invitation?: {
  id: number;
  internal_title: string;
  invitation_greeting: string;
  invitation_text: string | null;
  guest_names: string;
}) => {
  if (invitation) {
    // Edit mode
    isEditMode.value = true;
    invitationForm.id = invitation.id;
    invitationForm.internal_title = invitation.internal_title;
    invitationForm.invitation_greeting = invitation.invitation_greeting;
    invitationForm.invitation_text = invitation.invitation_text || "";
    invitationForm.guest_names = JSON.parse(invitation.guest_names);
  } else {
    // Create mode
    isEditMode.value = false;
    resetForm();
  }
  showFormModal.value = true;
};

const closeFormModal = () => {
  showFormModal.value = false;
  resetForm();
};

const saveInvitation = async () => {
  isSaving.value = true;
  try {
    if (isEditMode.value) {
      // Update existing invitation
      await $fetch(`/api/admin/invitations/${invitationForm.id}`, {
        method: "PUT",
        body: {
          internal_title: invitationForm.internal_title,
          invitation_greeting: invitationForm.invitation_greeting,
          invitation_text: invitationForm.invitation_text || null,
          guest_names: invitationForm.guest_names,
        },
      });
      toast.add({
        icon: "i-lucide-check-circle",
        title: "Einladung aktualisiert",
        description: "Die Einladung wurde erfolgreich gespeichert.",
        color: "success",
      });
    } else {
      // Create new invitation
      await $fetch("/api/admin/invitations", {
        method: "POST",
        body: {
          internal_title: invitationForm.internal_title,
          invitation_greeting: invitationForm.invitation_greeting,
          invitation_text: invitationForm.invitation_text || null,
          guest_names: invitationForm.guest_names,
        },
      });
      toast.add({
        icon: "i-lucide-check-circle",
        title: "Einladung erstellt",
        description: "Die Einladung wurde erfolgreich hinzugefügt.",
        color: "success",
      });
    }
    await refresh();
    closeFormModal();
  } catch (error: any) {
    toast.add({
      icon: "i-lucide-alert-circle",
      title: "Fehler",
      description:
        error?.data?.message ||
        error?.message ||
        "Ein Fehler ist aufgetreten. Bitte versuche es erneut.",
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
    title: "Einladung löschen",
    body: "Möchtest du diese Einladung wirklich löschen? Diese Aktion kann nicht rückgängig gemacht werden.",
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
    await $fetch(`/api/admin/invitations/${id}`, {
      method: "DELETE",
    });
    toast.add({
      icon: "i-lucide-check-circle",
      title: "Einladung gelöscht",
      description: "Die Einladung wurde erfolgreich entfernt.",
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
        "Die Einladung konnte nicht gelöscht werden.",
      color: "error",
    });
  } finally {
    isDeleting.value = false;
  }
};
</script>
