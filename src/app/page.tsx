"use client";
import React, { useReducer } from "react";
import {
  Activity,
  HeartPulse,
  Dna,
  FileText,
  User,
  PanelLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DataInputForm } from "@/components/dashboard/data-input-form";
import { DigitalTwinCard } from "@/components/dashboard/digital-twin-card";
import { RiskSummaryCard } from "@/components/dashboard/risk-summary-card";
import { HealthTimeline } from "@/components/dashboard/health-timeline";
import { DrugResponseCard } from "@/components/dashboard/drug-response-card";
import { AppLogo } from "@/components/icons";
import type { DigitalTwinState, UserData } from "@/lib/types";
import { generateTwinAction } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";

type Action =
  | { type: "START_GENERATION"; payload: UserData }
  | {
      type: "GENERATION_SUCCESS";
      payload: {
        twinDescription: string;
        riskSummary: string;
        timeline: any[];
      };
    }
  | { type: "GENERATION_ERROR"; payload: string }
  | { type: "RESET" };

const initialState: DigitalTwinState = {
  status: "idle",
};

function reducer(state: DigitalTwinState, action: Action): DigitalTwinState {
  switch (action.type) {
    case "START_GENERATION":
      return { ...initialState, status: "loading", userData: action.payload };
    case "GENERATION_SUCCESS":
      return {
        ...state,
        status: "success",
        twinDescription: action.payload.twinDescription,
        riskSummary: action.payload.riskSummary,
        timeline: action.payload.timeline,
      };
    case "GENERATION_ERROR":
      return { status: "error", error: action.payload };
    case "RESET":
      return initialState;
    default:
      return state;
  }
}

export default function Home() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { toast } = useToast();

  const handleFormSubmit = async (data: UserData) => {
    dispatch({ type: "START_GENERATION", payload: data });
    const result = await generateTwinAction(data);
    if (result.success) {
      dispatch({ type: "GENERATION_SUCCESS", payload: result.data });
    } else {
      dispatch({ type: "GENERATION_ERROR", payload: result.error });
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: result.error,
      });
    }
  };

  const handleReset = () => {
    dispatch({ type: "RESET" });
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6 py-2">
        <div className="flex items-center gap-2">
          <AppLogo className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-semibold tracking-tight">
            ChronoHealth AI
          </h1>
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
        {state.status === "idle" || state.status === "error" ? (
          <div className="flex flex-1 items-center justify-center">
            <DataInputForm
              isSubmitting={state.status === "loading"}
              onSubmit={handleFormSubmit}
            />
          </div>
        ) : state.status === "loading" ? (
          <div className="flex flex-1 items-center justify-center">
            <Card className="w-full max-w-2xl">
              <CardHeader>
                <CardTitle>Generating Your Digital Twin...</CardTitle>
                <CardDescription>
                  Our AI is analyzing your data to create your personalized health
                  forecast. This may take a moment.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col items-center justify-center space-y-4 p-12">
                <Dna className="h-16 w-16 animate-spin text-primary" />
                <p className="text-muted-foreground">Building biological model...</p>
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-2">
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              <Card className="sm:col-span-2">
                <CardHeader className="pb-3 flex-row items-center justify-between">
                  <div>
                    <CardTitle>Your Digital Twin</CardTitle>
                    <CardDescription className="max-w-lg text-balance leading-relaxed pt-2">
                      A dynamic, data-driven replica of your body.
                    </CardDescription>
                  </div>
                  <Button variant="outline" size="sm" onClick={handleReset}>
                    Create New
                  </Button>
                </CardHeader>
              </Card>
              {state.twinDescription && (
                <DigitalTwinCard description={state.twinDescription} />
              )}
              {state.riskSummary && (
                <RiskSummaryCard summary={state.riskSummary} />
              )}
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {state.timeline && <HealthTimeline events={state.timeline} />}
              {state.userData && (
                <DrugResponseCard userData={state.userData} />
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
