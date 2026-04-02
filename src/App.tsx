import { Button } from "./components/ui/Button";
import { Input } from "./components/ui/Input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./components/ui/Card";
import { Badge } from "./components/ui/Badge";
import { Search, Bell, Settings, Mail, Lock } from "lucide-react";
import { motion } from "motion/react";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
};

export default function App() {
  return (
    <div className="min-h-screen p-6 md:p-12 lg:p-20 overflow-hidden">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="mx-auto max-w-7xl space-y-24"
      >
        
        {/* Header */}
        <motion.header variants={itemVariants} className="flex flex-col gap-8 border-b-4 border-ink pb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Badge variant="accent" className="mb-6">v2.0.0</Badge>
            <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none">
              Design<br/>System
            </h1>
            <p className="mt-6 text-xl md:text-2xl font-mono text-ink/70 max-w-lg">
              A brutalist, editorial UI kit built with React and Tailwind CSS. No soft corners. No generic slop.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="outline" size="icon">
              <Bell className="h-5 w-5" />
            </Button>
            <Button variant="outline" size="icon">
              <Settings className="h-5 w-5" />
            </Button>
            <div className="h-12 w-12 overflow-hidden border-2 border-ink bg-paper shadow-[4px_4px_0px_0px_rgba(10,10,10,1)]">
              <img src="https://picsum.photos/seed/brutal/100/100?grayscale" alt="User Avatar" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
            </div>
          </div>
        </motion.header>

        <div className="grid gap-16 lg:grid-cols-12">
          
          {/* Typography & Colors */}
          <motion.section variants={itemVariants} className="space-y-8 lg:col-span-7">
            <div className="flex items-center gap-4 border-b-2 border-ink pb-4">
              <div className="h-4 w-4 bg-accent"></div>
              <h2 className="text-4xl font-black uppercase tracking-tight">Typography</h2>
            </div>
            
            <div className="space-y-12">
              <div>
                <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter">Heading 1</h1>
                <p className="text-sm text-ink/50 font-mono mt-2">Bricolage Grotesque / Black / Uppercase</p>
              </div>
              <div>
                <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tight">Heading 2</h2>
                <p className="text-sm text-ink/50 font-mono mt-2">Bricolage Grotesque / Bold / Uppercase</p>
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-semibold">Heading 3</h3>
                <p className="text-sm text-ink/50 font-mono mt-2">Bricolage Grotesque / Semibold</p>
              </div>
              <div className="max-w-xl">
                <p className="text-lg leading-relaxed font-mono">
                  Paragraph. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
                </p>
                <p className="text-sm text-ink/50 font-mono mt-4">DM Mono / Regular / 18px</p>
              </div>
            </div>
          </motion.section>

          <div className="space-y-16 lg:col-span-5">
            {/* Badges */}
            <motion.section variants={itemVariants} className="space-y-8">
              <div className="flex items-center gap-4 border-b-2 border-ink pb-4">
                <div className="h-4 w-4 bg-accent"></div>
                <h2 className="text-4xl font-black uppercase tracking-tight">Badges</h2>
              </div>
              <div className="flex flex-wrap gap-4">
                <Badge>Default</Badge>
                <Badge variant="accent">Accent</Badge>
                <Badge variant="outline">Outline</Badge>
              </div>
            </motion.section>

            {/* Buttons */}
            <motion.section variants={itemVariants} className="space-y-8">
              <div className="flex items-center gap-4 border-b-2 border-ink pb-4">
                <div className="h-4 w-4 bg-accent"></div>
                <h2 className="text-4xl font-black uppercase tracking-tight">Buttons</h2>
              </div>
              <div className="flex flex-col gap-6">
                <div className="flex flex-wrap gap-4">
                  <Button>Default</Button>
                  <Button variant="accent">Accent</Button>
                  <Button variant="outline">Outline</Button>
                </div>
                <div className="flex flex-wrap gap-4">
                  <Button variant="ghost">Ghost</Button>
                  <Button size="icon"><Search className="h-5 w-5" /></Button>
                  <Button disabled>Disabled</Button>
                </div>
                <Button size="lg" className="w-full">Full Width Action</Button>
              </div>
            </motion.section>
          </div>

          {/* Cards & Forms */}
          <motion.section variants={itemVariants} className="space-y-8 lg:col-span-12 mt-12">
            <div className="flex items-center gap-4 border-b-2 border-ink pb-4">
              <div className="h-4 w-4 bg-accent"></div>
              <h2 className="text-4xl font-black uppercase tracking-tight">Composition</h2>
            </div>
            
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 items-start">
              
              <Card className="rotate-1 hover:rotate-0">
                <CardHeader>
                  <CardTitle>Login</CardTitle>
                  <CardDescription>Access your brutalist dashboard.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <label className="text-sm font-bold uppercase tracking-wider">Email address</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-3.5 h-5 w-5 text-ink/50" />
                      <Input placeholder="name@example.com" className="pl-12" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-bold uppercase tracking-wider">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-3.5 h-5 w-5 text-ink/50" />
                      <Input type="password" placeholder="••••••••" className="pl-12" />
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="accent" className="w-full">Authenticate</Button>
                </CardFooter>
              </Card>

              <Card className="-rotate-1 hover:rotate-0">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <CardTitle>Members</CardTitle>
                    <Badge variant="outline">3 Active</Badge>
                  </div>
                  <CardDescription>Manage your team.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center justify-between border-b-2 border-ink/10 pb-4 last:border-0 last:pb-0">
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 border-2 border-ink bg-paper">
                          <img src={`https://picsum.photos/seed/user${i}/100/100?grayscale`} alt="Avatar" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                        <div>
                          <p className="font-bold uppercase tracking-wide">User {i}</p>
                          <p className="font-mono text-xs text-ink/60">user{i}@void.net</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" className="h-8 w-8 border-0"><Settings className="h-4 w-4" /></Button>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="bg-ink text-paper border-ink shadow-[8px_8px_0px_0px_rgba(255,59,0,1)] md:col-span-2 lg:col-span-1">
                <CardHeader className="border-paper/20">
                  <Badge variant="accent" className="w-fit mb-4">Pro Tier</Badge>
                  <CardTitle className="text-paper">Unlimited</CardTitle>
                  <CardDescription className="text-paper/70">Full access to the void.</CardDescription>
                </CardHeader>
                <CardContent className="py-12">
                  <div className="text-6xl font-black tracking-tighter">$99<span className="text-xl font-mono text-paper/50 font-normal">/mo</span></div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full bg-paper text-ink hover:bg-accent hover:border-accent hover:text-white">Subscribe Now</Button>
                </CardFooter>
              </Card>

            </div>
          </motion.section>

        </div>
      </motion.div>
    </div>
  );
}
