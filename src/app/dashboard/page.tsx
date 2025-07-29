"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sparkles, Inbox, MoveUp } from "lucide-react";
import Link from "next/link";

const miniChartData = [
  { day: "Mon", value: 120 },
  { day: "Tue", value: 180 },
  { day: "Wed", value: 95 },
  { day: "Thu", value: 220 },
  { day: "Fri", value: 160 },
  { day: "Sat", value: 290 },
  { day: "Sun", value: 240 },
];

interface ChartDataItem {
  day: string;
  value: number;
}

// Define the component props type
interface CSSMiniChartProps {
  data: ChartDataItem[];
}

const CSSMiniChart = ({ data }: CSSMiniChartProps) => {
  const maxValue = Math.max(...data.map((d) => d.value));

  return (
    <div className="flex items-end space-x-1 h-10 mt-2">
      {data.map((item, index) => (
        <div
          key={index}
          className="bg-blue-400 rounded-t-sm flex-1"
          style={{
            height: `${(item.value / maxValue) * 250}%`,
            minHeight: "4px",
          }}
        />
      ))}
    </div>
  );
};

const Dashboard = () => {
  return (
    <div className="pl-10">
      <div className="p-4 flex flex-col space-y-4 w-full">
        <div className="flex flex-row items-center justify-between ">
          <div className="flex flex-row items-center space-x-4">
            <h1 className="text-4xl font-bold text-white">Dashboard</h1>
          </div>
          <Button variant="ghost" className="cursor-pointer">
            <Inbox className="cursor-pointer" />
          </Button>
        </div>

        <div>
          <p className="text-xl text-white/60 font-semibold tracking-wide">
            Quick sales insights ask atos now.
          </p>
          <div className="relative mt-2">
            <Sparkles className="absolute left-3 top-1/2 -translate-y-1/2 text-white w-5 h-5" />
            <Input
              placeholder="Bagaimana penjualan hari ini"
              className="pl-10 border rounded-xl bg-gradient-to-r from-gray-800/40 to-gray-700/40 w-full"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-10 gap-x-10 items-stretch">
          <Link href="/sales-analytics">
            <div className="bg-black/20 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl p-6 hover:bg-black/30 transition-all duration-300 h-full">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-full flex flex-col space-y-20">
                  <h3 className="text-white font-semibold text-xl pb-4">Sales Analytics</h3>
                  <CSSMiniChart data={miniChartData} />
                </div>
              </div>
            </div>
          </Link>

          <Link href="/strategic-finance">
            <div className="bg-black/20 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl p-6 hover:bg-black/30 transition-all duration-300 h-full">
              <div className="flex items-center space-x-3 mb-3">
                <div>
                  <h3 className="text-white font-semibold text-xl pb-4">
                    Strategic Finance
                  </h3>
                  <p className="text-white/60 text-sm">
                    Smart guide for financial decisions
                  </p>
                </div>
              </div>
            </div>
          </Link>

          <Link href="/money-management">
            <div className="bg-black/20 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl p-6 hover:bg-black/30 transition-all duration-300 h-full">
              <div className="flex items-center space-x-3 mb-3">
                <div className="flex flex-col space-y-4">
                  <h3 className="text-white font-semibold text-xl pb-4">
                    Income and Expenses
                  </h3>
                  <div className="flex flex-col space-y-4">
                    <div className="flex flex-col space-y-1">
                      <p className="text-white/60 text-sm">Nett</p>
                      <div className="flex flex-row items-center">
                        <MoveUp className="text-green-500"/>
                        <p className="text-green-500 text-3xl"> Rp400.000,00</p>
                      </div>
                    </div>

                    <div className="flex flex-row space-x-4">
                      <div className="flex flex-col space-y-1">
                        <p className="text-white/60 text-sm">Income</p>
                        <p className="text-2xl"> Rp400.000,00</p>
                      </div>
                      <div className="flex flex-col space-y-1">
                        <p className="text-white/60 text-sm">Expense</p>
                        <p className="text-2xl"> Rp400.000,00</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Link>

          <Link href="/ask-atos">
            <div className="bg-black/20 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl p-6 hover:bg-black/30 transition-all duration-300 h-full">
              <div className="flex items-center space-x-3 mb-3">
                <div className="flex flex-col space-y-4">
                  <h3 className="text-white font-semibold text-xl pb-4">
                    FinSense Chat and tools
                  </h3>
                  <div className="bg-black/20 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl p-6 hover:bg-black/30 transition-all duration-300">
                    <p>
                      {`Hi, it's Atos. Im your go-to for easy financial insights
                      and stress-free decisions.`}
                    </p>
                  </div>
                  <div className="flex flex-row space-x-4">
                    <div className="bg-black/20 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl p-6 hover:bg-black/30 transition-all duration-300">
                      <div className="flex flex-col">
                        <p>FinChoice</p>
                        <p>Smart guide for smart decision</p>
                      </div>
                    </div>
                    <div className="bg-black/20 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl p-6 hover:bg-black/30 transition-all duration-300">
                      <div className="flex flex-col">
                        <p>XXXXXX</p>
                        <p>XXXXX</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
