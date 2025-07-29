"use client";

import { Input } from "@/components/ui/input";
import { Sparkles } from "lucide-react";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import React from "react";

export const description = "An interactive bar chart";

const chartData = [
  { date: "2024-04-01", food: 222, drink: 150 },
  { date: "2024-04-02", food: 97,  drink: 180 },
  { date: "2024-04-03", food: 167, drink: 120 },
  { date: "2024-04-04", food: 242, drink: 260 },
  { date: "2024-04-05", food: 373, drink: 290 },
  { date: "2024-04-06", food: 301, drink: 340 },
  { date: "2024-04-07", food: 245, drink: 180 },
  { date: "2024-04-08", food: 409, drink: 320 },
  { date: "2024-04-09", food: 59,  drink: 110 },
  { date: "2024-04-10", food: 261, drink: 190 },
  { date: "2024-04-11", food: 327, drink: 350 },
  { date: "2024-04-12", food: 292, drink: 210 },
  { date: "2024-04-13", food: 342, drink: 380 },
  { date: "2024-04-14", food: 137, drink: 220 },
  { date: "2024-04-15", food: 120, drink: 170 },
  { date: "2024-04-16", food: 138, drink: 190 },
  { date: "2024-04-17", food: 446, drink: 360 },
  { date: "2024-04-18", food: 364, drink: 410 },
  { date: "2024-04-19", food: 243, drink: 180 },
  { date: "2024-04-20", food: 89,  drink: 150 },
  { date: "2024-04-21", food: 137, drink: 200 },
  { date: "2024-04-22", food: 224, drink: 170 },
  { date: "2024-04-23", food: 138, drink: 230 },
  { date: "2024-04-24", food: 387, drink: 290 },
  { date: "2024-04-25", food: 215, drink: 250 },
  { date: "2024-04-26", food: 75,  drink: 130 },
  { date: "2024-04-27", food: 383, drink: 420 },
  { date: "2024-04-28", food: 122, drink: 180 },
  { date: "2024-04-29", food: 315, drink: 240 },
  { date: "2024-04-30", food: 454, drink: 380 },
  { date: "2024-05-01", food: 165, drink: 220 },
  { date: "2024-05-02", food: 293, drink: 310 },
  { date: "2024-05-03", food: 247, drink: 190 },
  { date: "2024-05-04", food: 385, drink: 420 },
  { date: "2024-05-05", food: 481, drink: 390 },
  { date: "2024-05-06", food: 498, drink: 520 },
  { date: "2024-05-07", food: 388, drink: 300 },
  { date: "2024-05-08", food: 149, drink: 210 },
  { date: "2024-05-09", food: 227, drink: 180 },
  { date: "2024-05-10", food: 293, drink: 330 },
  { date: "2024-05-11", food: 335, drink: 270 },
  { date: "2024-05-12", food: 197, drink: 240 },
  { date: "2024-05-13", food: 197, drink: 160 },
  { date: "2024-05-14", food: 448, drink: 490 },
  { date: "2024-05-15", food: 473, drink: 380 },
  { date: "2024-05-16", food: 338, drink: 400 },
  { date: "2024-05-17", food: 499, drink: 420 },
  { date: "2024-05-18", food: 315, drink: 350 },
  { date: "2024-05-19", food: 235, drink: 180 },
  { date: "2024-05-20", food: 177, drink: 230 },
  { date: "2024-05-21", food: 82,  drink: 140 },
  { date: "2024-05-22", food: 81,  drink: 120 },
  { date: "2024-05-23", food: 252, drink: 290 },
  { date: "2024-05-24", food: 294, drink: 220 },
  { date: "2024-05-25", food: 201, drink: 250 },
  { date: "2024-05-26", food: 213, drink: 170 },
  { date: "2024-05-27", food: 420, drink: 460 },
  { date: "2024-05-28", food: 233, drink: 190 },
  { date: "2024-05-29", food: 78,  drink: 130 },
  { date: "2024-05-30", food: 340, drink: 280 },
  { date: "2024-05-31", food: 178, drink: 230 },
  { date: "2024-06-01", food: 178, drink: 200 },
  { date: "2024-06-02", food: 470, drink: 410 },
  { date: "2024-06-03", food: 103, drink: 160 },
  { date: "2024-06-04", food: 439, drink: 380 },
  { date: "2024-06-05", food: 88,  drink: 140 },
  { date: "2024-06-06", food: 294, drink: 250 },
  { date: "2024-06-07", food: 323, drink: 370 },
  { date: "2024-06-08", food: 385, drink: 320 },
  { date: "2024-06-09", food: 438, drink: 480 },
  { date: "2024-06-10", food: 155, drink: 200 },
  { date: "2024-06-11", food: 92,  drink: 150 },
  { date: "2024-06-12", food: 492, drink: 420 },
  { date: "2024-06-13", food: 81,  drink: 130 },
  { date: "2024-06-14", food: 426, drink: 380 },
  { date: "2024-06-15", food: 307, drink: 350 },
  { date: "2024-06-16", food: 371, drink: 310 },
  { date: "2024-06-17", food: 475, drink: 520 },
  { date: "2024-06-18", food: 107, drink: 170 },
  { date: "2024-06-19", food: 341, drink: 290 },
  { date: "2024-06-20", food: 408, drink: 450 },
  { date: "2024-06-21", food: 169, drink: 210 },
  { date: "2024-06-22", food: 317, drink: 270 },
  { date: "2024-06-23", food: 480, drink: 530 },
  { date: "2024-06-24", food: 132, drink: 180 },
  { date: "2024-06-25", food: 141, drink: 190 },
  { date: "2024-06-26", food: 434, drink: 380 },
  { date: "2024-06-27", food: 448, drink: 490 },
  { date: "2024-06-28", food: 149, drink: 200 },
  { date: "2024-06-29", food: 103, drink: 160 },
  { date: "2024-06-30", food: 446, drink: 400 },

  
];

type ChartKey = "food" | "drink";

const chartConfig: Record<ChartKey, { label: string; color: string }>  = {
  food: {
    label: "Food",
    color: "#2563eb",
  },
  drink: {
    label: "Drink",
    color: "#60a5fa",
  },
} satisfies ChartConfig;

const SalesAnalytics = () => {
  const [activeChart, setActiveChart] =
    React.useState<keyof typeof chartConfig>("food");

  const total = React.useMemo(
    () => ({
      food: chartData.reduce((acc, curr) => acc + curr.food, 0),
      drink: chartData.reduce((acc, curr) => acc + curr.drink, 0),
    }),
    []
  );

  return (
    <div className="pl-10 p-6 z-10 relative">
      <div className="flex flex-row justify-between items-center mb-8 space-x-4">
        <div className="">
          <h1 className="text-4xl font-bold text-white">Sales Analytics</h1>

          <p className="text-white/60 text-sm mt-2 ">
            Gain immediate on your sales performance through intuitive
            visualizations and AI-Powered chart generation
          </p>

          <p className="text-white mt-3">
            Simply ask, Get data explained and visualization generated by Atos.
          </p>
        </div>
      </div>
      <div className="relative mt-2">
        <Sparkles className="absolute left-3 top-1/2 -translate-y-1/2 text-white w-5 h-5" />
        <Input
          placeholder="Bagaimana penjualan hari ini"
          className="pl-10 border rounded-xl bg-gradient-to-r from-gray-800/40 to-gray-700/40 w-full"
        />
      </div>
      <div className="flex flex-col w-full h-64 pt-10">
        <Card className="py-0">
          <CardHeader className="flex flex-col items-stretch border-b !p-0 sm:flex-row">
            <div className="flex flex-1 flex-col justify-center gap-1 px-6 pt-4 pb-3 sm:!py-0">
              <CardTitle>Bar Chart - Interactive</CardTitle>
              <CardDescription>
                Total food & drink sold over the past 3 months
              </CardDescription>
            </div>
            <div className="flex">
              {["food", "drink"].map((key) => {
                const chart = key as keyof typeof chartConfig;
                return (
                  <button
                    key={chart}
                    data-active={activeChart === chart}
                    className="data-[active=true]:bg-muted/50 relative z-30 flex flex-1 flex-col justify-center gap-1 border-t px-6 py-4 text-left even:border-l sm:border-t-0 sm:border-l sm:px-8 sm:py-6"
                    onClick={() => setActiveChart(chart)}
                  >
                    <span className="text-muted-foreground text-xs">
                      {chartConfig[chart].label}
                    </span>
                    <span className="text-lg leading-none font-bold sm:text-3xl">
                      {total[key as keyof typeof total].toLocaleString("en-US")}
                    </span>
                  </button>
                );
              })}
            </div>
          </CardHeader>
          <CardContent className="px-2 sm:p-6">
            <ChartContainer
              config={chartConfig}
              className="aspect-auto h-[250px] w-full"
            >
              <BarChart
                accessibilityLayer
                data={chartData}
                margin={{
                  left: 12,
                  right: 12,
                }}
              >
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="date"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  minTickGap={32}
                  tickFormatter={(value) => {
                    const date = new Date(value);
                    return date.toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    });
                  }}
                />
                <ChartTooltip
                  content={
                    <ChartTooltipContent
                      className="w-[150px]"
                      nameKey="views"
                      labelFormatter={(value) => {
                        return new Date(value).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        });
                      }}
                    />
                  }
                />
                <Bar
                  dataKey={activeChart}
                  fill={chartConfig[activeChart].color}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SalesAnalytics;
