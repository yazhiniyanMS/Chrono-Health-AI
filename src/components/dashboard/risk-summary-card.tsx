"use client";
import { ShieldAlert } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type RiskSummaryCardProps = {
  summary: string;
};

export function RiskSummaryCard({ summary }: RiskSummaryCardProps) {
  return (
    <Card>
      <CardHeader className="pb-4">
        <ShieldAlert className="h-8 w-8 mb-2 text-destructive" />
        <CardTitle>Key Risk Summary</CardTitle>
        <CardDescription>
          The most significant potential health risks identified.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-relaxed text-muted-foreground">{summary}</p>
      </CardContent>
    </Card>
  );
}
