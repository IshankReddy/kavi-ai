'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { 
  LayoutDashboard, 
  MessageSquare, 
  Wand2, 
  Settings, 
  LogOut,
  ChevronLeft,
  ChevronRight,
  Plus
} from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'

const menuItems = [
  { icon: LayoutDashboard, label: 'Overview', href: '/dashboard' },
  { icon: MessageSquare, label: 'Chat', href: '/dashboard/chat' },
  { icon: Wand2, label: 'Tools', href: '/dashboard/tools' },
  { icon: Settings, label: 'Settings', href: '/dashboard/settings' },
]

export function Sidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)
  const supabase = createClient()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    window.location.href = '/login'
  }

  return (
    <aside 
      className={cn(
        "relative h-screen transition-all duration-300 border-r border-white/5 bg-black/40 backdrop-blur-xl flex flex-col",
        collapsed ? "w-20" : "w-64"
      )}
    >
      <div className="p-6 flex items-center justify-between">
        {!collapsed && (
          <span className="text-xl font-bold text-gradient">Kavi AI</span>
        )}
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => setCollapsed(!collapsed)}
          className="ml-auto text-muted-foreground hover:text-white"
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </Button>
      </div>

      <div className="px-3 mb-6">
        <Button 
          className={cn(
            "w-full bg-white text-black hover:bg-white/90 transition-all",
            collapsed ? "px-0 justify-center" : "justify-start"
          )}
        >
          <Plus size={20} className={cn(!collapsed && "mr-2")} />
          {!collapsed && "New Project"}
        </Button>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center p-3 rounded-lg transition-colors group",
              pathname === item.href 
                ? "bg-white/10 text-white" 
                : "text-muted-foreground hover:bg-white/5 hover:text-white",
              collapsed && "justify-center"
            )}
          >
            <item.icon size={20} className={cn(!collapsed && "mr-3")} />
            {!collapsed && <span>{item.label}</span>}
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-white/5">
        <div className={cn(
          "flex items-center p-2 rounded-lg bg-white/5 mb-4",
          collapsed ? "justify-center" : "space-x-3"
        )}>
          <Avatar className="h-8 w-8 border border-white/10">
            <AvatarImage src="" />
            <AvatarFallback className="bg-primary/20 text-[10px]">BR</AvatarFallback>
          </Avatar>
          {!collapsed && (
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-medium text-white truncate">Bhavik Reddy</p>
              <p className="text-xs text-muted-foreground truncate">Pro Plan</p>
            </div>
          )}
        </div>
        
        <button 
          onClick={handleLogout}
          className={cn(
            "flex items-center w-full p-3 text-muted-foreground hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors",
            collapsed && "justify-center"
          )}
        >
          <LogOut size={20} className={cn(!collapsed && "mr-3")} />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  )
}
