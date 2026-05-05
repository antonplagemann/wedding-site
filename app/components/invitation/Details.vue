<template>
  <section id="details" class="space-y-8">
    <div class="space-y-4 text-center">
      <h2 class="text-3xl font-bold">Details zur Hochzeit</h2>
      <p class="text-lg">
        Hier {{ plural.verb({ singular: "findest", plural: "findet" }) }}
        {{ plural.pronoun() }} alle wichtigen Informationen rund um unsere
        Hochzeit.
      </p>
    </div>

    <div class="grid gap-8 md:grid-cols-2 md:grid-rows-[auto_auto_auto]">
      <!-- Datum & Ort -->
      <InvitationDetailsCard icon="i-lucide-calendar" title="Datum & Ort">
        <p>
          Unsere Hochzeit findet am
          <strong>{{ weddingConfig.event.dateDisplay }}</strong> im
          <strong>{{ weddingConfig.venue.name }}</strong> statt. Die Adresse
          lautet:<br />
          {{ weddingConfig.venue.address }}
        </p>
        <div class="flex flex-wrap gap-2">
          <UButton
            icon="i-lucide-map-pin"
            color="primary"
            variant="soft"
            :to="weddingConfig.venue.googleMapsUrl"
            target="_blank"
            external
          >
            Google Maps
          </UButton>
          <UButton
            icon="i-lucide-map"
            color="primary"
            variant="soft"
            :to="weddingConfig.venue.appleMapsUrl"
            target="_blank"
            external
          >
            Apple Maps
          </UButton>
        </div>
        <UDropdownMenu :items="calendarItems" :content="{ align: 'start' }">
          <UButton
            icon="i-lucide-calendar-plus"
            trailing-icon="i-lucide-chevron-down"
            color="primary"
            variant="soft"
          >
            Zum Kalender hinzufügen
          </UButton>
        </UDropdownMenu>
      </InvitationDetailsCard>

      <!-- Anfahrt -->
      <InvitationDetailsCard
        icon="i-lucide-navigation"
        title="Anfahrt"
        class="md:row-span-3"
      >
        <div class="space-y-10">
          <div>
            <div class="mb-2 flex items-center gap-2">
              <UIcon name="i-lucide-car" class="text-primary h-5 w-5" />
              <p class="text-lg font-semibold">Mit dem Auto</p>
            </div>
            <p class="mb-2">
              {{ weddingConfig.parking.carDescription }}
            </p>
            <p class="mb-2">
              Die beste Parkmöglichkeit ist ca.
              {{ weddingConfig.parking.walkingTime }} Fußweg entfernt:
            </p>
            <p>
              <span class="font-bold">{{ weddingConfig.parking.name }}</span
              ><br />
              {{ weddingConfig.parking.address }}
            </p>
            <div class="mt-2 flex flex-wrap gap-2">
              <UButton
                icon="i-lucide-map-pin"
                color="primary"
                variant="soft"
                :to="weddingConfig.parking.googleMapsUrl"
                target="_blank"
                external
              >
                Google Maps
              </UButton>
              <UButton
                icon="i-lucide-map"
                color="primary"
                variant="soft"
                :to="weddingConfig.parking.appleMapsUrl"
                target="_blank"
                external
              >
                Apple Maps
              </UButton>
            </div>
            <p v-if="weddingConfig.parking.overviewUrl" class="mt-4">
              Weitere Parkmöglichkeiten
              {{ plural.verb({ singular: "findest", plural: "findet" }) }}
              {{ plural.pronoun() }} hier:
            </p>
            <UButton
              v-if="weddingConfig.parking.overviewUrl"
              icon="i-lucide-globe"
              color="primary"
              class="mt-2"
              variant="soft"
              :to="weddingConfig.parking.overviewUrl"
              target="_blank"
              external
            >
              Parkübersicht
            </UButton>
          </div>
          <div>
            <div class="mb-2 flex items-center gap-2">
              <UIcon name="i-lucide-train" class="text-primary h-5 w-5" />
              <p class="text-lg font-semibold">Mit dem Zug</p>
            </div>
            <p class="mb-2">
              {{ weddingConfig.transit.description }}
            </p>
            <ul class="ml-4 list-disc space-y-1">
              <li v-for="stop in weddingConfig.transit.stops" :key="stop.name">
                <strong>{{ stop.name }}:</strong> ca.
                {{ stop.walkingTime }} Fußweg
              </li>
            </ul>
            <div class="mt-4 flex flex-wrap gap-2">
              <UButton
                icon="i-lucide-train"
                color="primary"
                variant="soft"
                :to="weddingConfig.transit.deutscheBahnUrl"
                target="_blank"
                external
              >
                Deutsche Bahn
              </UButton>
              <UButton
                icon="i-lucide-bus"
                color="primary"
                variant="soft"
                :to="weddingConfig.transit.vvsUrl"
                target="_blank"
                external
              >
                VVS
              </UButton>
            </div>
          </div>
          <div class="flex items-center justify-center">
            <img
              :src="train"
              alt="Zug"
              class="max-h-30 object-contain dark:hidden"
            />
            <img
              :src="train_dark"
              alt="Zug"
              class="max-h-30 object-contain not-dark:hidden"
              style="
                mask-image: radial-gradient(
                  ellipse 56% 56% at center,
                  black 80%,
                  transparent 100%
                );
              "
            />
          </div>
        </div>
      </InvitationDetailsCard>

      <!-- Dresscode -->
      <InvitationDetailsCard icon="i-lucide-shirt" title="Dresscode">
        <p>
          Unsere Hochzeit wird frühlingshaft bunt.
          {{
            plural.capitalize(
              plural.verb({ singular: "bring", plural: "bringt" }),
            )
          }}
          gerne festliche Farben mit rein, so wie
          {{ plural.pronoun() }}
          {{ plural.pronoun({ singular: "dich", plural: "euch" }) }}
          {{ plural.verb({ singular: "wohlfühlst", plural: "wohlfühlt" }) }}.
        </p>
        <div class="flex items-center justify-center">
          <img
            :src="flowers"
            alt="Blumen"
            class="max-h-30 object-contain dark:hidden"
          />
          <img
            :src="flowers_dark"
            alt="Blumen"
            class="max-h-30 object-contain brightness-90 not-dark:hidden"
          />
        </div>
        <p>
          Wer möchte, kann mit uns im Laufe des Abends auch gemeinsam die
          Esslinger Altstadt oder die Tanzfläche entdecken.
          {{
            plural.capitalize(
              plural.verb({ singular: "Bring", plural: "Bringt" }),
            )
          }}
          bei Interesse daher gerne entsprechende Kleidung und Schuhe mit.
        </p>
      </InvitationDetailsCard>

      <!-- Geschenke -->
      <InvitationDetailsCard icon="i-lucide-gift" title="Geschenke">
        <p>
          Das schönste Geschenk für uns ist
          {{ plural.possessive() }} Anwesenheit an diesem besonderen Tag. Falls
          {{ plural.pronoun() }} uns dennoch etwas schenken
          {{ plural.verb({ singular: "möchtest", plural: "möchtet" }) }}, würden
          wir uns über einen Beitrag zu unserer gemeinsamen Zukunft freuen. Eine
          kleine finanzielle Zuwendung hilft uns mehr als materielle Dinge und
          unterstützt uns bei den Kosten unserer Hochzeitsfeier.
        </p>
      </InvitationDetailsCard>
    </div>

    <!-- Timeline / Ablauf -->
    <div class="flex justify-center">
      <InvitationDetailsCard icon="i-lucide-timer" title="Ablauf">
        <UTimeline
          size="xl"
          :default-value="Number.MAX_SAFE_INTEGER"
          :items="timelineItems"
          :ui="{ date: 'text-primary/80' }"
        />
      </InvitationDetailsCard>
    </div>
  </section>
</template>

<script setup lang="ts">
import flowers from "~/assets/flowers.png";
import flowers_dark from "~/assets/flowers_dark.png";
import train from "~/assets/train.png";
import train_dark from "~/assets/train_dark.png";
import type { DropdownMenuItem } from "@nuxt/ui";
import { weddingConfig } from "~/wedding.config";

const { guestCount = 1 } = defineProps<{
  guestCount?: number;
}>();

const plural = usePlural(guestCount);

const {
  generateGoogleCalendarUrl,
  generateOffice365Url,
  generateOutlookUrl,
  generateICSFile,
} = useCalendar();

const calendarItems: DropdownMenuItem[][] = [
  [
    {
      label: "Google Calendar",
      icon: "i-lucide-calendar",
      onSelect: () => {
        const url = generateGoogleCalendarUrl();
        globalThis.open(url, "_blank");
      },
    },
    {
      label: "Office 365",
      icon: "i-lucide-calendar",
      onSelect: () => {
        const url = generateOffice365Url();
        globalThis.open(url, "_blank");
      },
    },
    {
      label: "Outlook.com",
      icon: "i-lucide-calendar",
      onSelect: () => {
        const url = generateOutlookUrl();
        globalThis.open(url, "_blank");
      },
    },
  ],
  [
    {
      label: "Apple / Outlook (ICS)",
      icon: "i-lucide-download",
      onSelect: () => {
        generateICSFile();
      },
    },
  ],
];

const timelineItems = weddingConfig.timeline.map((item) => ({
  date: item.time,
  title: item.title,
  description: item.description,
  icon: item.icon,
}));
</script>
