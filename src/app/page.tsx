'use client'
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    // fetch('/api/generate-story', {
    //   method: 'POST',
    //   body: JSON.stringify({
    //     userMessage: 'I want to go to the store',
    //     conversationHistory: [],
    //     isStart: true
    //   })
    // }).then((response) => response.json())
    //   .then(data => {
    //     fetch('/api/generate-image', {
    //       method: 'POST',
    //       body: JSON.stringify({
    //         imagePrompt: data.imagePrompt
    //       })
    //     }).then((response) => response.json())
    //       .then(imageData => console.log(imageData))
    //       .catch(error => console.error(error))
    //   })
    //   .catch(error => console.error(error))
  }, [])
  return (
    <div className="min-h-screen">
      Zoombie Apocalypsis Game
    </div>
  );
}
