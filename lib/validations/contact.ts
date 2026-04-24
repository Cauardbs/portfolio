import { z } from "zod";

export const contactSchemaBase = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email(),
  message: z.string().min(10).max(2000),
});

export type ContactPayload = z.infer<typeof contactSchemaBase>;

type ValidationLabels = {
  nameMin: string;
  emailInvalid: string;
  messageMin: string;
  messageMax: string;
};

export function makeContactSchema(labels: ValidationLabels) {
  return z.object({
    name: z.string().min(2, labels.nameMin).max(120, labels.nameMin),
    email: z.string().email(labels.emailInvalid),
    message: z
      .string()
      .min(10, labels.messageMin)
      .max(2000, labels.messageMax),
  });
}
