import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Sparkles, Code, Pencil, BarChart3, Mail, Megaphone } from 'lucide-react'
import Link from 'next/link'

const tools = [
  {
    title: 'Content Generator',
    description: 'Create high-converting blog posts, social media copies, and more.',
    icon: Pencil,
    color: 'bg-blue-500/10 text-blue-500',
    type: 'content'
  },
  {
    title: 'Code Assistant',
    description: 'Debug, optimize, and write code in any language with AI.',
    icon: Code,
    color: 'bg-green-500/10 text-green-500',
    type: 'code'
  },
  {
    title: 'Data Analyst',
    description: 'Extract insights from complex data sets and generate reports.',
    icon: BarChart3,
    color: 'bg-purple-500/10 text-purple-500',
    type: 'data'
  },
  {
    title: 'Email Writer',
    description: 'Draft professional emails and newsletters in seconds.',
    icon: Mail,
    color: 'bg-yellow-500/10 text-yellow-500',
    type: 'email'
  },
  {
    title: 'Marketing Specialist',
    description: 'Strategy planning and campaign management powered by AI.',
    icon: Megaphone,
    color: 'bg-red-500/10 text-red-500',
    type: 'marketing'
  },
  {
    title: 'Creative Spark',
    description: 'Brainstorm unique ideas for your next big project.',
    icon: Sparkles,
    color: 'bg-pink-500/10 text-pink-500',
    type: 'creative'
  }
]

export default function ToolsPage() {
  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">AI Tools</h1>
        <p className="text-muted-foreground">Select a specialized agent to help you with your task.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map((tool) => (
          <Link key={tool.title} href={`/dashboard/chat?type=${tool.type}`}>
            <Card className="glass-dark border-white/5 hover:border-primary/50 transition-all group cursor-pointer h-full">
              <CardHeader>
                <div className={`h-10 w-10 rounded-lg flex items-center justify-center mb-4 ${tool.color}`}>
                  <tool.icon size={24} />
                </div>
                <CardTitle className="text-white group-hover:text-primary transition-colors">
                  {tool.title}
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  {tool.description}
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
