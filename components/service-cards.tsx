import { Trash2, Calendar, Recycle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function ServiceCards() {
  const services = [
    {
      icon: Trash2,
      title: "Waste Segregation",
      description:
        "Color-coded bins for metal, plastic, organic, and paper waste to ensure proper separation at source.",
    },
    {
      icon: Calendar,
      title: "Scheduled Collection",
      description: "Flexible daily, weekly, or monthly pickup schedules with automated reminders via WhatsApp.",
    },
    {
      icon: Recycle,
      title: "Sustainable Recycling",
      description: "We process and sell recyclables, helping your organization reduce environmental impact.",
    },
  ]

  return (
    <section className="py-16 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 -mt-32 relative z-20">
          {services.map((service, index) => (
            <Card key={index} className="bg-white shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-lg mb-4">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
