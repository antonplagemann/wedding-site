import { z } from "zod";
import { createInvitation } from "../../../utils/model";
import { generateSecret } from "../../../utils";

const createSchema = z.object({
  internal_title: z.string().min(1),
  invitation_greeting: z.string().min(1),
  invitation_text: z.string().optional().default(""),
  guest_names: z.array(z.string().min(1)).min(1),
});

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const validated = createSchema.parse(body);

  const invite_code = generateSecret();

  const id = createInvitation({
    internal_title: validated.internal_title,
    invitation_greeting: validated.invitation_greeting,
    invitation_text: validated.invitation_text,
    invite_code,
    guest_names: JSON.stringify(validated.guest_names),
  });

  return { success: true, id, invite_code };
});
