import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Target, Heart, Award, Recycle, Leaf } from "lucide-react"
import Image from "next/image"

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-primary-foreground py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              About Waste Wise
            </h1>
            <p className="text-xl md:text-2xl opacity-90 mb-8">
              Bringing professional waste management services to corporate organizations 
              through waste segregation at source and sustainable collection services.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge variant="secondary" className="text-lg px-4 py-2">
                <Recycle className="w-5 h-5 mr-2" />
                Waste Segregation
              </Badge>
              <Badge variant="secondary" className="text-lg px-4 py-2">
                <Users className="w-5 h-5 mr-2" />
                Corporate Focused
              </Badge>
              <Badge variant="secondary" className="text-lg px-4 py-2">
                <Leaf className="w-5 h-5 mr-2" />
                Sustainable Collection
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-8">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Target className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-muted-foreground">
                  To solve waste management problems in the corporate world by providing 
                  professional waste segregation at source and sustainable collection services, 
                  eliminating waste overflow, foul odors, and high cost expenses while 
                  improving corporate public image.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-8">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Heart className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                <p className="text-muted-foreground">
                  To become Sierra Leone's leading corporate waste management service provider, 
                  creating cleaner work environments through innovative segregation solutions 
                  and sustainable collection practices using local transportation methods.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-8">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Award className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Our Values</h3>
                <p className="text-muted-foreground">
                  Sustainability through waste segregation, Innovation in collection methods, 
                  Corporate Partnership, Professional Training & Awareness, Environmental 
                  Responsibility, and Excellence in Service Delivery.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Story</h2>
              <p className="text-xl text-muted-foreground">
                Solving corporate waste management challenges in Sierra Leone
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-6">The Problem We Solve</h3>
                <p className="text-muted-foreground mb-6">
                  We identified critical problems in corporate waste management: waste overflow, 
                  foul odors causing high cost expenses, and negative public image. The existing 
                  services available all failed to combat these issues with their current solutions.
                </p>
                <h3 className="text-2xl font-bold mb-6">Our Solution</h3>
                <p className="text-muted-foreground mb-6">
                  Waste Wise provides comprehensive waste segregation at source using color-coded 
                  bins to separate metal, plastic, organic, paper waste, and more. We use kekehs 
                  (local transport) for scheduled collection services that our clients can easily 
                  book and manage.
                </p>
                <p className="text-muted-foreground">
                  We also provide training and awareness programs to organizations, teaching their 
                  staff how to properly segregate waste. Additionally, we're expanding into the 
                  e-waste sector to provide comprehensive waste management solutions.
                </p>
              </div>
              <div className="relative">
                <Image
                  src="/black-man-in-orange-uniform-sorting-waste-into-colo.jpg"
                  alt="Waste segregation training"
                  width={500}
                  height={400}
                  className="rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>



      <Footer />
    </main>
  )
}