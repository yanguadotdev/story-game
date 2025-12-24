"use client";
import { useEffect } from "react";
import { useZombieGame } from "./hooks/use-zombie-game";
import { GameLoader } from "./components/game-loader";
import { GameMessage } from "./components/game-message";

export default function Home() {
  const { messages, input, isLoading } = useZombieGame();
  return (
    <div className="min-h-screen p-8 max-w-xl mx-auto font-mono">
      {isLoading && <GameLoader />}

      {messages.map((message, index) => (
        <GameMessage key={message.id} message={message} />
      ))}
    </div>
  );
}
