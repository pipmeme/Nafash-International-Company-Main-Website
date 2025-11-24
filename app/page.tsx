import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Building2, Users, Award, TrendingUp, CheckCircle2, ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function HomePage() {
  return (
    <>
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="relative py-24 lg:py-40 overflow-hidden">
          <div className="absolute inset-0 gradient-bg opacity-[0.03]"></div>
          <div className="container mx-auto px-4 relative">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance leading-tight">
                Building Tomorrow with <span className="gradient-text">Strength, Integrity, and Innovation</span>
              </h1>
              <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                Nafash International delivers high-quality construction and contracting solutions across the Kingdom of
                Saudi Arabia.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
                <Button asChild size="lg" className="gradient-bg text-white h-12 px-8 text-base shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5">
                  <Link href="/contact">Start Your Project</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-12 px-8 text-base hover:bg-muted/50">
                  <Link href="/services">Explore Services</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-muted/30 border-y border-border/50 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.02]"></div>
          <div className="container mx-auto px-4 relative">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
              <div className="text-center group">
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-3 group-hover:scale-110 transition-transform duration-300">2+</div>
                <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Years Experience</div>
              </div>
              <div className="text-center group">
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-3 group-hover:scale-110 transition-transform duration-300">25+</div>
                <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Projects Delivered</div>
              </div>
              <div className="text-center group">
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-3 group-hover:scale-110 transition-transform duration-300">50+</div>
                <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Expert Team</div>
              </div>
              <div className="text-center group">
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-3 group-hover:scale-110 transition-transform duration-300">100%</div>
                <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Client Satisfaction</div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            <div className="aspect-[2/1] md:aspect-[3/1] relative rounded-xl md:rounded-2xl overflow-hidden mb-12 md:mb-20 shadow-2xl">
              <Image
                src="/modern-construction-site-with-cranes-and-high-rise.jpg"
                alt="Modern construction site in Saudi Arabia"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* About Preview */}
        <section className="py-20 md:py-32">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 md:gap-20 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-balance leading-tight">Who We Are</h2>
                <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                  Nafash International is a dynamic construction and infrastructure company operating across Saudi
                  Arabia. We operate under <span className="font-semibold text-foreground">Nafash Digicom Private Limited (India)</span>, leveraging decades of technical
                  experience in civil works, telecom infrastructure, and turnkey project delivery.
                </p>
                <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                  With a strong engineering foundation, we provide reliable and efficient solutions for civil,
                  commercial, residential, and industrial projects aligned with Saudi Vision 2030.
                </p>
                <div className="pt-4">
                  <Button asChild variant="outline" size="lg" className="w-full sm:w-auto h-12 px-8 text-base group">
                    <Link href="/about">
                      Learn More About Us <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                <Card className="border-primary/10 hover:border-primary/30 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-background to-muted/50">
                  <CardContent className="p-6 md:p-8">
                    <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center mb-4 md:mb-6">
                      <Building2 className="w-6 h-6 md:w-8 md:h-8 text-[#2B4C9B]" />
                    </div>
                    <h3 className="font-bold text-lg md:text-xl mb-2">Quality First</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">International standards in every project</p>
                  </CardContent>
                </Card>
                <Card className="border-primary/10 hover:border-primary/30 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-background to-muted/50">
                  <CardContent className="p-6 md:p-8">
                    <div className="w-12 h-12 rounded-lg bg-pink-50 flex items-center justify-center mb-4 md:mb-6">
                      <Users className="w-6 h-6 md:w-8 md:h-8 text-[#A82B75]" />
                    </div>
                    <h3 className="font-bold text-lg md:text-xl mb-2">Expert Team</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">Skilled professionals ready to deliver</p>
                  </CardContent>
                </Card>
                <Card className="border-primary/10 hover:border-primary/30 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-background to-muted/50">
                  <CardContent className="p-6 md:p-8">
                    <div className="w-12 h-12 rounded-lg bg-red-50 flex items-center justify-center mb-4 md:mb-6">
                      <Award className="w-6 h-6 md:w-8 md:h-8 text-[#E95047]" />
                    </div>
                    <h3 className="font-bold text-lg md:text-xl mb-2">HSE Certified</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">Safety is our top priority</p>
                  </CardContent>
                </Card>
                <Card className="border-primary/10 hover:border-primary/30 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-background to-muted/50">
                  <CardContent className="p-6 md:p-8">
                    <div className="w-12 h-12 rounded-lg bg-orange-50 flex items-center justify-center mb-4 md:mb-6">
                      <TrendingUp className="w-6 h-6 md:w-8 md:h-8 text-[#F3763A]" />
                    </div>
                    <h3 className="font-bold text-lg md:text-xl mb-2">Innovation</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">Modern technology solutions</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Services Preview */}
        <section className="py-20 md:py-32 bg-muted/30 relative">
          <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.02]"></div>
          <div className="container mx-auto px-4 relative">
            <div className="text-center max-w-3xl mx-auto mb-12 md:mb-20">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 text-balance leading-tight">Our Services</h2>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                Comprehensive construction and contracting solutions tailored to your needs
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {[
                {
                  title: "General Contracting",
                  description: "Complete construction lifecycle management from planning to handover",
                  color: "#2B4C9B",
                },
                {
                  title: "Specialized Subcontracting",
                  description: "Civil works, MEP, HVAC, and finishing works with precision",
                  color: "#5E277E",
                },
                {
                  title: "Fabrication & Installation",
                  description: "Aluminum, glass, doors, joinery, and metal works",
                  color: "#A82B75",
                },
                {
                  title: "Resources Supply",
                  description: "Skilled manpower and equipment rental services",
                  color: "#D93361",
                },
                {
                  title: "Project Management",
                  description: "Effective management for profitability and timely delivery",
                  color: "#E95047",
                },
                {
                  title: "HSE Consulting",
                  description: "Comprehensive health, safety, and environment solutions",
                  color: "#F3763A",
                },
              ].map((service, index) => (
                <Card key={index} className="border-primary/10 hover:border-primary/30 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-background group">
                  <CardContent className="p-6 md:p-8">
                    <div
                      className="w-12 h-1 mb-4 md:mb-6 rounded-full transition-all duration-300 group-hover:w-20"
                      style={{ backgroundColor: service.color }}
                    ></div>
                    <h3 className="font-bold text-lg md:text-xl mb-3 md:mb-4">{service.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4 md:mb-6">
                      {service.description}
                    </p>
                    <Link
                      href="/services"
                      className="text-sm font-medium hover:underline inline-flex items-center transition-colors"
                      style={{ color: service.color }}
                    >
                      Learn More <ArrowRight className="ml-1 w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="text-center mt-12 md:mt-16">
              <Button asChild size="lg" variant="outline" className="w-full sm:w-auto h-12 px-8 text-base hover:bg-background hover:shadow-md transition-all">
                <Link href="/services">View All Services</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Vision 2030 Section */}
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-4 md:space-y-6">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-balance">Supporting Saudi Vision 2030</h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                We contribute to the Kingdom's national vision through quality construction, local content development,
                and sustainable practices
              </p>
              <div className="grid sm:grid-cols-3 gap-4 md:gap-6 pt-6 md:pt-8">
                <div className="space-y-2">
                  <CheckCircle2 className="w-6 h-6 md:w-8 md:h-8 mx-auto text-[#2B4C9B]" />
                  <h3 className="font-semibold text-sm md:text-base">Urban Development</h3>
                  <p className="text-xs md:text-sm text-muted-foreground">
                    High-quality commercial and residential construction
                  </p>
                </div>
                <div className="space-y-2">
                  <CheckCircle2 className="w-6 h-6 md:w-8 md:h-8 mx-auto text-[#D93361]" />
                  <h3 className="font-semibold text-sm md:text-base">Local Content</h3>
                  <p className="text-xs md:text-sm text-muted-foreground">Job creation and skill development</p>
                </div>
                <div className="space-y-2">
                  <CheckCircle2 className="w-6 h-6 md:w-8 md:h-8 mx-auto text-[#F3763A]" />
                  <h3 className="font-semibold text-sm md:text-base">Sustainability</h3>
                  <p className="text-xs md:text-sm text-muted-foreground">
                    Environmentally conscious construction practices
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 md:py-20 gradient-bg text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 md:mb-4 text-balance">
              Ready to Start Your Next Project?
            </h2>
            <p className="text-base md:text-lg mb-6 md:mb-8 opacity-95 max-w-2xl mx-auto">
              Partner with Nafash International for reliable, high-quality construction solutions
            </p>
            <Button asChild size="lg" variant="secondary" className="w-full sm:w-auto">
              <Link href="/contact">Contact Us Today</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
