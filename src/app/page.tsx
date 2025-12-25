"use client";
import { useZombieGame } from "./hooks/use-zombie-game";
import { GameLoader } from "./components/game-loader";
import { GameMessage } from "./components/game-message";
import { GameInput } from "./components/game-input";

export default function Home() {
  const { messages, input, isLoading, handleSubmit, handleInputChange } =
    useZombieGame();
  return (
    <div className="min-h-screen p-8 max-w-xl mx-auto font-mono">
      {isLoading && <GameLoader />}

      {messages.map((message) => (
        <GameMessage key={message.id} message={message} />
      ))}

      <GameInput
        input={input}
        isLoading={isLoading}
        onSubmit={handleSubmit}
        onInputChange={handleInputChange}
      />
    </div>
  );
}
