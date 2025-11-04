import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Trash2, Container, Tablet as Toilet, Leaf, ArrowRight } from "lucide-react"

export function ServicesSection() {
  const services = [
    {
      icon: Trash2,
      title: "Garbage Pickup",
      description: "Regular collection services with flexible scheduling options for your organization.",
    },
    {
      icon: Container,
      title: "Bin Rental",
      description: "Color-coded bins for proper waste segregation at source across all waste categories.",
    },
    {
      icon: Toilet,
      title: "Portable Facilities",
      description: "Clean and maintained portable sanitation solutions for events and construction sites.",
    },
    {
      icon: Leaf,
      title: "Sustainable Recycling",
      description: "Complete recycling programs that turn your waste into revenue and reduce environmental impact.",
    },
  ]

  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-accent font-semibold mb-3">Our Services</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Waste Services</h2>
          <p className="text-primary-foreground/90 max-w-2xl mx-auto mb-8">
            There are many variations of passages of waste management services available, but the majority using free
            solid waste management solutions.
          </p>
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
            MORE INFO <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {services.map((service, index) => (
            <Card key={index} className="bg-white text-card-foreground hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-lg mb-4">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">{service.description}</p>
                <Button variant="ghost" className="text-primary hover:text-primary/80 p-0">
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
