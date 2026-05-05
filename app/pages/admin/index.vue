<template>
  <UContainer class="py-8">
    <div
      class="mb-6 flex flex-col gap-4 p-1 sm:flex-row sm:items-center sm:justify-between"
    >
      <h1 class="text-2xl font-bold sm:text-3xl">Admin Dashboard</h1>
      <div class="flex flex-wrap gap-2">
        <UButton
          variant="soft"
          icon="i-lucide-refresh-cw"
          class="flex-1 sm:flex-none"
          @click="() => refresh()"
        >
          <span class="sm:inline">Aktualisieren</span>
        </UButton>
        <UButton
          variant="soft"
          color="error"
          class="flex-1 sm:flex-none"
          @click="handleLogout"
        >
          Abmelden
        </UButton>
      </div>
    </div>

    <div v-if="pending" class="flex min-h-[50vh] items-center justify-center">
      <UIcon name="i-lucide-loader-2" class="h-8 w-8 animate-spin" />
    </div>

    <div
      v-else-if="error"
      class="flex min-h-[50vh] items-center justify-center"
    >
      <UAlert
        color="error"
        variant="soft"
        title="Fehler beim Laden der Statistiken"
        :description="
          error?.data?.message ||
          error?.message ||
          'Die Statistiken konnten nicht geladen werden. Bitte versuche es erneut.'
        "
      >
        <template #footer>
          <UButton variant="soft" @click="() => refresh()">
            Erneut versuchen
          </UButton>
        </template>
      </UAlert>
    </div>

    <div v-else-if="stats" class="space-y-8 p-1">
      <!-- Stats Grid -->
      <div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <NuxtLink
          to="/admin/invitations"
          class="block transition-transform hover:scale-105"
        >
          <UCard class="h-full cursor-pointer">
            <div class="text-center">
              <div class="text-primary text-3xl font-bold">
                {{ stats.totalInvitations }}
              </div>
              <div class="text-sm text-gray-600 dark:text-gray-400">
                Einladungen
              </div>
            </div>
          </UCard>
        </NuxtLink>

        <NuxtLink
          to="/admin/responses"
          class="block transition-transform hover:scale-105"
        >
          <UCard class="h-full cursor-pointer">
            <div class="text-center">
              <div class="text-primary text-3xl font-bold">
                {{ stats.totalResponses }}
              </div>
              <div class="text-sm text-gray-600 dark:text-gray-400">
                Rückmeldungen
              </div>
            </div>
          </UCard>
        </NuxtLink>

        <NuxtLink
          to="/admin/responses"
          class="block transition-transform hover:scale-105"
        >
          <UCard class="h-full cursor-pointer">
            <div class="text-center">
              <div class="text-primary text-3xl font-bold">
                {{ stats.responseBreakdown.yes }}
              </div>
              <div class="text-sm text-gray-600 dark:text-gray-400">
                Zusagen (Gäste)
              </div>
            </div>
          </UCard>
        </NuxtLink>

        <NuxtLink
          to="/admin/contributions"
          class="block transition-transform hover:scale-105"
        >
          <UCard class="h-full cursor-pointer">
            <div class="text-center">
              <div class="text-primary text-3xl font-bold">
                {{ stats.totalContributions }}
              </div>
              <div class="text-sm text-gray-600 dark:text-gray-400">
                Programmbeiträge
              </div>
            </div>
          </UCard>
        </NuxtLink>
      </div>

      <!-- Quick Links -->
      <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
        <UCard :ui="{ root: 'flex flex-col', body: 'grow' }">
          <template #header>
            <h2 class="text-xl font-semibold">Einladungen verwalten</h2>
          </template>
          <p class="text-sm text-gray-600 dark:text-gray-400">
            Einladungen hinzufügen, bearbeiten und Einladungscodes verwalten
          </p>
          <template #footer>
            <UButton to="/admin/invitations" block>
              Zur Einladungsverwaltung
            </UButton>
          </template>
        </UCard>

        <UCard :ui="{ root: 'flex flex-col', body: 'grow' }">
          <template #header>
            <h2 class="text-xl font-semibold">Rückmeldungen</h2>
          </template>
          <p class="text-sm text-gray-600 dark:text-gray-400">
            Alle Zu- und Absagen sowie Essenswünsche anzeigen
          </p>
          <template #footer>
            <UButton to="/admin/responses" block>
              Zu den Rückmeldungen
            </UButton>
          </template>
        </UCard>

        <UCard :ui="{ root: 'flex flex-col', body: 'grow' }">
          <template #header>
            <h2 class="text-xl font-semibold">Programmbeiträge</h2>
          </template>
          <p class="text-sm text-gray-600 dark:text-gray-400">
            Eingereichte Programmbeiträge verwalten
          </p>
          <template #footer>
            <UButton to="/admin/contributions" block>
              Zu den Beiträgen
            </UButton>
          </template>
        </UCard>
      </div>
    </div>
  </UContainer>
</template>

<script setup lang="ts">
import { useAdminStore } from "~/stores/admin";

definePageMeta({
  middleware: "admin-auth",
});

const router = useRouter();
const adminStore = useAdminStore();

// Fetch stats
const { data: stats, pending, refresh, error } = useFetch("/api/admin/stats");

const handleLogout = async () => {
  await adminStore.logout();
  router.push("/admin/login");
};
</script>
