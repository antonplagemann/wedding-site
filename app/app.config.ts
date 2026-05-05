export default defineAppConfig({
  ui: {
    colors: {
      primary: "orange",
    },
    icons: {
      // Standard Nuxt UI icons, set explicitly to include them in the client bundle
      arrowLeft: "i-lucide-arrow-left",
      arrowRight: "i-lucide-arrow-right",
      check: "i-lucide-check",
      chevronDoubleLeft: "i-lucide-chevrons-left",
      chevronDoubleRight: "i-lucide-chevrons-right",
      chevronDown: "i-lucide-chevron-down",
      chevronLeft: "i-lucide-chevron-left",
      chevronRight: "i-lucide-chevron-right",
      chevronUp: "i-lucide-chevron-up",
      close: "i-lucide-x",
      ellipsis: "i-lucide-ellipsis",
      external: "i-lucide-arrow-up-right",
      folder: "i-lucide-folder",
      folderOpen: "i-lucide-folder-open",
      loading: "i-lucide-refresh-cw",
      minus: "i-lucide-minus",
      moon: "i-lucide-moon",
      plus: "i-lucide-plus",
      search: "i-lucide-search",
      sun: "i-lucide-sun",
      // Only add new icons here if the scanner can not detect them automatically in the code
    },
    // Set default size to "lg" for all components that support it
    button: {
      defaultVariants: {
        size: "lg",
      },
      slots: {
        base: "text-nowrap rounded-none",
      },
    },
    input: {
      defaultVariants: {
        size: "lg",
      },
      slots: {
        root: "w-full",
        base: "rounded-none",
      },
    },
    textarea: {
      defaultVariants: {
        size: "lg",
      },
      slots: {
        root: "w-full",
        base: "rounded-none",
      },
    },
    card: {
      slots: {
        root: "rounded-none",
      },
    },
    alert: {
      slots: {
        root: "rounded-none",
      },
      compoundVariants: [
        {
          variant: "soft",
          color: "info",
          class: {
            title: "dark:text-info-300 text-info-600",
            description: "dark:text-info-300 text-info-600",
          },
        },
        {
          variant: "soft",
          color: "success",
          class: {
            title: "dark:text-success-300 text-success-600",
            description: "dark:text-success-300 text-success-600",
          },
        },
      ],
    },
    formField: {
      defaultVariants: {
        size: "lg",
      },
    },
    radioGroup: {
      defaultVariants: {
        size: "lg",
      },
    },
    checkboxGroup: {
      defaultVariants: {
        size: "lg",
      },
    },
    checkbox: {
      defaultVariants: {
        size: "lg",
      },
      slots: {
        base: "rounded-none",
      },
    },
    selectMenu: {
      defaultVariants: {
        size: "lg",
      },
      slots: {
        base: "w-full rounded-none",
      },
    },
    select: {
      defaultVariants: {
        size: "lg",
      },
      slots: {
        base: "w-full rounded-none",
      },
    },
    badge: {
      defaultVariants: {
        size: "lg",
      },
      variants: {
        size: {
          sm: "rounded-none text-[10px]/3 px-1.5 py-1 gap-1",
          md: "rounded-none text-xs px-2 py-1 gap-1",
          lg: "rounded-none text-sm px-2 py-1 gap-1.5",
        },
      },
    },
    inputTags: {
      defaultVariants: {
        size: "lg",
      },
      slots: {
        root: "w-full",
      },
    },
  },
});
