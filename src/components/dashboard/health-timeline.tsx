"use client";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { HealthEvent } from "@/lib/types";
import { cn } from "@/lib/utils";

type HealthTimelineProps = {
  events: HealthEvent[];
};

const riskColors = {
  low: "bg-green-500",
  medium: "bg-yellow-500",
  high: "bg-destructive",
};

export function HealthTimeline({ events }: HealthTimelineProps) {
  return (
    <Card className="md:col-span-2 lg:col-span-1 xl:col-span-1">
      <CardHeader>
        <CardTitle>Health Timeline Forecast</CardTitle>
        <CardDescription>
          Predictive simulations of your biological evolution.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative pl-6">
          <div className="absolute left-6 top-0 h-full w-0.5 bg-border -translate-x-1/2"></div>
          <div className="space-y-8">
            {events.map((event, index) => (
              <div
                key={index}
                className="relative flex items-start animate-in fade-in-0 slide-in-from-left-4"
                style={{ animationDelay: `${index * 150}ms`, animationFillMode: 'both' }}
              >
                <div
                  className={cn(
                    "absolute left-0 top-1 h-3 w-3 rounded-full -translate-x-1/2",
                    riskColors[event.riskLevel]
                  )}
                ></div>
                <div className="pl-6">
                  <div className="flex items-center gap-4">
                    <Badge variant="outline" className="text-sm font-semibold">
                      {event.year}
                    </Badge>
                    <h3 className="font-semibold">{event.title}</h3>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {event.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
