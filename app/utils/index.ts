export async function sleep(ms: number) {
  // oxlint-disable-next-line avoid-new
  return new Promise((resolve) => setTimeout(resolve, ms));
}
