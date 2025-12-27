"use client";
import { useZombieGame } from "./hooks/use-zombie-game";
import { GameLoader } from "./components/game-loader";
import { GameMessage } from "./components/game-message";
import { GameInput } from "./components/game-input";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";

export default function Home() {
  const { messages, input, isLoading, handleSubmit, handleInputChange } =
    useZombieGame();
  return (
    <div className="h-screen p-4 pb-20 max-w-xl mx-auto font-mono relative overflow-hidden">
      <Conversation className="h-full overflow-y-auto conversation">
        <ConversationContent>
          {messages.map((message) => (
            <GameMessage key={message.id} message={message} />
          ))}
          {isLoading && <GameLoader />}
        </ConversationContent>

        <ConversationScrollButton className="cursor-pointer" />
      </Conversation>

      <GameInput
        input={input}
        isLoading={isLoading}
        onSubmit={handleSubmit}
        onInputChange={handleInputChange}
      />
    </div>
  );
}
