"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Scale, FileText, Users } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const [showDisclaimer, setShowDisclaimer] = useState(true)

  const keyResources = [
    {
      icon: Scale,
      title: "Legal Framework",
      description: "Learn about the legal foundations that support citizen-initiated grand jury processes.",
      buttonText: "Learn More",
      href: "/reports",
    },
    {
      icon: FileText,
      title: "Complaint Submission",
      description: "Our structured submission process helps ensure your complaint is properly documented.",
      buttonText: "Submit Now",
      href: "/complaint",
    },
    {
      icon: Users,
      title: "About Us",
      description:
        "Our committee works to ensure grand juries are lawfully selected, properly charged, and equipped with necessary resources.",
      buttonText: "Learn More",
      href: "/about",
    },
  ]

  return (
    <div className="min-h-screen bg-patriot-gray-light">
      <main className="relative">
        {/* Hero Section */}
        <section className="bg-patriot-white py-12 sm:py-16 lg:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              {/* Logo - Responsive sizing */}
              <div className="mb-6 sm:mb-8 lg:mb-12">
                <img
                  src="/images/logo.png"
                  alt="Gloucester County Grand Jury Oversight Committee Logo"
                  className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 xl:w-64 xl:h-64 mx-auto object-contain drop-shadow-2xl"
                />
              </div>

              {/* Title - Responsive text sizing */}
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-heading font-bold text-patriot-navy mb-4 sm:mb-6 leading-tight max-w-5xl mx-auto px-2">
                Gloucester County Grand Jury Oversight Committee
              </h1>

              {/* Subtitle */}
              <p className="text-base sm:text-lg lg:text-xl font-body text-gray-600 mb-8 sm:mb-10 leading-relaxed max-w-3xl mx-auto px-4">
                Ensuring accountability and transparency in our community.
              </p>

              {/* Enhanced Buttons - More prominent and button-like */}
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center max-w-3xl mx-auto px-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-patriot-red hover:bg-patriot-red-light text-patriot-white font-body font-bold px-8 sm:px-10 py-4 sm:py-5 text-lg sm:text-xl rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 transform w-full sm:w-auto min-h-[56px] sm:min-h-[64px] border-2 border-patriot-red hover:border-patriot-red-light active:scale-95"
                >
                  <Link href="/complaint" className="flex items-center justify-center gap-2">
                    <FileText className="w-5 h-5 sm:w-6 sm:h-6" />
                    Submit a Complaint
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-3 border-patriot-navy text-patriot-navy hover:bg-patriot-navy hover:text-patriot-white font-body font-bold px-8 sm:px-10 py-4 sm:py-5 text-lg sm:text-xl rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 transform bg-patriot-white w-full sm:w-auto min-h-[56px] sm:min-h-[64px] active:scale-95"
                >
                  <Link href="/reports" className="flex items-center justify-center gap-2">
                    <Scale className="w-5 h-5 sm:w-6 sm:h-6" />
                    View Reports & Documents
                  </Link>
                </Button>
              </div>

              {/* Call to Action Text */}
              <p className="text-sm sm:text-base font-body text-patriot-navy mt-6 sm:mt-8 opacity-80 max-w-2xl mx-auto px-4">
                Take action today - submit a complaint or explore our legal resources
              </p>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-12 sm:py-16 lg:py-20 bg-patriot-gray-light">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-patriot-navy mb-6 sm:mb-8">
                Our Mission
              </h2>
            </div>
            <div className="bg-patriot-white rounded-xl shadow-xl p-6 sm:p-8 lg:p-12 border-l-4 border-patriot-red">
              <p className="text-base sm:text-lg lg:text-xl font-body text-patriot-navy leading-relaxed text-center lg:text-left">
                The Oversight Committee is dedicated to restoring and safeguarding the natural, constitutional, and
                historical authority of Grand Juries to independently investigate crime and corruption by public
                officials or private actors—free from undue interference. We ensure that grand juries are lawfully
                selected, properly instructed, and fully empowered to fulfill their essential role as impartial bodies
                serving the interests of the People.
              </p>
            </div>
          </div>
        </section>

        {/* Key Resources Section */}
        <section className="py-12 sm:py-16 lg:py-20 bg-patriot-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-patriot-navy mb-4">
                Key Resources
              </h2>
              <p className="text-base sm:text-lg font-body text-gray-600 max-w-3xl mx-auto px-4">
                Access essential information and tools for understanding grand jury oversight and constitutional
                authority.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {keyResources.map((resource, index) => (
                <Card
                  key={index}
                  className="group hover:shadow-xl transition-all duration-300 bg-patriot-white border-2 border-patriot-gray-light hover:border-patriot-navy transform hover:-translate-y-1"
                >
                  <CardHeader className="text-center pb-4">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 bg-patriot-red/10 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:bg-patriot-red/20 transition-colors duration-300">
                      <resource.icon className="h-8 w-8 sm:h-10 sm:w-10 text-patriot-red" />
                    </div>
                    <CardTitle className="text-lg sm:text-xl lg:text-2xl font-heading text-patriot-navy mb-3 sm:mb-4 px-2">
                      {resource.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-center px-4 sm:px-6">
                    <CardDescription className="text-patriot-navy font-body mb-6 sm:mb-8 leading-relaxed text-sm sm:text-base">
                      {resource.description}
                    </CardDescription>
                    <Button
                      asChild
                      className="bg-patriot-navy hover:bg-patriot-navy-light text-patriot-white font-body font-semibold px-6 sm:px-8 py-2 sm:py-3 rounded-lg shadow-lg transition-all duration-200 hover:shadow-xl w-full group-hover:bg-patriot-red group-hover:hover:bg-patriot-red-light min-h-[44px]"
                    >
                      <Link href={resource.href}>{resource.buttonText}</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Disclaimer Modal - Perfectly centered on all devices */}
        <Dialog open={showDisclaimer} onOpenChange={() => {}}>
          <DialogContent
            className="w-[calc(100vw-2rem)] max-w-3xl max-h-[90vh] overflow-y-auto bg-patriot-white border-2 border-patriot-navy rounded-xl"
            hideCloseButton={true}
          >
            <DialogHeader>
              <DialogTitle className="text-xl sm:text-2xl font-heading font-bold text-patriot-navy text-center px-2">
                Important Disclaimer
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-3 sm:space-y-4 text-sm sm:text-base font-body text-patriot-navy px-2">
              <p>
                The Gloucester County Grand Jury Oversight Committee is a private, People-led initiative—not a
                government entity.
              </p>

              <p>In 1946, the US Supreme Court shifted grand jury power from the People to prosecutors.</p>

              <p>
                In 1985, a judge famously warned a grand jury could “indict a ham sandwich,” highlighting lost
                accountability and risks to justice.
              </p>

              <p>As Justice Scalia confirmed in 1992:</p>

              <blockquote className="border-l-4 border-patriot-red pl-4 italic text-patriot-red font-semibold bg-patriot-gray-light p-3 rounded-r-lg">
                The grand jury is a shield for the People—not the government’s sword.
              </blockquote>

              <p>
                We educate and advocate to restore accountability through Grand Jury Oversight, grounded in history,
                Natural Law, Common Law, and constitutional rights (5th & 14th Amendments; 18 U.S. Code §§ 3332, 241,
                242).
              </p>

              <p className="font-semibold">For educational purposes only. No legal advice.</p>
            </div>
            <div className="flex justify-center pt-4 sm:pt-6 px-2">
              <Button
                onClick={() => setShowDisclaimer(false)}
                className="bg-patriot-navy hover:bg-patriot-navy-light text-patriot-white font-body font-semibold px-6 sm:px-8 py-3 rounded-lg shadow-lg transition-colors w-full sm:w-auto min-h-[48px]"
              >
                I Understand
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </main>
    </div>
  )
}
