import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import Link from "next/link"

export function PackagesSection() {
  const packages = [
    {
      name: "Daily Pickup",
      price: "Contact Us",
      frequency: "Every Day",
      features: [
        "Morning reminders",
        "Color-coded bins included",
        "Staff training session",
        "Mobile money payments",
        "Priority support",
      ],
    },
    {
      name: "Weekly Pickup",
      price: "Contact Us",
      frequency: "Once Per Week",
      features: [
        "2-day advance reminders",
        "Color-coded bins included",
        "Staff training session",
        "Mobile money payments",
        "Standard support",
      ],
      popular: true,
    },
    {
      name: "Monthly Pickup",
      price: "Contact Us",
      frequency: "Once Per Month",
      features: [
        "7-day advance reminders",
        "Color-coded bins included",
        "Staff training session",
        "Mobile money payments",
        "Email support",
      ],
    },
  ]

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-primary font-semibold mb-3">Choose Your Plan</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Subscription Packages</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Select the collection frequency that works best for your organization. All packages include setup, training,
            and color-coded bins.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <Card key={index} className={`relative ${pkg.popular ? "border-primary border-2 shadow-xl" : ""}`}>
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-accent text-accent-foreground px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}
              <CardHeader className="text-center pb-8 pt-8">
                <CardTitle className="text-2xl mb-2">{pkg.name}</CardTitle>
                <div className="text-3xl font-bold text-primary mb-2">{pkg.price}</div>
                <p className="text-muted-foreground">{pkg.frequency}</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/auth/signup">
                  <Button
                    className={`w-full ${pkg.popular ? "bg-primary hover:bg-primary/90" : "bg-secondary hover:bg-secondary/90 text-secondary-foreground"}`}
                  >
                    Get Started
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">Need a custom solution for your organization?</p>
          <Link href="/auth/signup">
            <Button
              variant="outline"
              size="lg"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
            >
              Contact Us for Custom Pricing
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
