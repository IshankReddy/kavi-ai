import { google } from '@ai-sdk/google'
import { streamText } from 'ai'
import { createClient } from '@/lib/supabase/server'

// Allow streaming responses up to 30 seconds
export const maxDuration = 30

export async function POST(req: Request) {
  const { messages, chatId, toolType } = await req.json()
  const supabase = await createClient()

  // 1. Get user session
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return new Response('Unauthorized', { status: 401 })
  }

  // 2. Define system prompt based on tool type
  const systemPrompt = toolType === 'content' 
    ? 'You are an expert content generator. Create engaging, high-quality content.'
    : toolType === 'code'
    ? 'You are an expert software engineer. Provide clean, documented code and explanations.'
    : 'You are a helpful AI assistant. Provide concise and accurate information.'

  // 3. Stream text from Gemini
  const result = await streamText({
    model: google('gemini-1.5-pro-latest'),
    system: systemPrompt,
    messages,
    onFinish: async ({ text }) => {
      // 4. Save assistant response to Supabase
      if (chatId) {
        await supabase.from('messages').insert({
          chat_id: chatId,
          role: 'assistant',
          content: text,
        })
      }
    },
  })

  return result.toDataStreamResponse()
}
