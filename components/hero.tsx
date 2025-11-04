import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative min-h-[600px] flex items-center">
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/black-man-carrying-waste-bags-to-kekeh-vehicle.jpg"
          alt="Waste management worker loading trash into kekeh"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/70"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <p className="text-accent font-semibold mb-4 text-lg">Your Sustainable Waste Partner</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Waste Management.
            <br />
            Scheduled Collections.
            <br />
            Sustainable Solutions.
          </h1>
          <p className="text-white/90 text-lg mb-8 max-w-2xl">
            Professional waste segregation and collection services for corporate organizations across Sierra Leone.
          </p>
          <Link href="/auth/signup">
            <Button
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold text-lg px-8"
            >
              GET STARTED <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
