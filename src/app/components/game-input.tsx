import {
  PromptInput,
  PromptInputTextarea,
  PromptInputSubmit,
  type PromptInputMessage,
} from "@/components/ai-elements/prompt-input";
import { UI_MESSAGES } from "@/lib/consts";

interface GameInputProps {
  input: string;
  onInputChange: (input: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onSubmit: (
    message: PromptInputMessage,
    e: React.FormEvent<HTMLFormElement>,
  ) => void;
  isLoading: boolean;
}

export function GameInput({
  input,
  onInputChange,
  onSubmit,
  isLoading,
}: GameInputProps) {
  const inputTrimmed = input.trim();
  const inputSubmitIsDisabled = isLoading || inputTrimmed.length === 0;

  return (
    <PromptInput
      onSubmit={onSubmit}
      className="absolute bottom-4 inset-x-0 bg-black/25 backdrop-blur-sm max-w-2xl left-1/2 -translate-x-1/2"
    >
      <PromptInputTextarea
        value={input}
        placeholder={UI_MESSAGES.PLACEHOLDERS.INPUT}
        onChange={onInputChange}
        disabled={isLoading}
      />
      <PromptInputSubmit
        disabled={inputSubmitIsDisabled}
        className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
      />
    </PromptInput>
  );
}
