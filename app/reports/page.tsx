"use client"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FileText, Scale, ExternalLink, Globe, Download, Eye, ChevronLeft, ChevronRight } from "lucide-react"

// Cache buster for PDF final update
const CACHE_BUSTER = `pdf-final-${Date.now()}`

export default function ReportsPage() {
  const [currentPage, setCurrentPage] = useState(1)
  const [isDownloading, setIsDownloading] = useState(false)
  const totalPages = 5

  // PDF download function with new cache buster
  const downloadPDF = async () => {
    setIsDownloading(true)

    try {
      // Create download link for the PDF with new cache buster
      const link = document.createElement("a")
      link.href = `/api/download-document?type=pdf&cb=${CACHE_BUSTER}`
      link.download = `gloucester-demand-documents.pdf`
      link.style.display = "none"

      // Trigger download
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } catch (error) {
      console.error("Error downloading PDF:", error)
      alert("There was an issue downloading the document. Please try again or contact support.")
    } finally {
      setIsDownloading(false)
    }
  }

  // Updated single page download function with new cache buster
  const downloadSinglePage = (pageNum: number) => {
    const link = document.createElement("a")
    link.href = `/api/download-document?type=page&page=${pageNum}&cb=${CACHE_BUSTER}`
    link.download = `gloucester-demand-documents-page-${pageNum}.png`
    link.style.display = "none"

    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const nextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1)
  }

  const prevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1)
  }

  const renderPage = (pageNumber: number) => {
    const pageImages = {
      1: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1-vWsllMsyV5vIDDaWEksd8v0yCccTYo.png",
      2: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2-ie8LAQpmmrTp1vRamIXHPUnTEwQFb4.png",
      3: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3-4cGDhlvUZe2sKGGhhvtnb2WkaE7Ujq.png",
      4: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4-ry6q9RMUFARMBpeCZXmHuDYezZoPLv.png",
      5: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5-Jkz8hZzTBHU6jmcaoDcwVK8L2E7y07.png",
    }

    return (
      <div className="bg-white border border-gray-300 rounded-lg p-2 sm:p-4 shadow-inner">
        <img
          src={pageImages[pageNumber as keyof typeof pageImages] || "/placeholder.svg"}
          alt={`Gloucester Demand Documents - Page ${pageNumber}`}
          className="w-full h-auto max-w-full mx-auto rounded border border-gray-200"
          style={{ maxHeight: "600px", objectFit: "contain" }}
          crossOrigin="anonymous"
        />
      </div>
    )
  }

  // Page descriptions based on OCR content
  const getPageDescription = (pageNum: number) => {
    const descriptions = {
      1: "Federal Request Letter - Formal request to President Trump, AG Bondi, FBI Director Patel under 18 U.S.C. § 3332 (June 2, 2025)",
      2: "15 Demands for Rule-of-Law People's Grand Jury Oversight - Detailed demands for grand jury independence and authority",
      3: "Committee Statement & Member Signatures - Statement from Gloucester County People's Grand Jury Oversight Committee with initial signatures",
      4: "Additional Committee Member Signatures - Continuation of committee member names and signatures (Page 2 of signatures)",
      5: "Public Notice for June 30, 2025 Meeting - Official public meeting notice with contact: Susan Austin 757-765-0411",
    }
    return descriptions[pageNum as keyof typeof descriptions] || `Page ${pageNum}`
  }

  return (
    <div className="min-h-screen bg-patriot-gray-light">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="text-center mb-8 sm:mb-12">
          <img
            src="/images/logo.png"
            alt="Gloucester County Grand Jury Oversight Committee Logo"
            className="w-16 h-16 sm:w-24 sm:h-24 mx-auto mb-4 sm:mb-6 object-contain drop-shadow-lg"
          />
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-patriot-navy font-heading mb-3 sm:mb-4">
            Reports & Documents
          </h1>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto font-body px-4">
            Legal framework and resources for understanding grand jury oversight and constitutional authority.
          </p>
        </div>

        <Tabs defaultValue="committee-documents" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6 sm:mb-8 bg-patriot-white border-2 border-patriot-navy rounded-lg overflow-hidden">
            <TabsTrigger
              value="committee-documents"
              className="text-xs sm:text-sm text-patriot-navy font-heading font-semibold data-[state=active]:bg-patriot-navy data-[state=active]:text-patriot-white px-3 py-2 sm:py-3 rounded-none border-r border-patriot-navy last:border-r-0 transition-colors duration-200"
            >
              Committee Documents
            </TabsTrigger>
            <TabsTrigger
              value="legal-framework"
              className="text-xs sm:text-sm text-patriot-navy font-heading font-semibold data-[state=active]:bg-patriot-navy data-[state=active]:text-patriot-white px-3 py-2 sm:py-3 rounded-none border-r border-patriot-navy last:border-r-0 transition-colors duration-200"
            >
              Legal Framework
            </TabsTrigger>
            <TabsTrigger
              value="resources"
              className="text-xs sm:text-sm text-patriot-navy font-heading font-semibold data-[state=active]:bg-patriot-navy data-[state=active]:text-patriot-white px-3 py-2 sm:py-3 rounded-none transition-colors duration-200"
            >
              Resources
            </TabsTrigger>
          </TabsList>

          <TabsContent value="committee-documents" className="space-y-6 sm:space-y-8">
            {/* Gloucester Demand Documents */}
            <Card className="bg-patriot-white border-patriot-red shadow-lg">
              <CardHeader>
                <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
                  <FileText className="h-10 w-10 sm:h-12 sm:w-12 text-patriot-red flex-shrink-0" />
                  <div className="min-w-0">
                    <CardTitle className="text-xl sm:text-2xl font-heading text-patriot-navy">
                      Gloucester Demand Documents
                    </CardTitle>
                    <CardDescription className="text-base sm:text-lg font-body text-patriot-navy">
                      Official federal request and demands under 18 U.S.C. § 3332
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 sm:space-y-6">
                <div className="bg-patriot-gray-light p-4 sm:p-6 rounded-lg border-l-4 border-patriot-red">
                  <p className="text-patriot-navy font-body leading-relaxed mb-3 sm:mb-4 text-sm sm:text-base">
                    This 5-page document contains the formal federal request submitted to President Donald J. Trump,
                    Attorney General Pamela Bondi, and FBI Director Kash Patel, along with 15 specific demands for
                    rule-of-law people's grand jury oversight in Gloucester County, Virginia. The document includes
                    committee member signatures and a public meeting notice.
                  </p>
                  <div className="text-xs sm:text-sm text-patriot-navy font-body space-y-1">
                    <div>
                      <strong>Document Title:</strong> gloucester-demand-documents.pdf
                    </div>
                    <div>
                      <strong>Date:</strong> June 2, 2025 (Updated: July 20, 2025)
                    </div>
                    <div>
                      <strong>Authority:</strong> 18 U.S.C. § 3332, Fifth Amendment
                    </div>
                    <div>
                      <strong>Pages:</strong> 5 pages total
                    </div>
                    <div>
                      <strong>Contact:</strong> Susan Austin 757-765-0411
                    </div>
                  </div>
                </div>

                {/* Full Document Preview with Navigation */}
                <div className="bg-patriot-white border-2 border-patriot-navy rounded-lg overflow-hidden">
                  <div className="bg-patriot-navy text-patriot-white p-3 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-2 sm:space-y-0">
                    <h3 className="text-base sm:text-lg font-heading font-semibold flex items-center gap-2">
                      <Eye className="h-4 w-4 sm:h-5 sm:w-5" />
                      gloucester-demand-documents.pdf Preview
                    </h3>
                    <div className="flex items-center gap-2 sm:gap-4">
                      <span className="text-xs sm:text-sm font-body">
                        Page {currentPage} of {totalPages}
                      </span>
                      <div className="flex gap-1 sm:gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={prevPage}
                          disabled={currentPage === 1}
                          className="text-patriot-white hover:bg-patriot-white hover:text-patriot-navy p-1 sm:p-2 min-h-[36px] min-w-[36px]"
                        >
                          <ChevronLeft className="h-3 w-3 sm:h-4 sm:w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={nextPage}
                          disabled={currentPage === totalPages}
                          className="text-patriot-white hover:bg-patriot-white hover:text-patriot-navy p-1 sm:p-2 min-h-[36px] min-w-[36px]"
                        >
                          <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                  <div className="p-3 sm:p-6">{renderPage(currentPage)}</div>

                  {/* Page Navigation */}
                  <div className="bg-patriot-gray-light p-3 sm:p-4 border-t">
                    <div className="flex justify-center gap-1 sm:gap-2 mb-3 sm:mb-4">
                      {[1, 2, 3, 4, 5].map((page) => (
                        <Button
                          key={page}
                          variant={currentPage === page ? "default" : "outline"}
                          size="sm"
                          onClick={() => setCurrentPage(page)}
                          className={
                            currentPage === page
                              ? "bg-patriot-navy text-patriot-white min-h-[36px] min-w-[36px] text-sm"
                              : "border-patriot-navy text-patriot-navy hover:bg-patriot-navy hover:text-patriot-white min-h-[36px] min-w-[36px] text-sm"
                          }
                        >
                          {page}
                        </Button>
                      ))}
                    </div>

                    {/* Download current page button */}
                    <div className="flex justify-center mb-3 sm:mb-4">
                      <Button
                        onClick={() => downloadSinglePage(currentPage)}
                        variant="outline"
                        size="sm"
                        className="border-patriot-red text-patriot-red hover:bg-patriot-red hover:text-patriot-white text-xs sm:text-sm min-h-[40px]"
                      >
                        <Download className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                        Download Page {currentPage}
                      </Button>
                    </div>

                    <div className="text-center text-xs sm:text-sm text-patriot-navy font-body px-2">
                      <p>
                        <strong>Page {currentPage}:</strong> {getPageDescription(currentPage)}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                  <Button
                    onClick={downloadPDF}
                    disabled={isDownloading}
                    className="bg-patriot-navy hover:bg-patriot-navy-light text-patriot-white font-body font-semibold px-4 sm:px-8 py-3 sm:py-4 text-sm sm:text-lg flex items-center justify-center gap-2 sm:gap-3 disabled:opacity-50 min-h-[48px]"
                  >
                    <Download className="h-4 w-4 sm:h-5 sm:w-5" />
                    {isDownloading ? "Downloading..." : "Download gloucester-demand-documents.pdf"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="legal-framework" className="space-y-8">
            {/* Grand Jury Powers and Independence */}
            <Card className="bg-patriot-white border-patriot-navy">
              <CardHeader>
                <CardTitle className="text-2xl font-heading text-patriot-navy flex items-center gap-3">
                  <Scale className="h-6 w-6 text-patriot-red" />
                  Grand Jury Powers and Independence
                </CardTitle>
              </CardHeader>
              <CardContent className="prose prose-lg max-w-none">
                <div className="space-y-4 text-patriot-navy font-body">
                  <p className="leading-relaxed">
                    The grand jury has historical roots in English common law and was incorporated into the American
                    legal system as a safeguard against arbitrary prosecution. The Fifth Amendment to the U.S.
                    Constitution guarantees the right to grand jury indictment for serious federal crimes.
                  </p>
                  <p className="leading-relaxed">
                    Courts have interpreted <strong className="text-patriot-red">18 U.S.C. § 3332</strong> as creating a
                    duty for U.S. attorneys to present information from citizens to the grand jury when requested,
                    though the scope and enforcement of this duty has varied across jurisdictions.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* 18 U.S. Code § 3332 */}
            <Card className="bg-patriot-white border-patriot-red">
              <CardHeader>
                <CardTitle className="text-2xl font-heading text-patriot-navy flex items-center gap-3">
                  <FileText className="h-6 w-6 text-patriot-red" />
                  18 U.S. Code § 3332 - Powers and Duties of Grand Jury
                </CardTitle>
                <CardDescription className="text-lg font-body text-patriot-navy">
                  Understanding the role and responsibilities of a federal grand jury
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-patriot-gray-light p-6 rounded-lg border-l-4 border-patriot-red">
                  <h3 className="text-lg font-heading font-semibold text-patriot-navy mb-4">Statutory Text:</h3>
                  <div className="space-y-4 text-patriot-navy font-body">
                    <p className="leading-relaxed italic">
                      (a) It shall be the duty of each grand jury impaneled within any judicial district to inquire into
                      offenses against the criminal laws of the United States alleged to have been committed within that
                      district. Such alleged offenses may be brought to the attention of the grand jury by the court or
                      by any attorney appearing on behalf of the United States for the presentation of evidence. Any
                      such attorney receiving information concerning such an alleged offense from any other person
                      shall, if requested by such other person, inform the grand jury of such alleged offense, the
                      identity of such other person, and such attorney's action or recommendation.
                    </p>
                  </div>
                </div>

                <div className="bg-patriot-red p-6 rounded-lg">
                  <h3 className="text-lg font-heading font-semibold text-patriot-white mb-4">Key Points:</h3>
                  <ul className="space-y-3 text-patriot-white font-body">
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-patriot-white rounded-full mt-2 flex-shrink-0"></div>
                      <span>
                        Grand juries have the duty to inquire into federal criminal offenses within their district
                      </span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-patriot-white rounded-full mt-2 flex-shrink-0"></div>
                      <span>Offenses can be brought to the grand jury's attention by the court or U.S. attorneys</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-patriot-white rounded-full mt-2 flex-shrink-0"></div>
                      <span>
                        U.S. attorneys must inform the grand jury of alleged offenses when requested by the person
                        providing the information
                      </span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* 18 U.S. Code § 241 - Conspiracy Against Rights */}
            <Card className="bg-patriot-white border-patriot-red">
              <CardHeader>
                <CardTitle className="text-2xl font-heading text-patriot-navy flex items-center gap-3">
                  <Scale className="h-6 w-6 text-patriot-red" />
                  18 U.S. Code § 241 - Conspiracy Against Rights
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-patriot-gray-light p-6 rounded-lg border-l-4 border-patriot-red">
                  <div className="space-y-4 text-patriot-navy font-body">
                    <p className="leading-relaxed">
                      If two or more persons conspire to injure, oppress, threaten, or intimidate any person in any
                      State, Territory, Commonwealth, Possession, or District in the free exercise or enjoyment of any
                      right or privilege secured to him by the Constitution or laws of the United States, or because of
                      his having so exercised the same; or
                    </p>
                    <p className="leading-relaxed">
                      If two or more persons go in disguise on the highway, or on the premises of another, with intent
                      to prevent or hinder his free exercise or enjoyment of any right or privilege so secured—
                    </p>
                    <p className="leading-relaxed">
                      They shall be fined under this title or imprisoned not more than ten years, or both; and if death
                      results from the acts committed in violation of this section or if such acts include kidnapping or
                      an attempt to kidnap, aggravated sexual abuse or an attempt to commit aggravated sexual abuse, or
                      an attempt to kill, they shall be fined under this title or imprisoned for any term of years or
                      for life, or both, or may be sentenced to death.
                    </p>
                  </div>
                </div>

                <div className="bg-patriot-red p-6 rounded-lg">
                  <h3 className="text-lg font-heading font-semibold text-patriot-white mb-4">Key Points:</h3>
                  <ul className="space-y-3 text-patriot-white font-body">
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-patriot-white rounded-full mt-2 flex-shrink-0"></div>
                      <span>Requires two or more persons acting in conspiracy to violate constitutional rights</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-patriot-white rounded-full mt-2 flex-shrink-0"></div>
                      <span>
                        Covers intimidation, oppression, threats, or injury to prevent exercise of constitutional rights
                      </span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-patriot-white rounded-full mt-2 flex-shrink-0"></div>
                      <span>Includes conspiracies involving disguises on highways or private premises</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* 18 U.S. Code § 242 - Deprivation of Rights Under Color of Law */}
            <Card className="bg-patriot-white border-patriot-red">
              <CardHeader>
                <CardTitle className="text-2xl font-heading text-patriot-navy flex items-center gap-3">
                  <Scale className="h-6 w-6 text-patriot-red" />
                  18 U.S. Code § 242 - Deprivation of Rights Under Color of Law
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-patriot-gray-light p-6 rounded-lg border-l-4 border-patriot-red">
                  <div className="space-y-4 text-patriot-navy font-body">
                    <p className="leading-relaxed">
                      Whoever, under color of any law, statute, ordinance, regulation, or custom, willfully subjects any
                      person in any State, Territory, Commonwealth, Possession, or District to the deprivation of any
                      rights, privileges, or immunities secured or protected by the Constitution or laws of the United
                      States, or to different punishments, pains, or penalties, on account of such person being an
                      alien, or by reason of his color, or race, than are prescribed for the punishment of citizens,
                      shall be fined under this title or imprisoned not more than one year, or both;
                    </p>
                    <p className="leading-relaxed">
                      And if bodily injury results from the acts committed in violation of this section or if such acts
                      include the use, attempted use, or threatened use of a dangerous weapon, explosives, or fire,
                      shall be fined under this title or imprisoned not more than ten years, or both;
                    </p>
                    <p className="leading-relaxed">
                      And if death results from the acts committed in violation of this section or if such acts include
                      kidnapping or an attempt to kidnap, aggravated sexual abuse, or an attempt to commit aggravated
                      sexual abuse, or an attempt to kill, shall be fined under this title, or imprisoned for any term
                      of years or for life, or both, or may be sentenced to death.
                    </p>
                  </div>
                </div>

                <div className="bg-patriot-red p-6 rounded-lg">
                  <h3 className="text-lg font-heading font-semibold text-patriot-white mb-4">Key Points:</h3>
                  <ul className="space-y-3 text-patriot-white font-body">
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-patriot-white rounded-full mt-2 flex-shrink-0"></div>
                      <span>
                        Applies to anyone acting "under color of law" - including police, judges, prosecutors, and other
                        officials
                      </span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-patriot-white rounded-full mt-2 flex-shrink-0"></div>
                      <span>Requires willful deprivation of constitutional rights, privileges, or immunities</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-patriot-white rounded-full mt-2 flex-shrink-0"></div>
                      <span>Prohibits discriminatory treatment based on race, color, or alien status</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-patriot-white rounded-full mt-2 flex-shrink-0"></div>
                      <span>
                        Enhanced penalties for cases involving bodily injury, weapons, or death - up to life
                        imprisonment or death penalty
                      </span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="resources" className="space-y-8">
            {/* RestoreGrandJuryRights.org Resource */}
            <Card className="bg-patriot-white border-patriot-red shadow-lg">
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <Globe className="h-12 w-12 text-patriot-red" />
                  <div>
                    <CardTitle className="text-2xl font-heading text-patriot-navy">
                      RestoreGrandJuryRights.org Resources
                    </CardTitle>
                    <CardDescription className="text-lg font-body text-patriot-navy">
                      Extensive collection of grand jury resources
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-patriot-gray-light p-6 rounded-lg border-l-4 border-patriot-red">
                  <p className="text-patriot-navy font-body leading-relaxed mb-4">
                    Visit RestoreGrandJuryRights.org for an extensive collection of resources dedicated to understanding
                    grand juries, constitutional sheriffs, and citizen justice in America. This resource page is curated
                    by Burk Stringfellow and continues to evolve for the benefit of all counties.
                  </p>
                </div>

                <div className="bg-patriot-red p-6 rounded-lg">
                  <h3 className="text-xl font-heading font-semibold text-patriot-white mb-4">
                    Available Resources Include:
                  </h3>
                  <ul className="space-y-3 text-patriot-white font-body">
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-patriot-white rounded-full mt-2 flex-shrink-0"></div>
                      <span>American Grand Jury information</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-patriot-white rounded-full mt-2 flex-shrink-0"></div>
                      <span>The Lawful Voice of the Community: The Grand Jury (Brenner, 1995)</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-patriot-white rounded-full mt-2 flex-shrink-0"></div>
                      <span>Grand Jury Administrator Course materials</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-patriot-white rounded-full mt-2 flex-shrink-0"></div>
                      <span>US Grand Jury History Book (Younger, 2022)</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-patriot-white rounded-full mt-2 flex-shrink-0"></div>
                      <span>Examples of People's/Citizen Grand Juries</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-patriot-white rounded-full mt-2 flex-shrink-0"></div>
                      <span>Historical speeches and presentations</span>
                    </li>
                  </ul>
                </div>

                <div className="text-center">
                  <Button
                    asChild
                    className="bg-patriot-navy hover:bg-patriot-navy-light text-patriot-white font-body font-semibold px-8 py-4 text-lg"
                  >
                    <a
                      href="https://restoregrandjuryrights.org/resource/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3"
                    >
                      <ExternalLink className="h-5 w-5" />
                      Visit Resource Center
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
