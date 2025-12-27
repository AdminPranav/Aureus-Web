import { Users, Server, MessageSquare, Zap } from "lucide-react"

export function Stats() {
  const stats = [
    {
      icon: Server,
      value: "50,000+",
      label: "Active Servers",
    },
    {
      icon: Users,
      value: "10M+",
      label: "Happy Users",
    },
    {
      icon: MessageSquare,
      value: "500M+",
      label: "Commands Executed",
    },
    {
      icon: Zap,
      value: "<50ms",
      label: "Response Time",
    },
  ]

  return (
    <section className="py-20 border-y border-border/40 bg-card/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center text-center space-y-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 ring-1 ring-primary/20">
                <stat.icon className="h-7 w-7 text-primary" />
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-foreground">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
