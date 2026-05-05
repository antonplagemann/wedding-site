/**
 * Composable for handling singular/plural text based on guest count
 */

/**
 * Capitalizes the first letter of a string
 */
const capitalize = (str: string) => str.charAt(0).toUpperCase() + str.slice(1);

export const usePlural = (guestCount: number | Ref<number>) => {
  const count = computed(() => unref(guestCount));
  const isSingular = computed(() => count.value === 1);
  const isPlural = computed(() => count.value > 1);

  /**
   * Returns the appropriate pronoun based on guest count
   * @param options - { singular: "du", plural: "ihr" }
   */
  const pronoun = (options?: { singular?: string; plural?: string }) => {
    const singular = options?.singular ?? "du";
    const plural = options?.plural ?? "ihr";
    return isSingular.value ? singular : plural;
  };

  /**
   * Returns the appropriate verb form based on guest count
   * @param options - { singular: "hast", plural: "habt" }
   */
  const verb = (options: { singular: string; plural: string }) =>
    isSingular.value ? options.singular : options.plural;

  /**
   * Returns the appropriate possessive pronoun based on guest count
   * @param options - { singular: "deine", plural: "eure" }
   */
  const possessive = (options?: { singular?: string; plural?: string }) => {
    const singular = options?.singular ?? "deine";
    const plural = options?.plural ?? "eure";
    return isSingular.value ? singular : plural;
  };

  /**
   * Returns the appropriate article based on guest count
   * @param options - { singular: "eine", plural: "mehrere" }
   */
  const article = (options?: { singular?: string; plural?: string }) => {
    const singular = options?.singular ?? "eine";
    const plural = options?.plural ?? "mehrere";
    return isSingular.value ? singular : plural;
  };

  /**
   * Returns the appropriate text variant based on guest count
   * @param singular - Text for single guest
   * @param plural - Text for multiple guests
   */
  const text = (singular: string, plural: string) =>
    isSingular.value ? singular : plural;

  return {
    count,
    isSingular,
    isPlural,
    pronoun,
    verb,
    possessive,
    article,
    text,
    capitalize,
  };
};
