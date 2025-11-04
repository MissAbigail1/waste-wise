import { Button } from "@/components/ui/button"
import { CheckCircle2 } from "lucide-react"

export function AboutSection() {
  const features = [
    "Professional staff training",
    "Color-coded bin systems",
    "Mobile money payments",
    "Automated reminders",
  ]

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <img
              src="/black-man-in-orange-uniform-sorting-waste-into-colo.jpg"
              alt="Waste management worker sorting trash into color-coded segregation bins"
              className="rounded-lg shadow-xl w-full"
            />
          </div>

          {/* Content */}
          <div>
            <p className="text-primary font-semibold mb-3">Get to Know About Us</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
              We're Leaders in Waste Management Services
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Waste Wise is focused on bringing professional waste management services to corporate organizations
              through waste segregation at source and sustainable collection services. We combat issues like waste
              overflow and foul odors that cause high expenses and negative public image.
            </p>

            {/* Progress bars */}
            <div className="space-y-6 mb-8">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold text-foreground">Recycling</span>
                  <span className="text-muted-foreground">95%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-accent" style={{ width: "95%" }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold text-foreground">Waste Services</span>
                  <span className="text-muted-foreground">92%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-accent" style={{ width: "92%" }}></div>
                </div>
              </div>
            </div>

            {/* Features list */}
            <div className="grid sm:grid-cols-2 gap-3 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />
                  <span className="text-foreground">{feature}</span>
                </div>
              ))}
            </div>

            {/* Video button placeholder */}
            <div className="flex items-center gap-4">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Learn More</Button>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                  <div className="w-0 h-0 border-t-6 border-t-transparent border-l-8 border-l-white border-b-6 border-b-transparent ml-1"></div>
                </div>
                <span className="font-semibold text-foreground">Watch Video</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
