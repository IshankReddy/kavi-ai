import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, Sparkles, Shield, Zap } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-black text-white">
      {/* Header */}
      <header className="px-6 py-4 flex items-center justify-between border-b border-white/5 sticky top-0 bg-black/50 backdrop-blur-md z-50">
        <div className="text-2xl font-bold text-gradient">Kavi AI</div>
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-muted-foreground">
          <Link href="#features" className="hover:text-white transition-colors">Features</Link>
          <Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link>
          <Link href="/login" className="hover:text-white transition-colors">Login</Link>
          <Link href="/login">
            <Button className="bg-white text-black hover:bg-white/90 rounded-full px-6">
              Get Started
            </Button>
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-20 pb-32 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
          
          <div className="container mx-auto px-6 relative z-10 text-center">
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass border-white/10 mb-8 animate-fade-in">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">Now powered by GPT-4o</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-gradient">
              The AI Operating System <br /> for Modern Teams
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              Kavi AI brings all your agentic workflows into one beautiful, lightning-fast dashboard. Generate content, write code, and automate everything.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Link href="/login">
                <Button size="lg" className="bg-white text-black hover:bg-white/90 rounded-full px-8 py-6 text-lg h-auto">
                  Start Building for Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button size="lg" variant="ghost" className="text-white hover:bg-white/5 rounded-full px-8 py-6 text-lg h-auto border border-white/10">
                Book a Demo
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 border-t border-white/5">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold">Lightning Fast</h3>
                <p className="text-muted-foreground">Streaming responses with minimal latency. Get answers in real-time as the AI thinks.</p>
              </div>
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-2xl bg-purple-500/10 flex items-center justify-center">
                  <Shield className="h-6 w-6 text-purple-500" />
                </div>
                <h3 className="text-2xl font-bold">Secure by Design</h3>
                <p className="text-muted-foreground">Enterprise-grade security with Supabase Auth and Row Level Security. Your data belongs to you.</p>
              </div>
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-2xl bg-green-500/10 flex items-center justify-center">
                  <Sparkles className="h-6 w-6 text-green-500" />
                </div>
                <h3 className="text-2xl font-bold">Advanced Agents</h3>
                <p className="text-muted-foreground">Multiple specialized agents for content, code, data analysis, and creative brainstorming.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-white/5 bg-black/50">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
          <div className="text-xl font-bold text-gradient mb-4 md:mb-0">Kavi AI</div>
          <div className="text-sm text-muted-foreground">
            © 2024 Kavi AI Inc. All rights reserved.
          </div>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="#" className="text-muted-foreground hover:text-white transition-colors">Twitter</Link>
            <Link href="#" className="text-muted-foreground hover:text-white transition-colors">GitHub</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
