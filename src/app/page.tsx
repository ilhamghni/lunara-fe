import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Sparkles, Inbox } from "lucide-react";

export default function Home() {
  return (
    <div className="p-4 flex flex-col space-y-4 w-full">
      <div className="flex flex-row items-center justify-between ">
        <div className="flex flex-row items-center space-x-4">
          <SidebarTrigger className="cursor-pointer" />
          <h1 className="text-4xl font-bold text-black">Dashboard</h1>
        </div>
        <Button variant="ghost" className="cursor-pointer">
          <Inbox className="cursor-pointer" />
        </Button>
      </div>

      <div>
        <p className="text-xl font-semibold tracking-wide">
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
        <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl border border-white/15 rounded-2xl shadow-2xl p-6 hover:from-white/15 hover:to-white/8 transition-all duration-300">
          <h3>Sales Analytics</h3>
          <p className="text-black/70 text-sm">
            Glass effect with gradient background for more depth.
          </p>
        </div>

        <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl border border-white/15 rounded-2xl shadow-2xl p-6 hover:from-white/15 hover:to-white/8 transition-all duration-300">
          <h3>Business Forecast</h3>
          <p className="text-black/70 text-sm">
            Glass effect with gradient background for more depth.
          </p>
        </div>

        <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl border border-white/15 rounded-2xl shadow-2xl p-6 hover:from-white/15 hover:to-white/8 transition-all duration-300">
          <h3>Income and Expenses</h3>
          <div className="flex flex-col">
            <div className="flex flex-col">
              <p>Nett</p>
              <p>Rp400.000</p>
            </div>
            <div className="flex flex-row space-x-12">
              <div className="flex flex-col">
                <p>Nett</p>
                <p>Rp400.000</p>
              </div>
              <div className="flex flex-col">
                <p>Nett</p>
                <p>Rp400.000</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl border border-white/15 rounded-2xl shadow-2xl p-6 hover:from-white/15 hover:to-white/8 transition-all duration-300">
          <h3>FinSense Chat and Tools</h3>
          <p className="text-black/70 text-sm">
            Glass effect with gradient background for more depth.
          </p>
        </div>
      </div>
    </div>
  );
}
