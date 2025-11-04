import { Card, CardContent } from "@/components/ui/card"
import { MessageSquare, Package, Calendar, Recycle } from "lucide-react"

export function HowItWorks() {
  const steps = [
    {
      icon: MessageSquare,
      number: "01",
      title: "Contact Us",
      description: "Reach out via WhatsApp or our website to express interest in our services.",
    },
    {
      icon: Package,
      number: "02",
      title: "Choose Package",
      description: "Select from our daily, weekly, or monthly collection packages that fit your needs.",
    },
    {
      icon: Calendar,
      number: "03",
      title: "Setup & Training",
      description: "We install color-coded bins and train your staff on proper waste segregation.",
    },
    {
      icon: Recycle,
      number: "04",
      title: "Scheduled Collection",
      description: "Enjoy reliable pickups with automated reminders and mobile money payments.",
    },
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-primary font-semibold mb-3">Simple Process</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">How It Works</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Getting started with Waste Wise is easy. Follow these simple steps to transform your organization's waste
            management.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <Card key={index} className="relative overflow-hidden hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="absolute top-4 right-4 text-6xl font-bold text-primary/10">{step.number}</div>
                <div className="relative z-10">
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-primary text-primary-foreground rounded-lg mb-4">
                    <step.icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-foreground">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
