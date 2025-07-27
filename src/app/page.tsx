import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sparkles, Inbox, TrendingUp } from "lucide-react";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 relative overflow-hidden">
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
          <div className="bg-black/20 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl p-6 hover:bg-black/30 transition-all duration-300 w-64">
            <div className="flex items-center space-x-3 mb-3">
              <div>
                <h3 className="text-white font-semibold">FinChoice</h3>
                <p className="text-white/60 text-sm">
                  Smart guide for financial decisions
                </p>
              </div>
            </div>
          </div>

          <div className="bg-black/20 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl p-6 hover:bg-black/30 transition-all duration-300 w-64">
            <div className="flex items-center space-x-3 mb-3">
              <div>
                <h3 className="text-white font-semibold">FinChoice</h3>
                <p className="text-white/60 text-sm">
                  Smart guide for financial decisions
                </p>
              </div>
            </div>
          </div>

           <div className="bg-black/20 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl p-6 hover:bg-black/30 transition-all duration-300 w-64">
            <div className="flex items-center space-x-3 mb-3">
              <div>
                <h3 className="text-white font-semibold">FinChoice</h3>
                <p className="text-white/60 text-sm">
                  Smart guide for financial decisions
                </p>
              </div>
            </div>
          </div>
 <div className="bg-black/20 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl p-6 hover:bg-black/30 transition-all duration-300 w-64">
            <div className="flex items-center space-x-3 mb-3">
              <div>
                <h3 className="text-white font-semibold">FinChoice</h3>
                <p className="text-white/60 text-sm">
                  Smart guide for financial decisions
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
