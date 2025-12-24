export interface GameMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  image?: GeneratedImage;
  imageLoading?: boolean;
}

export interface GeneratedImage {
  base64Data: string;
  mediaType: string;
  uint8ArrayData?: Uint8Array;
}

export interface ConversationHistory {
  role: "user" | "assistant";
  content: string;
}

export interface GenerateStoryRequest {
  userMessage: string;
  conversationHistory: ConversationHistory[];
  isStart: boolean;
}

export interface GenerateStoryResponse {
  narrative: string;
  imagePrompt: GeneratedImage;
}

export interface GenerateImageRequest {
  imagePrompt: string;
}
