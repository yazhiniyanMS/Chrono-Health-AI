"use client";
import { UserCog } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type DigitalTwinCardProps = {
  description: string;
};

export function DigitalTwinCard({ description }: DigitalTwinCardProps) {
  return (
    <Card>
      <CardHeader className="pb-4">
        <UserCog className="h-8 w-8 mb-2 text-accent" />
        <CardTitle>Initial Profile</CardTitle>
        <CardDescription>
          A summary of your digital twin based on your inputs.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
