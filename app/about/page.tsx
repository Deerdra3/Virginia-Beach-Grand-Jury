import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Scale, BookOpen, Target, Shield, Heart } from "lucide-react"

export default function AboutPage() {
  const principles = [
    {
      icon: Scale,
      title: "Constitutional Authority",
      description:
        "Upholding the constitutional right of grand juries to operate independently and investigate without interference.",
    },
    {
      icon: Shield,
      title: "Transparency",
      description:
        "Promoting transparency in grand jury processes while respecting necessary confidentiality requirements.",
    },
    {
      icon: Users,
      title: "Citizen Empowerment",
      description:
        "Educating citizens about their rights and responsibilities regarding grand jury service and oversight.",
    },
    {
      icon: Target,
      title: "Accountability",
      description: "Ensuring public officials and institutions are held accountable for proper grand jury procedures.",
    },
    {
      icon: BookOpen,
      title: "Education",
      description: "Providing resources and education about grand jury history, law, and citizen rights.",
    },
    {
      icon: Heart,
      title: "Service to Community",
      description: "Serving the people of Gloucester County with integrity and dedication to justice.",
    },
  ]

  return (
    <div className="min-h-screen bg-patriot-gray-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-heading text-patriot-navy mb-4">About Us</h1>
          <p className="text-xl font-body text-gray-600 max-w-3xl mx-auto">
            The Gloucester County Virginia Grand Jury Oversight Committee is dedicated to preserving the constitutional
            authority and independence of grand juries in our community.
          </p>
        </div>

        {/* Mission Statement */}
        <section className="mb-16">
          <Card className="bg-patriot-red border-patriot-red">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-heading text-patriot-white">Our Mission</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose prose-lg max-w-none text-patriot-white space-y-4">
                <p className="text-center leading-relaxed font-body">
                  The Oversight Committee was established to restore and safeguard the natural, constitutional, and
                  historical authority of Grand Juries, ensuring they function as intended—as independent bodies serving
                  the interests of the People.
                </p>

                <p className="font-semibold font-body text-patriot-white">
                  We work diligently to ensure that grand juries are:
                </p>

                <ul className="space-y-3 text-patriot-white">
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-patriot-red rounded-full mt-2 flex-shrink-0"></div>
                    <span className="font-body">Lawfully selected, in accordance with established procedures.</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-patriot-red rounded-full mt-2 flex-shrink-0"></div>
                    <span className="font-body">
                      Properly instructed, fully informed of their powers, duties, and responsibilities.
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-patriot-red rounded-full mt-2 flex-shrink-0"></div>
                    <span className="font-body">
                      Equipped with essential resources to conduct comprehensive and impartial investigations.
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-patriot-red rounded-full mt-2 flex-shrink-0"></div>
                    <span className="font-body">
                      Free from improper influence or interference in their deliberations and decisions.
                    </span>
                  </li>
                </ul>

                <p className="text-center leading-relaxed font-body">
                  We affirm the Grand Jury's right and duty to independently investigate crime and corruption—whether by
                  public officials or private actors—free from undue interference.
                </p>

                <p className="text-center leading-relaxed font-medium font-body">
                  Our efforts are guided by a profound respect for the rule of law and the constitutional principles
                  upon which our Republic stands.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Historical Context */}
        <section className="mb-16">
          <h2 className="text-3xl font-heading text-patriot-navy mb-8 text-center">Historical Context</h2>
          <div className="max-w-4xl mx-auto">
            <Card className="bg-patriot-white">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl font-heading text-patriot-navy">
                  Restoring a 1,000-Year Legacy of People's Oversight
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose prose-lg max-w-none text-patriot-navy space-y-4">
                  <p className="font-body">
                    For nearly a millennium, Grand Juries have protected People from abuse—rooted in Natural Law,
                    affirmed by the Magna Carta, established in Common Law, and enshrined in American Constitutional
                    tradition and history.
                  </p>
                  <p className="font-body">
                    People's oversight of Grand Juries is not new, it's a longstanding practice—a fundamental,
                    essential, and unalienable right to ensure justice and accountability.
                  </p>
                  <p className="font-body">
                    Though suppressed in recent decades—particularly after the 1946 Federal Criminal Procedures changes,
                    this sacred right and civic duty is being renewed.
                  </p>
                  <p className="font-body">
                    The growing RestoreGrandJuryRights.org movement—launched in Virginia Beach, Virginia—empowers People
                    to reclaim the Grand Jury's full authority to investigate corruption without interference, public or
                    private. Drawing on U.S. Supreme Court precedents like the 1992 ruling in United States v. Williams,
                    we advocate for restoring the grand jury's role as a tool for the people.
                  </p>
                  <p className="font-semibold font-body text-patriot-navy">Our mission is clear:</p>
                  <ul className="space-y-2 text-patriot-navy font-body ml-4">
                    <li>Restore transparency</li>
                    <li>Reclaim accountability</li>
                    <li>Renew the People's Grand Jury power</li>
                  </ul>
                  <blockquote className="border-l-4 border-patriot-red pl-4 italic text-gray-700">
                    "Local action equals national impact." — General Flynn
                  </blockquote>
                  <p className="font-semibold font-body text-patriot-navy">Join the movement.</p>
                  <p className="text-center font-body">
                    Visit{" "}
                    <a
                      href="https://RestoreGrandJuryRights.org"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-patriot-red hover:text-patriot-red-light underline"
                    >
                      RestoreGrandJuryRights.org
                    </a>{" "}
                    to launch a People's Grand Jury Oversight Committee in your county or city and take action for a
                    more just America.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Our Focus */}
        <section className="mb-16">
          <h2 className="text-3xl font-heading text-patriot-navy mb-8 text-center">Our Focus</h2>
          <div className="max-w-4xl mx-auto">
            <Card className="bg-patriot-white">
              <CardContent className="pt-6">
                <div className="prose prose-lg max-w-none text-patriot-navy space-y-4">
                  <p className="font-body">
                    The Gloucester County Virginia Grand Jury Oversight Committee is focused on issues impacting the
                    broader community and those not properly addressed through other means. Our oversight ensures that
                    matters of public importance receive appropriate attention and investigation.
                  </p>
                  <p className="font-semibold font-body text-patriot-navy mb-4">We are particularly concerned with:</p>
                  <ul className="space-y-3 text-patriot-navy">
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-patriot-red rounded-full mt-2 flex-shrink-0"></div>
                      <span className="font-body">Systemic issues affecting public trust in government</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-patriot-red rounded-full mt-2 flex-shrink-0"></div>
                      <span className="font-body">Accountability of public officials</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-patriot-red rounded-full mt-2 flex-shrink-0"></div>
                      <span className="font-body">Proper functioning of public institutions</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-patriot-red rounded-full mt-2 flex-shrink-0"></div>
                      <span className="font-body">
                        Matters that impact the welfare of The Gloucester County residents
                      </span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Core Principles */}
        <section className="mb-16">
          <h2 className="text-3xl font-heading text-patriot-navy mb-8 text-center">Our Core Principles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {principles.map((principle, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow bg-patriot-white">
                <CardHeader className="text-center">
                  <div className="w-16 h-16 bg-patriot-gray-light rounded-full flex items-center justify-center mx-auto mb-4">
                    <principle.icon className="h-8 w-8 text-patriot-navy" />
                  </div>
                  <CardTitle className="text-xl font-heading text-patriot-navy">{principle.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-patriot-navy text-center font-body">{principle.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Legal Foundation */}
        <section>
          <h2 className="text-3xl font-heading text-patriot-navy mb-8 text-center">Legal Foundation</h2>
          <Card className="bg-patriot-white">
            <CardHeader>
              <CardTitle className="text-center font-heading text-patriot-navy">
                Constitutional and Legal Basis
              </CardTitle>
              <CardDescription className="text-center font-body text-patriot-navy">
                Our authority and mission are grounded in established constitutional and federal law
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold font-heading text-patriot-navy mb-3">
                    Constitutional Authority
                  </h3>
                  <ul className="space-y-2 text-patriot-navy">
                    <li className="font-body">
                      <strong>Fifth Amendment:</strong> Grand jury indictment requirement for felonies
                    </li>
                    <li className="font-body">
                      <strong>Historical Precedent:</strong> Common law tradition of citizen oversight
                    </li>
                    <li className="font-body">
                      <strong>Due Process:</strong> Ensuring fair and lawful procedures
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold font-heading text-patriot-navy mb-3">Federal Statutes</h3>
                  <ul className="space-y-2 text-patriot-navy">
                    <li className="font-body">
                      <strong>18 USC 3332:</strong> Powers and duties of grand juries
                    </li>
                    <li className="font-body">
                      <strong>18 USC 241:</strong> Conspiracy against rights
                    </li>
                    <li className="font-body">
                      <strong>18 USC 242:</strong> Deprivation of rights under color of law
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}
