import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sparkles, Inbox } from "lucide-react";
import Link from "next/link";

const Home = () => {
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

        <div className="grid grid-cols-2 gap-4">
          <Link href="/sales-analytics">
            <div className="bg-black/20 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl p-6 hover:bg-black/30 transition-all duration-300 w-64">
              <div className="flex items-center space-x-3 mb-3">
                <div>
                  <h3 className="text-white font-semibold">Sales Analytics</h3>
                  <p className="text-white/60 text-sm">
                    Smart guide for financial decisions
                  </p>
                </div>
              </div>
            </div>
          </Link>

          <Link href="/strategic-finance">
            <div className="bg-black/20 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl p-6 hover:bg-black/30 transition-all duration-300 w-64">
              <div className="flex items-center space-x-3 mb-3">
                <div>
                  <h3 className="text-white font-semibold">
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
            <div className="bg-black/20 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl p-6 hover:bg-black/30 transition-all duration-300 w-64">
              <div className="flex items-center space-x-3 mb-3">
                <div>
                  <h3 className="text-white font-semibold">
                    Income and Expenses
                  </h3>
                  <div className="flex flex-col space-y-2">
                    <div className="flex flex-col space-y-1">
                      <p className="text-white/60 text-sm">Nett</p>
                      <p> Rp400.000,00</p>
                    </div>

                    <div className="flex flex-row space-x-4">
                      <div className="flex flex-col space-y-1">
                        <p className="text-white/60 text-sm">Income</p>
                        <p> Rp400.000,00</p>
                      </div>
                      <div className="flex flex-col space-y-1">
                        <p className="text-white/60 text-sm">Expense</p>
                        <p> Rp400.000,00</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Link>

          <Link href="/ask-atos">
            <div className="bg-black/20 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl p-6 hover:bg-black/30 transition-all duration-300 w-64">
              <div className="flex items-center space-x-3 mb-3">
                <div>
                  <h3 className="text-white font-semibold">
                    FinSense Chat and tools
                  </h3>
                  <p className="text-white/60 text-sm">
                    Smart guide for financial decisions
                  </p>
                </div>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
