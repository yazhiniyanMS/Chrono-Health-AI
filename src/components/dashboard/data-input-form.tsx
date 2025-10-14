"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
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
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { UserDataSchema } from "@/lib/types";

type DataInputFormProps = {
  onSubmit: (data: z.infer<typeof UserDataSchema>) => void;
  isSubmitting: boolean;
};

export function DataInputForm({ onSubmit, isSubmitting }: DataInputFormProps) {
  const form = useForm<z.infer<typeof UserDataSchema>>({
    resolver: zodResolver(UserDataSchema),
    defaultValues: {
      age: 35,
      habits: "Regular exercise (3-4 times a week), non-smoker, social drinker.",
      medicalHistory: "No chronic illnesses. Seasonal allergies.",
      geneticInputs: "No known major genetic risks from family history.",
    },
  });

  return (
    <Card className="w-full max-w-2xl">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardHeader>
            <CardTitle>Create Your Digital Twin</CardTitle>
            <CardDescription>
              Provide your information to generate a personalized health
              forecast.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="age"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Age</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 35" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="habits"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Habits</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., Smoker, exercise frequency, diet..."
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Describe your lifestyle, diet, and exercise habits.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="medicalHistory"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Medical History</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., Any past surgeries, chronic conditions, allergies..."
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Include relevant past and current medical conditions.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="geneticInputs"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Genetic Inputs</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., Family history of diseases, results from genetic tests..."
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Provide any known genetic information or family history.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isSubmitting} className="w-full">
              {isSubmitting && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              {isSubmitting ? "Generating..." : "Generate Digital Twin"}
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
