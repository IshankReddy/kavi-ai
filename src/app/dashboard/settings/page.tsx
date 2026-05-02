import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'

export default function SettingsPage() {
  return (
    <div className="p-8 max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
        <p className="text-muted-foreground">Manage your account and preferences.</p>
      </div>

      <div className="space-y-6">
        <Card className="glass-dark border-white/5">
          <CardHeader>
            <CardTitle className="text-white">Profile Information</CardTitle>
            <CardDescription>Update your personal details.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="first-name" className="text-white">Full Name</Label>
                <Input id="first-name" defaultValue="Bhavik Reddy" className="bg-white/5 border-white/10" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-white">Email Address</Label>
                <Input id="email" defaultValue="bhavik@example.com" disabled className="bg-white/5 border-white/10 opacity-50" />
              </div>
            </div>
            <Button className="bg-white text-black hover:bg-white/90">Save Changes</Button>
          </CardContent>
        </Card>

        <Card className="glass-dark border-white/5">
          <CardHeader>
            <CardTitle className="text-white">Preferences</CardTitle>
            <CardDescription>Customize your experience.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-white">Email Notifications</Label>
                <p className="text-xs text-muted-foreground">Receive updates about your AI usage.</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between border-t border-white/5 pt-4">
              <div className="space-y-0.5">
                <Label className="text-white">Usage Alerts</Label>
                <p className="text-xs text-muted-foreground">Notify me when I reach 80% of my credits.</p>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
