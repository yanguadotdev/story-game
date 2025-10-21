import { google } from '@ai-sdk/google'
import { generateText } from 'ai'

import { NextResponse, NextRequest } from 'next/server'

import { GAME_PROMPTS } from '@/lib/prompts'
import { GenerateImageRequest } from '@/lib/types'

export async function POST(request: NextRequest) {
  try {
    const { imagePrompt }: GenerateImageRequest = await request.json()

    let prompt = GAME_PROMPTS.GENERATE_IMAGE(imagePrompt)

    const { files } = await generateText({
      model: google('gemini-2.5-flash-image-preview'),
      prompt,
      providerOptions: {
        google: {
          responseModalities: ['IMAGE'],
        },
      },
    })

    return NextResponse.json({ image: files[0] || null })
  } catch (error) {
    console.error(`Error generating image: ${error}`)
    return NextResponse.json(
      { error: 'Error generating image' },
      { status: 500 }
    )
  }
}
