import { Message, MessageContent } from "@/components/ai-elements/message";
import { type GameMessage as GameMessageType } from "@/lib/types";
import { Image } from "@/components/ai-elements/image";

export function GameMessage({ message }: { message: GameMessageType }) {
  const { role, content, image } = message;
  return (
    <Message from={role}>
      <MessageContent>{content}</MessageContent>
      {image && (
        <Image
          base64={image.base64Data}
          mediaType={image.mediaType}
          uint8Array={new Uint8Array()}
          alt="Zombie apocalypse pixel art image"
          className="w-full h-auto"
        />
      )}
    </Message>
  );
}
