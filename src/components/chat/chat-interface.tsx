'use client'

import { useChat } from 'ai/react'
import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Send, Loader2, Sparkles, User } from 'lucide-react'
import { cn } from '@/lib/utils'
import { createClient } from '@/lib/supabase/client'

export function ChatInterface({ 
  initialMessages = [], 
  chatId,
  toolType = 'general'
}: { 
  initialMessages?: any[],
  chatId?: string,
  toolType?: string
}) {
  const supabase = createClient()
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
    api: '/api/chat',
    initialMessages,
    body: { chatId, toolType },
    onFinish: async (message) => {
      // Message saving is handled server-side in the API route finish callback
    }
  })

  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const onFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!input.trim()) return

    // Save user message to Supabase before sending to AI
    if (chatId) {
      await supabase.from('messages').insert({
        chat_id: chatId,
        role: 'user',
        content: input,
      })
    }

    handleSubmit(e)
  }

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] max-w-4xl mx-auto p-4">
      <ScrollArea className="flex-1 pr-4 mb-4" ref={scrollRef}>
        <div className="space-y-6">
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-64 text-center space-y-4">
              <div className="h-16 w-16 rounded-2xl bg-white/5 flex items-center justify-center animate-glow">
                <Sparkles className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">How can I help you today?</h3>
                <p className="text-muted-foreground">Select a tool or just start typing to begin.</p>
              </div>
            </div>
          )}
          
          {messages.map((m) => (
            <div
              key={m.id}
              className={cn(
                "flex items-start space-x-4",
                m.role === 'user' ? "flex-row-reverse space-x-reverse" : "flex-row"
              )}
            >
              <Avatar className={cn(
                "h-8 w-8 border",
                m.role === 'user' ? "border-white/20" : "border-primary/50"
              )}>
                {m.role === 'user' ? (
                  <AvatarFallback className="bg-white/5"><User size={14} /></AvatarFallback>
                ) : (
                  <AvatarFallback className="bg-primary/20"><Sparkles size={14} className="text-primary" /></AvatarFallback>
                )}
              </Avatar>
              <div
                className={cn(
                  "max-w-[80%] rounded-2xl px-4 py-2 text-sm",
                  m.role === 'user'
                    ? "bg-primary text-primary-foreground"
                    : "glass-dark border-white/5 text-white"
                )}
              >
                {m.content}
              </div>
            </div>
          ))}
          {isLoading && messages[messages.length-1]?.role !== 'assistant' && (
            <div className="flex items-center space-x-2 text-muted-foreground animate-pulse">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span className="text-xs">Thinking...</span>
            </div>
          )}
        </div>
      </ScrollArea>

      <form onSubmit={onFormSubmit} className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/50 to-purple-500/50 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
        <div className="relative flex items-center glass-dark rounded-2xl border border-white/10 p-2 shadow-2xl">
          <Input
            value={input}
            onChange={handleInputChange}
            placeholder="Type your message..."
            className="flex-1 bg-transparent border-none focus-visible:ring-0 focus-visible:ring-offset-0 text-white placeholder:text-muted-foreground"
          />
          <Button 
            type="submit" 
            size="icon" 
            disabled={isLoading || !input.trim()}
            className="rounded-xl h-10 w-10 bg-white text-black hover:bg-white/90"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </form>
    </div>
  )
}
