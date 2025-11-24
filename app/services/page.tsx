import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { Building2, Wrench, Factory, Users, ClipboardCheck } from "lucide-react"

export const metadata = {
  title: "Services - Nafash International",
  description:
    "Comprehensive construction and contracting services including general contracting, subcontracting, fabrication, and project management.",
}

export default function ServicesPage() {
  return (
    <>
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="py-16 lg:py-24 gradient-bg text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Our Services</h1>
              <p className="text-lg md:text-xl opacity-95 leading-relaxed">
                Comprehensive construction and contracting solutions tailored to your project needs
              </p>
            </div>
          </div>
        </section>

        {/* Main Services */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="space-y-20">
              {/* General Contracting */}
              <div className="grid lg:grid-cols-2 gap-12 items-start">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <Building2 className="w-10 h-10 text-[#2B4C9B]" />
                    <h2 className="text-3xl font-bold">General Contracting</h2>
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    We manage the complete construction lifecycle from planning to handover, ensuring quality and timely
                    delivery.
                  </p>
                  <h3 className="font-semibold mb-4">Scope of Work:</h3>
                  <ul className="space-y-3">
                    {[
                      "Strategic Planning: Feasibility and timelines",
                      "Procurement: High-quality material sourcing",
                      "Execution: Civil works and structural engineering",
                      "Turnkey Delivery: Complete project handover",
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#2B4C9B] mt-2"></div>
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="aspect-[4/3] relative rounded-xl overflow-hidden">
                  <Image
                    src="/commercial-building-construction-project-with-stru.jpg"
                    alt="General contracting services"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Specialized Subcontracting */}
              <div className="grid lg:grid-cols-2 gap-12 items-start">
                <div className="aspect-[4/3] relative rounded-xl overflow-hidden lg:order-0">
                  <Image
                    src="/mep-electrical-and-hvac-installation-work-in-comme.jpg"
                    alt="Specialized subcontracting services"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="lg:order-1">
                  <div className="flex items-center gap-3 mb-4">
                    <Wrench className="w-10 h-10 text-[#5E277E]" />
                    <h2 className="text-3xl font-bold">Specialized Subcontracting</h2>
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    We support primary contractors with precise, fast, and specialized packages across multiple
                    disciplines.
                  </p>
                  <h3 className="font-semibold mb-4">Our Expertise:</h3>
                  <ul className="space-y-3">
                    {[
                      "Civil Works: Foundations, concrete, masonry",
                      "MEP & HVAC: Mechanical, electrical, plumbing, HVAC",
                      "Finishing Works: Interiors, flooring, painting",
                      "Specialized installations and fit-outs",
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#5E277E] mt-2"></div>
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Fabrication & Installation */}
              <div className="grid lg:grid-cols-2 gap-12 items-start">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <Factory className="w-10 h-10 text-[#A82B75]" />
                    <h2 className="text-3xl font-bold">Fabrication & Installation</h2>
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    In-house capability to fabricate and install specialized architectural elements with precision.
                  </p>
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-semibold mb-2">Aluminum & Glass</h3>
                      <p className="text-sm text-muted-foreground">
                        Curtain walls, structural glazing, aluminum windows
                      </p>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Doors & Joinery</h3>
                      <p className="text-sm text-muted-foreground">
                        WPC doors, steel fire-rated doors, custom woodwork
                      </p>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Metal Works</h3>
                      <p className="text-sm text-muted-foreground">
                        Stainless steel handrails, staircases, architectural metals
                      </p>
                    </div>
                  </div>
                </div>
                <div className="aspect-[4/3] relative rounded-xl overflow-hidden">
                  <Image
                    src="/aluminum-and-glass-facade-installation-with-curtai.jpg"
                    alt="Fabrication and installation services"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Resources Supply */}
              <div className="grid lg:grid-cols-2 gap-12 items-start">
                <div className="aspect-[4/3] relative rounded-xl overflow-hidden lg:order-0">
                  <Image
                    src="/construction-equipment-crane-and-skilled-workers-o.jpg"
                    alt="Resources supply services"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="lg:order-1">
                  <div className="flex items-center gap-3 mb-4">
                    <Users className="w-10 h-10 text-[#D93361]" />
                    <h2 className="text-3xl font-bold">Resources Supply</h2>
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    Short-term and long-term deployment of skilled manpower and equipment rental services.
                  </p>
                  <ul className="space-y-3">
                    {[
                      "Flexible deployment options",
                      "Qualified and experienced personnel",
                      "Well-maintained equipment fleet",
                      "Competitive rates",
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#D93361] mt-2"></div>
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Project Management */}
              <div className="grid lg:grid-cols-2 gap-12 items-start">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <ClipboardCheck className="w-10 h-10 text-[#E95047]" />
                    <h2 className="text-3xl font-bold">Project Management & Consulting</h2>
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    Effective management for profitability and timely delivery of your construction projects.
                  </p>
                  <h3 className="font-semibold mb-4">Our Capabilities:</h3>
                  <ul className="space-y-3">
                    {[
                      "Cost Control and budget management",
                      "Scheduling and timeline optimization",
                      "Risk Mitigation strategies",
                      "Quality assurance and compliance",
                      "Stakeholder communication",
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#E95047] mt-2"></div>
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="aspect-[4/3] relative rounded-xl overflow-hidden">
                  <Image
                    src="/construction-project-management-blueprints-and-pla.jpg"
                    alt="Project management services"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sectors We Serve */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Sectors We Serve</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
              {[
                { title: "Commercial", desc: "Offices, malls, retail centers", color: "#2B4C9B" },
                { title: "Industrial", desc: "Warehouses, factories, workshops", color: "#A82B75" },
                { title: "Residential", desc: "Villas, compounds, apartments", color: "#E95047" },
                { title: "Infrastructure", desc: "Civil works, utilities, telecom", color: "#F3763A" },
              ].map((sector, i) => (
                <Card key={i} className="border-primary/20 text-center">
                  <CardContent className="p-6">
                    <div className="w-12 h-1 mx-auto mb-4 rounded-full" style={{ backgroundColor: sector.color }}></div>
                    <h3 className="font-semibold text-lg mb-2">{sector.title}</h3>
                    <p className="text-sm text-muted-foreground">{sector.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Need a Custom Solution?</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Contact us to discuss your project requirements and get a tailored solution
            </p>
            <Button asChild size="lg" className="gradient-bg text-white">
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
