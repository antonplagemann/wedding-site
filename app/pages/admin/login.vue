<template>
  <UContainer class="py-16">
    <div class="mx-auto max-w-md">
      <UCard>
        <template #header>
          <h1 class="text-center text-2xl font-bold">Admin Login</h1>
        </template>

        <form class="space-y-4" @submit.prevent="handleLogin">
          <UFormField label="Benutzername" required>
            <UInput
              v-model="username"
              :disabled="loading"
              autocomplete="username"
            />
          </UFormField>

          <UFormField label="Passwort" required>
            <UInput
              v-model="password"
              type="password"
              :disabled="loading"
              autocomplete="current-password"
            />
          </UFormField>

          <UButton type="submit" block :loading="loading"> Anmelden </UButton>

          <UAlert
            v-if="errorMsg"
            color="error"
            variant="soft"
            :description="errorMsg"
          />
        </form>
      </UCard>
    </div>
  </UContainer>
</template>

<script setup lang="ts">
import { useAdminStore } from "~/stores/admin";

definePageMeta({
  layout: false,
});

const router = useRouter();
const adminStore = useAdminStore();

const username = ref("");
const password = ref("");
const loading = ref(false);
const errorMsg = ref("");

// Redirect if already logged in (client-side only)
onMounted(() => {
  if (adminStore.isAuthenticated) {
    router.push("/admin");
  }
});

const handleLogin = async () => {
  errorMsg.value = "";
  loading.value = true;

  try {
    await $fetch("/api/admin/login", {
      method: "POST",
      body: {
        username: username.value,
        password: password.value,
      },
    });

    await adminStore.login();
    await router.push("/admin");
  } catch (error: any) {
    errorMsg.value =
      error?.data?.message || error?.message || "Ungültige Anmeldedaten";
  } finally {
    loading.value = false;
  }
};
</script>
