import {
  PromptInput,
  PromptInputTextarea,
  PromptInputSubmit,
} from "@/components/ai-elements/prompt-input";
import { UI_MESSAGES } from "@/lib/consts";

interface GameInputProps {
  input: string;
  onInputChange: (input: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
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
    <PromptInput onSubmit={onSubmit}>
      <PromptInputTextarea
        value={input}
        placeholder={UI_MESSAGES.PLACEHOLDERS.INPUT}
        onChange={onInputChange}
        disabled={isLoading}
      />
      <PromptInputSubmit disabled={inputSubmitIsDisabled} />
    </PromptInput>
  );
}
