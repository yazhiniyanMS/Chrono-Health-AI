"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Beaker, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { forecastDrugAction } from "@/app/actions";
import type { UserData } from "@/lib/types";

type DrugResponseCardProps = {
  userData: UserData;
};

const formSchema = z.object({
  drugName: z.string().min(2, "Drug name is required."),
  yearsInAdvance: z.coerce.number().min(1, "Years must be at least 1.").max(50),
});

export function DrugResponseCard({ userData }: DrugResponseCardProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [forecast, setForecast] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      drugName: "Metformin",
      yearsInAdvance: 10,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setForecast(null);
    const result = await forecastDrugAction(
      userData,
      values.drugName,
      values.yearsInAdvance
    );
    if (result.success) {
      setForecast(result.data.forecast);
    } else {
      setError(result.error);
    }
    setIsLoading(false);
  }

  return (
    <Card>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardHeader>
            <CardTitle>Personalized Drug Response</CardTitle>
            <CardDescription>
              Forecast the potential effects of a drug on your future self.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="drugName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Drug Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Atorvastatin" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="yearsInAdvance"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Years in Advance</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 10" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {forecast && (
              <div className="pt-4">
                <h4 className="font-semibold flex items-center gap-2">
                  <Beaker className="h-5 w-5 text-accent" />
                  Forecasted Response
                </h4>
                <p className="text-sm text-muted-foreground mt-2 p-4 bg-muted/50 rounded-lg">
                  {forecast}
                </p>
              </div>
            )}
             {error && (
              <p className="text-sm font-medium text-destructive">{error}</p>
            )}
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isLoading ? "Forecasting..." : "Forecast Response"}
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
