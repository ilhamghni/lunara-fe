"use client";
import { Briefcase, AlertCircle, Activity } from "lucide-react";

export default function HealthScoreSummary() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
      <div className="bg-gradient-to-br from-white to-gray-50 border border-gray-200 rounded-xl p-4 shadow-sm">
        <div className="flex items-center mb-2">
          <Briefcase className="w-5 h-5 text-blue-500 mr-2" />
          <h5 className="text-gray-800 font-semibold">Financial Health</h5>
        </div>
        <p className="text-2xl font-bold text-gray-800">72/100</p>
        <p className="text-gray-600 text-sm">Grade: B • Risk: Moderate</p>
        <div className="mt-2">
          <span className="text-orange-500 text-xs">
            Perlu monitoring ketat
          </span>
        </div>
      </div>

      <div className="bg-gradient-to-br from-white to-gray-50 border border-gray-200 rounded-xl p-4 shadow-sm">
        <div className="flex items-center mb-2">
          <AlertCircle className="w-5 h-5 text-amber-500 mr-2" />
          <h5 className="text-gray-800 font-semibold">Business Alerts</h5>
        </div>
        <div className="space-y-1">
          <p className="text-red-500 text-xs">Revenue decline detected</p>
          <p className="text-orange-500 text-xs">Cash runway warning</p>
        </div>
        <p className="text-gray-600 text-xs mt-2">2 active alerts</p>
      </div>

      <div className="bg-gradient-to-br from-white to-gray-50 border border-gray-200 rounded-xl p-4 shadow-sm">
        <div className="flex items-center mb-2">
          <Activity className="w-5 h-5 text-purple-500 mr-2" />
          <h5 className="text-gray-800 font-semibold">AI Scenario</h5>
        </div>
        <div className="space-y-1">
          <div className="flex justify-between">
            <span className="text-gray-700 text-xs">Current Trajectory</span>
            <span className="text-red-500 text-xs">Declining</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-700 text-xs">Risk Assessment</span>
            <span className="text-orange-500 text-xs">Moderate</span>
          </div>
        </div>
        <p className="text-gray-600 text-xs mt-2">AI forecasting active</p>
      </div>
    </div>
  );
}
