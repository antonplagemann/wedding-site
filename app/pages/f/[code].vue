<template>
  <div class="relative flex min-h-screen w-full min-w-0 flex-col items-center">
    <div
      class="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat brightness-95 dark:brightness-80"
      :style="{ backgroundImage: `url('${bg}')` }"
    />

    <!-- Loading -->
    <div v-if="pending" class="flex min-h-[50vh] items-center justify-center">
      <div class="text-center">
        <UIcon
          name="i-lucide-loader-2"
          class="mx-auto mb-4 h-8 w-8 animate-spin"
        />
        <p>Fotos werden geladen...</p>
      </div>
    </div>

    <!-- Error -->
    <div
      v-else-if="error"
      class="bg-default flex min-h-screen w-full max-w-2xl items-center justify-center p-8"
    >
      <div>
        <UAlert
          color="error"
          variant="soft"
          title="Fehler"
          description="Ungültiger Zugriffscode oder Fotos nicht verfügbar."
        />
        <UButton class="mt-4" to="/" variant="soft">
          Zurück zur Startseite
        </UButton>
      </div>
    </div>

    <!-- Gallery -->
    <template v-else-if="data">
      <!-- Header -->
      <div class="flex h-50 w-full items-center justify-center">
        <div
          class="@container flex w-full max-w-(--ui-container) justify-center px-8 sm:px-10 lg:px-25"
        >
          <h1
            class="text-primary dark:text-primary-500 text-center text-3xl font-light tracking-[0.2em] text-shadow-[#f2f2f2] text-shadow-lg sm:text-[6.3cqw] sm:whitespace-nowrap dark:text-shadow-[#999999]"
          >
            <span class="-me-[0.2em]">UNSERE HOCHZEITSFOTOS</span>
          </h1>
        </div>
      </div>

      <!-- Content -->
      <div
        class="bg-default/80 flex w-full max-w-(--ui-container) flex-col items-center space-y-12 px-8 py-12 backdrop-blur-sm sm:px-10 lg:px-25"
      >
        <!-- Intro text -->
        <div class="w-full max-w-3xl text-center">
          <h2 class="text-default text-xl font-bold tracking-tight sm:text-2xl">
            Schön, dass ihr reinschaut!
          </h2>
          <p class="text-default mt-4 text-base sm:text-lg">
            Hier findet ihr alle Fotos von unserer Hochzeit. Klickt auf ein
            Foto, um es in voller Größe anzusehen. In der Vollansicht könnt ihr
            mit den Pfeiltasten oder durch Wischen durch die Galerie blättern.
          </p>
          <p
            class="font-parisienne dark:text-primary-400 text-primary mt-6 text-3xl"
          >
            {{ weddingConfig.couple.names }}
          </p>
        </div>

        <!-- Download section -->
        <div class="flex w-full max-w-3xl flex-col items-center gap-4">
          <UButton
            :to="`/api/fotos/${code}/download`"
            icon="i-lucide-download"
            external
          >
            Alle Fotos herunterladen (Standardqualität)
          </UButton>

          <UCollapsible class="w-full max-w-md">
            <template #default="{ open }">
              <UButton
                variant="outline"
                :trailing-icon="
                  open ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'
                "
                class="w-full justify-between"
              >
                Fotos in hoher Qualität herunterladen
              </UButton>
            </template>
            <template #content>
              <div class="mt-4 flex flex-col items-center gap-4">
                <p class="text-muted text-center text-sm">
                  Die HD-Fotos haben eine höhere Auflösung und benötigen daher
                  deutlich mehr Speicherplatz.
                </p>
                <UButton
                  :href="data.hdDownloadUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  icon="i-lucide-external-link"
                  variant="outline"
                  external
                >
                  Fotos in HD herunterladen
                </UButton>
                <UAlert
                  class="w-full"
                  color="info"
                  variant="soft"
                  title="Passwort für die HD-Fotos (ZIP-Datei)"
                  icon="i-lucide-lock"
                >
                  <template #description>
                    <p class="mt-1">
                      Das Passwort für die HD-ZIP-Datei lautet:
                      <code
                        class="bg-default rounded px-2 py-0.5 font-mono text-sm font-semibold select-all"
                      >
                        {{ data.zipPassword }}
                      </code>
                    </p>
                    <p class="mt-1 text-sm">
                      Das SD-Archiv benötigt kein Passwort.
                    </p>
                  </template>
                </UAlert>
              </div>
            </template>
          </UCollapsible>
        </div>

        <!-- Photo gallery -->
        <GalleryFancyboxGallery
          :options="{
            Carousel: {
              Toolbar: {
                display: {
                  left: ['counter'],
                  middle: [],
                  right: ['zoomIn', 'zoomOut', 'download', 'thumbs', 'close'],
                },
              },
            },
          }"
          class="w-full"
        >
          <div
            class="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4 lg:gap-4"
          >
            <a
              v-for="photo in data.photos"
              :key="photo"
              :data-fancybox="'gallery'"
              :href="`/${code}/${photo}`"
              :data-download-src="`/${code}/${photo}`"
              class="group relative aspect-square overflow-hidden bg-gray-100 dark:bg-gray-800"
            >
              <img
                :src="`/${code}/${photo}`"
                :alt="photo"
                loading="lazy"
                class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </a>
          </div>
        </GalleryFancyboxGallery>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import bg from "~/assets/background.jpg";
import { weddingConfig } from "~/wedding.config";

const route = useRoute();
const code = route.params.code as string;

const { data, pending, error } = await useFetch(`/api/fotos/${code}`);
</script>
