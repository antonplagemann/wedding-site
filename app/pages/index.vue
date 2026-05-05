<template>
  <UContainer class="py-16">
    <div class="mx-auto max-w-3xl space-y-8 text-center">
      <h1 class="text-4xl font-bold text-gray-900 dark:text-white">
        Willkommen zu unserer Hochzeitsseite
      </h1>
      <div>
        <p class="text-lg text-gray-600 dark:text-gray-300">
          Bitte nutze deinen persönlichen Einladungslink, um zur Anmeldeseite zu
          gelangen.
        </p>
        <p class="text-lg text-gray-600 dark:text-gray-300">
          Alternativ kannst du auch deinen Einladungscode (der letzte Teil des
          Links) unten eingeben.
        </p>
      </div>

      <UCard>
        <form class="space-y-4 text-left" @submit.prevent="handleSubmit">
          <UFormField
            label="Einladungscode"
            description="Der Code beginnt mit 'sk-' und wurde dir zugeschickt."
            :error="errorMessage"
          >
            <UInput
              v-model="code"
              placeholder="sk-..."
              size="lg"
              :disabled="loading"
            />
          </UFormField>

          <UButton type="submit" size="lg" block :loading="loading">
            Einladung öffnen
          </UButton>
        </form>
      </UCard>

      <div class="text-center text-sm text-gray-600 dark:text-gray-400">
        <p>Du hast keinen Code erhalten? Bitte kontaktiere uns.</p>
      </div>

      <div class="mt-8 text-center">
        <NuxtLink
          to="/admin"
          class="text-xs text-gray-400 hover:text-gray-600 dark:text-gray-600 dark:hover:text-gray-400"
        >
          Zur Administration
        </NuxtLink>
      </div>
    </div>
  </UContainer>
</template>

<script setup lang="ts">
const router = useRouter();
const code = ref("");
const loading = ref(false);
const errorMessage = ref<string>();

const handleSubmit = async () => {
  errorMessage.value = undefined;

  if (!code.value.trim()) {
    errorMessage.value = "Bitte gib einen Einladungscode ein";
    return;
  }

  if (!code.value.startsWith("sk-")) {
    errorMessage.value = "Der Einladungscode muss mit 'sk-' beginnen";
    return;
  }

  loading.value = true;

  try {
    // Verify the code exists before navigating
    const response = await $fetch(`/api/invitation/${code.value}`);

    if (response) {
      await router.push(`/invitation/${code.value}`);
    }
  } catch (error: any) {
    errorMessage.value =
      error?.statusCode === 404 || error?.status === 404
        ? "Dieser Einladungscode ist ungültig"
        : error?.data?.message ||
          error?.message ||
          "Ein Fehler ist aufgetreten. Bitte versuche es erneut.";
  } finally {
    loading.value = false;
  }
};
</script>
