"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { AlertCircle, FileText, Shield, Info, CheckCircle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function ComplaintPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "Virginia",
    zipCode: "",
    complaintType: "",
    incidentDate: "",
    location: "",
    officialInvolved: "",
    description: "",
    evidence: "",
    witnessInfo: "",
    previousAction: "",
    desiredOutcome: "",
    consent: false,
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const form = e.target as HTMLFormElement
      const response = await fetch(form.action, {
        method: form.method,
        body: new FormData(form),
        headers: {
          Accept: "application/json",
        },
      })

      if (response.ok) {
        setSubmitted(true)
        // Reset form
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          address: "",
          city: "",
          state: "Virginia",
          zipCode: "",
          complaintType: "",
          incidentDate: "",
          location: "",
          officialInvolved: "",
          description: "",
          evidence: "",
          witnessInfo: "",
          previousAction: "",
          desiredOutcome: "",
          consent: false,
        })
      } else {
        throw new Error("Form submission failed")
      }
    } catch (error) {
      console.error("Error submitting form:", error)
      alert("There was an error submitting your complaint. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-patriot-gray-light flex items-center justify-center">
        <Card className="max-w-md w-full mx-4 bg-patriot-white">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="h-8 w-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl text-green-800 font-heading">Complaint Submitted</CardTitle>
            <CardDescription className="font-body">
              Your complaint has been received and will be reviewed by our committee.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-gray-600 mb-4 font-body">
              You will receive a confirmation email within 24 hours. Our committee will review your submission and
              contact you if additional information is needed.
            </p>
            <Button
              onClick={() => setSubmitted(false)}
              className="bg-patriot-navy hover:bg-patriot-navy-light text-patriot-white"
            >
              Submit Another Complaint
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-patriot-gray-light">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-patriot-navy font-heading mb-4">Submit a Complaint</h1>

          <Alert className="mb-6 border-patriot-red">
            <AlertCircle className="h-4 w-4 text-patriot-red" />
            <AlertDescription className="font-body">
              <strong>Important:</strong> It is a crime to report to the Gloucester County Grand Jury Oversight
              Committee that a crime has been committed knowing the report to be false.
            </AlertDescription>
          </Alert>
        </div>

        {/* Complaint Guidelines */}
        <Card className="mb-8 bg-patriot-white border-patriot-navy">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-patriot-navy font-heading">
              <Info className="h-5 w-5 text-patriot-red" />
              <span>Complaint Guidelines</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-patriot-navy font-body">
              Receipt of all complaints will be acknowledged by mail or email. If a matter does not fall within the
              Grand Jury investigative authority, or the Jury determines not to investigate a complaint, no action will
              be taken and you will be notified by mail or email.
            </p>

            <div className="bg-patriot-gray-light p-4 rounded-lg">
              <h3 className="font-semibold text-patriot-navy font-heading mb-3">
                The jurisdiction of the Grand Jury includes:
              </h3>
              <ul className="space-y-2 text-patriot-navy font-body">
                <li className="flex items-start space-x-3">
                  <CheckCircle className="h-4 w-4 text-patriot-red mt-1 flex-shrink-0" />
                  <span>
                    Consideration of evidence of misconduct by any bad actor including public officials within
                    Gloucester County
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-patriot-red p-4 rounded-lg">
              <h3 className="font-semibold text-patriot-white font-heading mb-3">Your complaint should include:</h3>
              <ul className="space-y-2 text-patriot-white font-body">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-patriot-white rounded-full mt-2 flex-shrink-0"></div>
                  <span>
                    <strong>Who:</strong> Specifically who or what agency is the complaint against
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-patriot-white rounded-full mt-2 flex-shrink-0"></div>
                  <span>
                    <strong>What:</strong> What is the nature of the complaint
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-patriot-white rounded-full mt-2 flex-shrink-0"></div>
                  <span>
                    <strong>Action:</strong> What action was improper or illegal
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-patriot-white rounded-full mt-2 flex-shrink-0"></div>
                  <span>
                    <strong>When/Where:</strong> When and where did the incident(s) occur
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-patriot-white rounded-full mt-2 flex-shrink-0"></div>
                  <span>
                    <strong>Consequences:</strong> What were the consequences of this action
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-patriot-white rounded-full mt-2 flex-shrink-0"></div>
                  <span>
                    <strong>Remedies:</strong> What action or remedies are you seeking
                  </span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-patriot-white rounded-full mt-2 flex-shrink-0"></div>
                  <span>
                    <strong>Why/How:</strong> Attach relevant documents and correspondence with dates
                  </span>
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>

        <form onSubmit={handleSubmit} action="https://formspree.io/f/xvgrjeqq" method="POST" className="space-y-8">
          {/* Personal Information */}
          <Card className="bg-patriot-white">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-patriot-navy font-heading">
                <FileText className="h-5 w-5 text-patriot-red" />
                <span>Personal Information</span>
              </CardTitle>
              <CardDescription className="font-body">
                Provide your contact information for acknowledgment and follow-up.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName" className="font-body">
                    First Name *
                  </Label>
                  <Input
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange("firstName", e.target.value)}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="lastName" className="font-body">
                    Last Name *
                  </Label>
                  <Input
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange("lastName", e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="email" className="font-body">
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="phone" className="font-body">
                    Phone Number
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="address" className="font-body">
                  Address
                </Label>
                <Input
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange("address", e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="city" className="font-body">
                    City
                  </Label>
                  <Input
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={(e) => handleInputChange("city", e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="state" className="font-body">
                    State
                  </Label>
                  <Input id="state" name="state" value="Virginia" disabled />
                </div>
                <div>
                  <Label htmlFor="zipCode" className="font-body">
                    ZIP Code
                  </Label>
                  <Input
                    id="zipCode"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={(e) => handleInputChange("zipCode", e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Complaint Details */}
          <Card className="bg-patriot-white">
            <CardHeader>
              <CardTitle className="text-patriot-navy font-heading">Complaint Details</CardTitle>
              <CardDescription className="font-body">
                Provide specific information about your complaint.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="complaintType" className="font-body">
                  Type of Complaint *
                </Label>
                <select
                  id="complaintType"
                  name="complaintType"
                  value={formData.complaintType}
                  onChange={(e) => handleInputChange("complaintType", e.target.value)}
                  required
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <option value="">Select complaint type</option>
                  <option value="procedural">Procedural Irregularity</option>
                  <option value="misconduct">Official Misconduct</option>
                  <option value="access">Denial of Access/Rights</option>
                  <option value="bias">Bias or Prejudice</option>
                  <option value="corruption">Corruption</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="incidentDate" className="font-body">
                    Date of Incident
                  </Label>
                  <Input
                    id="incidentDate"
                    name="incidentDate"
                    type="date"
                    value={formData.incidentDate}
                    onChange={(e) => handleInputChange("incidentDate", e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="location" className="font-body">
                    Location
                  </Label>
                  <Input
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={(e) => handleInputChange("location", e.target.value)}
                    placeholder="Court, office, etc."
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="officialInvolved" className="font-body">
                  Official(s) Involved
                </Label>
                <Input
                  id="officialInvolved"
                  name="officialInvolved"
                  value={formData.officialInvolved}
                  onChange={(e) => handleInputChange("officialInvolved", e.target.value)}
                  placeholder="Names, titles, departments"
                />
              </div>

              <div>
                <Label htmlFor="description" className="font-body">
                  Detailed Description *
                </Label>
                <Textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={(e) => handleInputChange("description", e.target.value)}
                  placeholder="Provide a detailed description of the incident or concern..."
                  className="min-h-32"
                  required
                />
              </div>

              <div>
                <Label htmlFor="evidence" className="font-body">
                  Evidence Available
                </Label>
                <Textarea
                  id="evidence"
                  name="evidence"
                  value={formData.evidence}
                  onChange={(e) => handleInputChange("evidence", e.target.value)}
                  placeholder="Describe any documents, recordings, or other evidence you have..."
                  className="min-h-24"
                />
              </div>

              <div>
                <Label htmlFor="witnessInfo" className="font-body">
                  Witness Information
                </Label>
                <Textarea
                  id="witnessInfo"
                  name="witnessInfo"
                  value={formData.witnessInfo}
                  onChange={(e) => handleInputChange("witnessInfo", e.target.value)}
                  placeholder="Names and contact information of any witnesses..."
                  className="min-h-24"
                />
              </div>

              <div>
                <Label htmlFor="previousAction" className="font-body">
                  Previous Action Taken
                </Label>
                <Textarea
                  id="previousAction"
                  name="previousAction"
                  value={formData.previousAction}
                  onChange={(e) => handleInputChange("previousAction", e.target.value)}
                  placeholder="Describe any previous complaints or actions taken regarding this matter..."
                  className="min-h-24"
                />
              </div>

              <div>
                <Label htmlFor="desiredOutcome" className="font-body">
                  Desired Outcome
                </Label>
                <Textarea
                  id="desiredOutcome"
                  name="desiredOutcome"
                  value={formData.desiredOutcome}
                  onChange={(e) => handleInputChange("desiredOutcome", e.target.value)}
                  placeholder="What resolution or action are you seeking?"
                  className="min-h-24"
                />
              </div>
            </CardContent>
          </Card>

          {/* Consent and Submit */}
          <Card className="bg-patriot-white">
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="consent"
                    name="consent"
                    checked={formData.consent}
                    onCheckedChange={(checked) => handleInputChange("consent", checked as boolean)}
                    required
                  />
                  <Label htmlFor="consent" className="text-sm leading-relaxed font-body">
                    I understand that this complaint will be reviewed by the Gloucester County Virginia Grand Jury
                    Oversight Committee. I certify that the information provided is true and accurate to the best of my
                    knowledge. I understand that providing false information may be subject to legal consequences.
                  </Label>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-patriot-navy hover:bg-patriot-navy-light text-patriot-white font-body font-semibold"
                  disabled={!formData.consent || isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Submit Complaint"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </form>
      </div>
    </div>
  )
}
