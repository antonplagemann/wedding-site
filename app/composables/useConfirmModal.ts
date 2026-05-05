import ModalsConfirmModal from "~/components/modals/ConfirmModal.vue";

/**
 * Opens a confirmation modal with the specified properties and returns a promise that resolves to a boolean
 * indicating whether the user confirmed or canceled the action.
 *
 * @example
 * ```ts
 * // Basic usage
 * const confirmed = await useConfirmModal({
 *   title: "Delete Item",
 *   body: "Are you sure you want to delete this item? This action cannot be undone.",
 *   confirmBtn: "Delete",
 *   cancelBtn: "Cancel",
 *   danger: true,
 * });
 *
 * if (confirmed) {
 *   // User clicked "Delete"
 *   await deleteItem();
 * }
 * ```
 *
 * @param props - The properties for the confirmation modal.
 * @param props.title - The title of the confirmation modal.
 * @param props.body - The body text of the confirmation modal.
 * @param props.confirmBtn - The text for the confirm button. Defaults to "Bestätigen".
 * @param props.cancelBtn - The text for the cancel button. Defaults to "Abbrechen".
 * @param props.danger - Whether the confirmation is dangerous (e.g. deleting something). The confirm button will be red if `true`.
 * @param props.noCancelOnClose - If `true`, closing the modal without clicking a button returns `undefined` instead of `false`.
 * @returns A promise that resolves to `true` if the user confirmed, `false` if the user canceled, or `undefined` if closed without action and `noCancelOnClose` is true.
 */
export async function useConfirmModal(props: {
  title: string;
  body: string;
  confirmBtn?: string;
  cancelBtn?: string;
  danger?: boolean;
  noCancelOnClose?: boolean;
}): Promise<boolean | undefined> {
  // oxlint-disable-next-line avoid-new
  return new Promise((resolve) => {
    const overlay = useOverlay();

    overlay.create(ModalsConfirmModal, {
      props: {
        ...props,
        onConfirm: () => resolve(true),
        onCancel: () => resolve(false),
        onClose: () => {
          if (props.noCancelOnClose) {
            resolve(undefined);
          }
        },
      },
      defaultOpen: true,
    });
  });
}
