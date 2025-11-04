"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Phone, Mail, MapPin, Leaf, Truck, GraduationCap, Cpu, Package } from "lucide-react"
import { useRouter } from "next/navigation"
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu"
import Logo from "@/components/logo"

export function Header() {
  const router = useRouter()

  return (
    <header className="w-full">
      {/* Top bar with contact info */}
      <div className="bg-primary-dark text-primary-foreground">
        <div className="container mx-auto px-4 py-2">
          <div className="flex flex-wrap items-center justify-between text-sm gap-4">
            <div className="flex flex-wrap items-center gap-4 md:gap-6">
              <a
                href="mailto:info@wastewise.sl"
                className="flex items-center gap-2 hover:text-accent transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span className="hidden sm:inline">info@wastewise.sl</span>
              </a>
              <a href="tel:+23276123456" className="flex items-center gap-2 hover:text-accent transition-colors">
                <Phone className="h-4 w-4" />
                <span>+232 76 123 456</span>
              </a>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span className="hidden md:inline">Freetown, Sierra Leone</span>
              </div>
            </div>
            <Button
              size="sm"
              className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
              onClick={() => router.push("/auth/signup")}
            >
              REQUEST A PICKUP
            </Button>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="bg-card border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between gap-4 h-20">
            {/* Logo */}
            <Logo width={160} height={72} />

            {/* Navigation (dropdowns like waste.nl) */}
            <NavigationMenu className="flex-1 justify-center">
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link href="/" className="text-foreground hover:text-primary font-medium transition-colors text-sm md:text-base">
                      Home
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger>Services</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid gap-4 p-6 md:w-[600px] lg:w-[800px] grid-cols-1 md:grid-cols-2">
                      <Link href="/services#segregation" className="group flex items-start gap-3 rounded-md border p-4 hover:bg-accent/50 transition">
                        <Leaf className="h-5 w-5 text-primary" />
                        <div>
                          <div className="font-semibold">Waste Segregation</div>
                          <p className="text-sm text-muted-foreground">On-site sorting to reduce landfill and improve recycling.</p>
                        </div>
                      </Link>
                      <Link href="/services#kekeh-collection" className="group flex items-start gap-3 rounded-md border p-4 hover:bg-accent/50 transition">
                        <Truck className="h-5 w-5 text-primary" />
                        <div>
                          <div className="font-semibold">Kekeh Collection</div>
                          <p className="text-sm text-muted-foreground">Reliable pickup via Kekeh routes for households & businesses.</p>
                        </div>
                      </Link>
                      <Link href="/services#training" className="group flex items-start gap-3 rounded-md border p-4 hover:bg-accent/50 transition">
                        <GraduationCap className="h-5 w-5 text-primary" />
                        <div>
                          <div className="font-semibold">Training & Compliance</div>
                          <p className="text-sm text-muted-foreground">Staff training and best practices for sustainable operations.</p>
                        </div>
                      </Link>
                      <Link href="/services#ewaste" className="group flex items-start gap-3 rounded-md border p-4 hover:bg-accent/50 transition">
                        <Cpu className="h-5 w-5 text-primary" />
                        <div>
                          <div className="font-semibold">E-waste Management</div>
                          <p className="text-sm text-muted-foreground">Secure handling and recycling of electronic waste.</p>
                        </div>
                      </Link>
                      <Link href="/packages" className="group flex items-start gap-3 rounded-md border p-4 hover:bg-accent/50 transition">
                        <Package className="h-5 w-5 text-primary" />
                        <div>
                          <div className="font-semibold">Packages</div>
                          <p className="text-sm text-muted-foreground">Flexible plans tailored to homes, SMEs, and enterprises.</p>
                        </div>
                      </Link>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger>Company</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid gap-4 p-6 md:w-[500px] grid-cols-1">
                      <Link href="/about" className="rounded-md border p-4 hover:bg-accent/50 transition">
                        <div className="font-semibold">About Waste Wise</div>
                        <p className="text-sm text-muted-foreground">Mission, vision, values, and our corporate focus.</p>
                      </Link>
                      <Link href="/about#story" className="rounded-md border p-4 hover:bg-accent/50 transition">
                        <div className="font-semibold">Our Story</div>
                        <p className="text-sm text-muted-foreground">From community roots to city-wide impact.</p>
                      </Link>
                      <Link href="/contact#faqs" className="rounded-md border p-4 hover:bg-accent/50 transition">
                        <div className="font-semibold">FAQs</div>
                        <p className="text-sm text-muted-foreground">Answers to common questions about services and pickups.</p>
                      </Link>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link href="/contact" className="text-foreground hover:text-primary font-medium transition-colors text-sm md:text-base">
                      Contact
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            <div className="flex items-center gap-3 flex-shrink-0">
              <Button variant="ghost" size="sm" onClick={() => router.push("/auth/login")}>Login</Button>
              <Button size="sm" onClick={() => router.push("/auth/signup")}>Sign Up</Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
