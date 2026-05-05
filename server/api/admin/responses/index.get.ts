import { getAllResponses } from "../../../utils/model";

export default defineEventHandler(async () => {
  const responses = getAllResponses();
  return {
    responses,
  } as const;
});
