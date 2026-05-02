import { ChatInterface } from '@/components/chat/chat-interface'
import { createClient } from '@/lib/supabase/server'

export default async function ChatPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>
}) {
  const { type = 'general' } = await searchParams
  
  return (
    <div className="h-full flex flex-col">
      <header className="px-8 py-4 border-b border-white/5 flex items-center justify-between glass-dark">
        <div>
          <h2 className="text-xl font-bold text-white capitalize">{type} Chat</h2>
          <p className="text-xs text-muted-foreground">Specialized AI Assistant</p>
        </div>
      </header>
      
      <ChatInterface toolType={type} />
    </div>
  )
}
