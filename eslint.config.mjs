import nuxt from "./.nuxt/eslint.config.mjs";
import eslintPluginPrettierRecommended from "eslint-plugin-prettier/recommended";
import eslintConfigPrettier from "eslint-config-prettier";
import oxlint from "eslint-plugin-oxlint";

export default nuxt()
  .append({
    name: "Ignore public folder",
    ignores: ["**/public/**/*"],
  })
  .append({
    name: "Basic TypeScript and Vue rules",
    files: ["**/*.ts", "**/*.vue"],
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-dynamic-delete": "off",
      "@typescript-eslint/no-empty-object-type": "off",
      "vue/no-v-html": "off",
      "vue/require-default-prop": "off",
      "vue/component-api-style": ["error", ["script-setup", "composition"]],
      "vue/block-order": [
        "error",
        {
          order: ["template", "script", "style", "i18n"],
        },
      ],
    },
  })
  // Disable all eslint formatting rules
  .append(eslintPluginPrettierRecommended)
  .append(eslintConfigPrettier)
  .append({
    name: "Disable prettier rules",
    rules: { "prettier/prettier": "off" },
  })
  .append(oxlint.buildFromOxlintConfigFile(".oxlintrc.jsonc"));
