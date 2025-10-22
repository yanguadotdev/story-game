'use client'
import { useEffect } from "react";
import { useZombieGame } from "./hooks/use-zombie-game";

export default function Home() {
  const { messages, input, isLoading } = useZombieGame()
  return (
    <div className="min-h-screen">
      Zoombie Apocalypsis Game
    </div>
  );
}
