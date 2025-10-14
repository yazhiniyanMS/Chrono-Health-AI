"use server";

import { generateInitialTwinDescription } from "@/ai/flows/generate-initial-twin-description";
import { summarizeHealthRisks } from "@/ai/flows/summarize-health-risks";
import { forecastDrugResponse } from "@/ai/flows/forecast-drug-response";
import type { UserData } from "@/lib/types";
import { UserDataSchema } from "@/lib/types";

import { HeartPulse, ShieldAlert, Bone, Brain, Activity } from "lucide-react";

const MOCK_HEALTH_EVENTS = [
  {
    year: 5,
    title: "Increased Cardiovascular Strain",
    description: "Simulations indicate a 15% higher likelihood of developing hypertension based on current habits.",
    riskLevel: "medium",
    icon: HeartPulse,
  },
  {
    year: 10,
    title: "Peak Fitness Potential",
    description: "With consistent exercise, your VO2 max could see a significant improvement, enhancing overall stamina.",
    riskLevel: "low",
    icon: Activity,
  },
  {
    year: 15,
    title: "Genetic Predisposition Alert: Osteoporosis",
    description: "Genetic markers suggest a predisposition. Proactive measures like calcium intake and weight-bearing exercise are advised.",
    riskLevel: "medium",
    icon: Bone,
  },
  {
    year: 20,
    title: "High Risk: Type 2 Diabetes",
    description: "Your current trajectory points to a high probability of developing insulin resistance. Immediate lifestyle changes are critical.",
    riskLevel: "high",
    icon: ShieldAlert,
  },
  {
    year: 25,
    title: "Cognitive Function Resilience",
    description: "Simulations show strong potential for maintaining high cognitive function well into your later years.",
    riskLevel: "low",
    icon: Brain,
  },
];

export async function generateTwinAction(data: UserData) {
  const validation = UserDataSchema.safeParse(data);
  if (!validation.success) {
    return { success: false, error: "Invalid input data." };
  }

  try {
    const [twinDescriptionData] = await Promise.all([
      generateInitialTwinDescription(validation.data),
    ]);

    const timelineString = MOCK_HEALTH_EVENTS.map(
      (e) => `In ${e.year} years: ${e.title} - ${e.description} (Risk: ${e.riskLevel})`
    ).join("\n");

    const riskSummaryData = await summarizeHealthRisks({ healthTimeline: timelineString });

    const timelineWithIcons = MOCK_HEALTH_EVENTS.map(event => ({
        ...event,
        year: new Date().getFullYear() + event.year
    }));

    return {
      success: true,
      data: {
        twinDescription: twinDescriptionData.twinDescription,
        riskSummary: riskSummaryData.summary,
        timeline: timelineWithIcons,
      },
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      error: "Failed to generate digital twin. Please try again later.",
    };
  }
}

export async function forecastDrugAction(
  data: UserData,
  drugName: string,
  yearsInAdvance: number
) {
  const validation = UserDataSchema.safeParse(data);
  if (!validation.success) {
    return { success: false, error: "Invalid user data." };
  }

  if (!drugName || !yearsInAdvance) {
    return { success: false, error: "Drug name and years are required." };
  }

  try {
    const forecastData = await forecastDrugResponse({
      ...validation.data,
      geneticInformation: validation.data.geneticInputs,
      drugName,
      yearsInAdvance,
    });

    return {
      success: true,
      data: {
        forecast: forecastData.forecast,
      },
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      error: "Failed to forecast drug response. Please try again later.",
    };
  }
}
