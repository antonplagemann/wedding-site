import { getAllContributions } from "../../../utils/model";

export default defineEventHandler(async () => {
  const contributions = getAllContributions();
  return {
    contributions,
  } as const;
});
