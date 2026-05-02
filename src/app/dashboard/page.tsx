import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Sparkles, Users, MessageSquare, Zap } from 'lucide-react'

const stats = [
  { title: 'Total Credits', value: '750', icon: Zap, color: 'text-yellow-500' },
  { title: 'AI Responses', value: '1,284', icon: MessageSquare, color: 'text-blue-500' },
  { title: 'Active Tools', value: '12', icon: Sparkles, color: 'text-purple-500' },
  { title: 'Team Members', value: '4', icon: Users, color: 'text-green-500' },
]

export default function DashboardPage() {
  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Welcome back, Bhavik</h1>
        <p className="text-muted-foreground">Here is what's happening with your AI agents today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="glass-dark border-white/5">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <p className="text-xs text-muted-foreground">+12% from last month</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="glass-dark border-white/5 h-64 flex flex-col items-center justify-center text-center p-6">
          <Sparkles className="h-12 w-12 text-primary mb-4 animate-pulse" />
          <h3 className="text-xl font-semibold text-white mb-2">Ready to generate?</h3>
          <p className="text-muted-foreground mb-6">Start a new conversation with our most advanced models.</p>
          <button className="bg-white text-black px-6 py-2 rounded-full font-medium hover:bg-white/90 transition-all">
            New Chat
          </button>
        </Card>

        <Card className="glass-dark border-white/5 h-64 overflow-hidden">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-white">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center space-x-4">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <div className="flex-1 space-y-1">
                  <p className="text-sm text-white">Generated a marketing copy for "Project X"</p>
                  <p className="text-xs text-muted-foreground">2 hours ago</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
