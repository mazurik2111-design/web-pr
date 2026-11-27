import { z } from "zod";

const COURSES = ["JavaScript", "React", "Next.js", "Node.js"] as const;

const schema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Ім'я має містити щонайменше 2 символи")
    .max(60, "Занадто довге ім'я"),
  email: z.email("Введіть коректний email, наприклад name@example.com"),
  course: z.enum(COURSES, { error: "Оберіть курс зі списку" }),
  motivation: z
    .string()
    .trim()
    .min(10, "Опишіть мотивацію щонайменше 10 символами")
    .max(300, "Максимум 300 символів"),
  agree: z.literal("on", { error: "Потрібна згода на обробку даних" }),
});

export type FormState = {
  success: boolean;
  message: string;
  errors: {
    fullName?: string[];
    email?: string[];
    course?: string[];
    motivation?: string[];
    agree?: string[];
  };
  values: {
    fullName: string;
    email: string;
    course: string;
    motivation: string;
    agree: boolean;
  };
};

const emptyValues = {
  fullName: "",
  email: "",
  course: "",
  motivation: "",
  agree: false,
};

export async function registerAction(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const raw = {
    fullName: String(formData.get("fullName") ?? ""),
    email: String(formData.get("email") ?? ""),
    course: String(formData.get("course") ?? ""),
    motivation: String(formData.get("motivation") ?? ""),
    agree: String(formData.get("agree") ?? ""),
  };

  const result = schema.safeParse(raw);

  if (!result.success) {
    return {
      success: false,
      message: "Форму не надіслано. Виправте помилки та спробуйте ще раз.",
      errors: z.flattenError(result.error).fieldErrors,
      values: { ...raw, agree: raw.agree === "on" },
    };
  }

  return {
    success: true,
    message: `Дякуємо, ${result.data.fullName}! Вас зареєстровано на курс «${result.data.course}».`,
    errors: {},
    values: emptyValues,
  };
}
