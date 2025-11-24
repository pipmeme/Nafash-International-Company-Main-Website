import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Building, Factory, Home, Cable } from "lucide-react"

export const metadata = {
  title: "Projects - Nafash International",
  description: "Explore our portfolio of successful construction and infrastructure projects across Saudi Arabia.",
}

export default function ProjectsPage() {
  return (
    <>
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="py-16 lg:py-24 gradient-bg text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Our Projects</h1>
              <p className="text-lg md:text-xl opacity-95 leading-relaxed">
                Delivering excellence across commercial, industrial, residential, and infrastructure sectors
              </p>
            </div>
          </div>
        </section>

        {/* Project Categories */}
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12 md:mb-16">
              {[
                { icon: Building, title: "Commercial", count: "8+", color: "#2B4C9B" },
                { icon: Factory, title: "Industrial", count: "6+", color: "#A82B75" },
                { icon: Home, title: "Residential", count: "10+", color: "#E95047" },
                { icon: Cable, title: "Infrastructure", count: "5+", color: "#F3763A" },
              ].map((category, i) => (
                <Card key={i} className="border-primary/20 text-center">
                  <CardContent className="p-4 md:p-8">
                    <category.icon
                      className="w-8 h-8 md:w-12 md:h-12 mx-auto mb-3 md:mb-4"
                      style={{ color: category.color }}
                    />
                    <h3 className="font-semibold text-sm md:text-lg mb-1 md:mb-2">{category.title}</h3>
                    <p className="text-xl md:text-2xl font-bold gradient-text">{category.count}</p>
                    <p className="text-xs md:text-sm text-muted-foreground">Projects</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 md:py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-8 md:mb-12 text-center">Project Excellence</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 max-w-5xl mx-auto">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">29+</div>
                <div className="text-xs md:text-sm text-muted-foreground">Total Projects</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">95%</div>
                <div className="text-xs md:text-sm text-muted-foreground">On-Time Delivery</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">100%</div>
                <div className="text-xs md:text-sm text-muted-foreground">Client Satisfaction</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">Zero</div>
                <div className="text-xs md:text-sm text-muted-foreground">Safety Incidents</div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-3 md:mb-4">Start Your Project With Us</h2>
            <p className="text-sm md:text-base text-muted-foreground mb-6 md:mb-8 max-w-2xl mx-auto">
              Join the growing list of satisfied clients across Saudi Arabia
            </p>
            <Button asChild size="lg" className="gradient-bg text-white w-full sm:w-auto">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
