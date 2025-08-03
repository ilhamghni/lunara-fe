"use client";
import { useState } from "react";
import AskAtosHeader from "./components/AskAtosHeader";
import AskAtosFeatureCard from "./components/AskAtosFeatureCard";
import AskAtosChatInput from "./components/AskAtosChatInput";
import AskAtosRecentChats from "./components/AskAtosRecentChats";
import AskAtosTools from "./components/AskAtosTools";
import { Chat } from "./types";

export default function AskAtosManager() {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleNewChat = (chat: Chat) => {
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <div className="">
      <div className="relative z-10 p-6 pl-10">
        <AskAtosHeader />
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-bold text-white mb-4">
              {`Hi, it's Atos`} <span className="text-4xl">👋</span>
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              {`I'm`} your go-to for easy financial insights and stress-free
              decisions.
            </p>
          </div>
          <AskAtosFeatureCard />
          <AskAtosChatInput onNewChat={handleNewChat} />
          <AskAtosRecentChats key={refreshKey} />
          <AskAtosTools />
        </div>
      </div>
    </div>
  );
}
