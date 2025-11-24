import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Target, Eye, Shield, Lightbulb, Users2, Leaf } from "lucide-react"
import Image from "next/image"

export const metadata = {
  title: "About Us - Nafash International",
  description:
    "Learn about Nafash International, our heritage, vision, mission, and core values in construction and contracting.",
}

export default function AboutPage() {
  return (
    <>
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="py-20 md:py-32 gradient-bg text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-10"></div>
          <div className="container mx-auto px-4 relative">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance leading-tight">
                About Nafash International
              </h1>
              <p className="text-lg md:text-xl lg:text-2xl opacity-95 leading-relaxed max-w-2xl mx-auto">
                A dynamic construction and infrastructure company delivering excellence across Saudi Arabia
              </p>
            </div>
          </div>
        </section>

        {/* Team and Office Building Image */}
        <section className="py-8 md:py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="aspect-[2/1] md:aspect-[2.5/1] relative rounded-xl md:rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="/professional-construction-team-at-modern-office-bu.jpg"
                  alt="Nafash International construction team"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Who We Are */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 md:mb-12 text-center">Who We Are</h2>
              <div className="space-y-6 md:space-y-8 text-base md:text-lg text-muted-foreground leading-relaxed text-center">
                <p>
                  Nafash International is a dynamic construction and infrastructure company operating across Saudi
                  Arabia. We operate under <strong className="text-foreground font-semibold">Nafash Digicom Private Limited (India)</strong>, leveraging decades
                  of technical experience in civil works, telecom infrastructure, and turnkey project delivery.
                </p>
                <p>
                  With a strong engineering foundation, we provide reliable and efficient solutions for civil,
                  commercial, residential, and industrial projects.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Heritage */}
        <section className="py-12 md:py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-8 md:mb-12 text-center">Our Heritage</h2>
            <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
              <Card>
                <CardContent className="p-6 md:p-8">
                  <div className="w-12 h-1 bg-[#2B4C9B] mb-4 md:mb-6 rounded-full"></div>
                  <h3 className="text-lg md:text-xl font-semibold mb-3 md:mb-4">Foundation (India)</h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    Our parent company, Nafash Digicom, brings more than a decade of experience delivering complex
                    telecom networks and civil infrastructure with a reputation for performance and integrity.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 md:p-8">
                  <div className="w-12 h-1 bg-[#F3763A] mb-4 md:mb-6 rounded-full"></div>
                  <h3 className="text-lg md:text-xl font-semibold mb-3 md:mb-4">Expansion (Saudi Arabia)</h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    Nafash International was established to support Saudi Arabia's rapid development. We combine local
                    execution capability with advanced technical expertise from India.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto">
              <Card className="border-primary/20">
                <CardContent className="p-6 md:p-8">
                  <Eye className="w-10 h-10 md:w-12 md:h-12 mb-4 md:mb-6 text-[#2B4C9B]" />
                  <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">Our Vision</h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    "To become one of the most trusted and preferred partners for high-impact construction,
                    infrastructure, and project services across the Middle East."
                  </p>
                </CardContent>
              </Card>
              <Card className="border-primary/20">
                <CardContent className="p-6 md:p-8">
                  <Target className="w-10 h-10 md:w-12 md:h-12 mb-4 md:mb-6 text-[#F3763A]" />
                  <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">Our Mission</h3>
                  <ul className="space-y-2 md:space-y-3 text-sm md:text-base text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-[#2B4C9B] mt-1">•</span>
                      <span>Deliver Excellence through quality and safety</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#A82B75] mt-1">•</span>
                      <span>Create Value using skilled manpower and reliable execution</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#E95047] mt-1">•</span>
                      <span>Innovate by adopting modern technologies</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#F3763A] mt-1">•</span>
                      <span>Empower communities with strong HSE practices</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-12 md:py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-8 md:mb-12 text-center">Core Values</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 max-w-6xl mx-auto">
              {[
                {
                  icon: Shield,
                  title: "Safety First",
                  description: "Full HSE compliance on every project",
                  color: "#2B4C9B",
                },
                {
                  icon: Target,
                  title: "Integrity",
                  description: "Ethical conduct and transparent communication",
                  color: "#5E277E",
                },
                {
                  icon: Target,
                  title: "Quality",
                  description: "Strict quality control and international standards",
                  color: "#A82B75",
                },
                {
                  icon: Lightbulb,
                  title: "Innovation",
                  description: "Modern technologies for better outcomes",
                  color: "#D93361",
                },
                {
                  icon: Users2,
                  title: "Collaboration",
                  description: "Strong partnerships built on trust",
                  color: "#E95047",
                },
                {
                  icon: Leaf,
                  title: "Sustainability",
                  description: "Responsible sourcing and eco-friendly operations",
                  color: "#F3763A",
                },
              ].map((value, index) => (
                <Card key={index} className="border-primary/20">
                  <CardContent className="p-4 md:p-6">
                    <value.icon className="w-8 h-8 md:w-10 md:h-10 mb-3 md:mb-4" style={{ color: value.color }} />
                    <h3 className="font-semibold text-base md:text-lg mb-1 md:mb-2">{value.title}</h3>
                    <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Why Partner With Us */}
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-8 md:mb-12 text-center">
                Why Partner With Us?
              </h2>
              <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
                {[
                  "End-to-End Solutions for the full project lifecycle",
                  "Skilled Workforce with rapid deployment",
                  "Client-Focused transparent operations",
                  "Global Expertise via our Indian parent company",
                  "Quality First approach",
                  "Excellent Safety Record",
                ].map((reason, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-5 h-5 md:w-6 md:h-6 rounded-full gradient-bg flex items-center justify-center text-white text-xs md:text-sm font-semibold flex-shrink-0 mt-0.5">
                      ✓
                    </div>
                    <p className="text-sm md:text-base text-muted-foreground">{reason}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
