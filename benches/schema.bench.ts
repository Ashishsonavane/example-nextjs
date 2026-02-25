import { bench, describe } from "vitest";
import { z } from "zod";

const formSchema = z.object({
  email: z.email({
    message: "Please enter a valid email address.",
  }),
});

const emptyFormSchema = z.object({});

describe("Zod schema validation", () => {
  bench("validate valid email", () => {
    formSchema.parse({ email: "user@example.com" });
  });

  bench("validate invalid email", () => {
    try {
      formSchema.parse({ email: "not-an-email" });
    } catch {
      // Expected validation error
    }
  });

  bench("validate empty form schema", () => {
    emptyFormSchema.parse({});
  });

  bench("validate email schema with safeParse", () => {
    formSchema.safeParse({ email: "user@example.com" });
  });

  bench("validate invalid email with safeParse", () => {
    formSchema.safeParse({ email: "not-an-email" });
  });
});
