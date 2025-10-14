import { z } from "zod";
import type { LucideIcon } from "lucide-react";

export const UserDataSchema = z.object({
  age: z.coerce.number().min(1, "Age is required.").max(120),
  habits: z
    .string()
    .min(10, "Please provide more details about your habits."),
  medicalHistory: z
    .string()
    .min(10, "Please provide more details about your medical history."),
  geneticInputs: z
    .string()
    .min(10, "Please provide more details about your genetic inputs."),
});

export type UserData = z.infer<typeof UserDataSchema>;

export type HealthEvent = {
  year: number;
  title: string;
  description: string;
  riskLevel: "low" | "medium" | "high";
  icon: React.ComponentType<{ className?: string }>;
};

export type DigitalTwinState = {
  status: "idle" | "loading" | "success" | "error";
  userData?: UserData;
  twinDescription?: string;
  riskSummary?: string;
  timeline?: HealthEvent[];
  error?: string | null;
};
