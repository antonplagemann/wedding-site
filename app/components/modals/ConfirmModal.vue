<template>
  <UModal :title="title" @update:open="(value) => !value && handleClose()">
    <template #body>
      <p class="text-gray-700 dark:text-gray-300">
        {{ body }}
      </p>
    </template>

    <template #footer>
      <div class="flex justify-end gap-3">
        <UButton variant="ghost" :disabled="loading" @click="handleCancel">
          {{ cancelBtn || "Abbrechen" }}
        </UButton>
        <UButton
          :color="danger ? 'error' : 'primary'"
          :loading="loading"
          @click="handleConfirm"
        >
          {{ confirmBtn || "Bestätigen" }}
        </UButton>
      </div>
    </template>
  </UModal>
</template>

<script setup lang="ts">
const { noCancelOnClose } = defineProps<{
  title: string;
  body: string;
  confirmBtn?: string;
  cancelBtn?: string;
  danger?: boolean;
  noCancelOnClose?: boolean;
}>();

const emit = defineEmits<{
  confirm: [];
  cancel: [];
  close: [];
}>();

const loading = ref(false);

const handleConfirm = () => {
  emit("confirm");
  emit("close");
};

const handleCancel = () => {
  emit("cancel");
  emit("close");
};

const handleClose = () => {
  if (!noCancelOnClose) {
    emit("cancel");
  }
  emit("close");
};
</script>
