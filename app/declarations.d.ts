/* oxlint-disable typescript/no-empty-object-type, typescript/no-empty-interface */
/**
 * Temp fix for vue augmentation issues
 * @see https://github.com/nuxt/nuxt/releases/tag/v3.13.0#:~:text=by%20creating%20a-,declarations.d.ts,-in%20the%20root
 */

import type {
  ComponentCustomOptions as _ComponentCustomOptions,
  ComponentCustomProperties as _ComponentCustomProperties,
} from "vue";

declare module "@vue/runtime-core" {
  interface ComponentCustomProperties extends _ComponentCustomProperties {}
  interface ComponentCustomOptions extends _ComponentCustomOptions {}
}
