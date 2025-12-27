import { Card } from "@/components/ui/card"
import {
  Shield,
  Music,
  Gamepad2,
  Sparkles,
  Users,
  Trophy,
  MessageCircle,
  Settings,
  Crown,
  Timer,
  ImageIcon,
  Bot,
} from "lucide-react"

export function Features() {
  const features = [
    {
      icon: Shield,
      title: "Advanced Moderation",
      description:
        "Auto-moderation, custom filters, warn/kick/ban systems, and comprehensive logging to keep your server safe.",
    },
    {
      icon: Music,
      title: "Music & Audio",
      description:
        "High-quality music streaming with playlist support, queue management, and audio filters from multiple sources.",
    },
    {
      icon: Gamepad2,
      title: "Games & Entertainment",
      description:
        "Fun mini-games, trivia, economy system, leveling, and interactive activities to engage your community.",
    },
    {
      icon: Sparkles,
      title: "AI Integration",
      description:
        "Powered by advanced AI for smart responses, image generation, content moderation, and intelligent assistance.",
    },
    {
      icon: Users,
      title: "Community Management",
      description: "Role management, welcome messages, auto-roles, reaction roles, and member verification systems.",
    },
    {
      icon: Trophy,
      title: "Leveling System",
      description: "Customizable XP and leveling system with role rewards, leaderboards, and rank cards.",
    },
    {
      icon: MessageCircle,
      title: "Custom Commands",
      description: "Create custom commands, auto-responses, and personalized bot interactions tailored to your server.",
    },
    {
      icon: Settings,
      title: "Server Utilities",
      description: "Polls, announcements, reminders, ticket system, and server statistics with detailed analytics.",
    },
    {
      icon: Crown,
      title: "Premium Features",
      description: "Custom bot branding, priority support, advanced analytics, and exclusive premium-only commands.",
    },
    {
      icon: Timer,
      title: "Scheduled Events",
      description: "Automated messages, event reminders, scheduled announcements, and time-based actions.",
    },
    {
      icon: ImageIcon,
      title: "Media Management",
      description: "Image manipulation, meme generation, GIF search, and media sharing with automatic moderation.",
    },
    {
      icon: Bot,
      title: "API & Integrations",
      description: "Webhooks, external API support, third-party integrations, and custom bot development tools.",
    },
  ]

  return (
    <section id="features" className="py-24 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-balance">
            Packed with{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Powerful Features
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Everything you need to manage, entertain, and grow your Discord community in one comprehensive bot.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="p-6 bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 group"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 ring-1 ring-primary/20 group-hover:bg-primary/20 transition-colors mb-4">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
