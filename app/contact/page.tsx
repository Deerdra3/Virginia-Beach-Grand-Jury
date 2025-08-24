"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    inquiryType: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (value: string) => {
    setFormData((prev) => ({ ...prev, inquiryType: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus("idle")

    try {
      const response = await fetch("https://formspree.io/f/mgvyjgla", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitStatus("success")
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          inquiryType: "",
          message: "",
        })
        // Reset success message after 5 seconds
        setTimeout(() => setSubmitStatus("idle"), 5000)
      } else {
        setSubmitStatus("error")
      }
    } catch (error) {
      console.error("Form submission error:", error)
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-patriot-gray-light">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-12">
          <img
            src="/images/logo.png"
            alt="Gloucester County Grand Jury Oversight Committee Logo"
            className="w-24 h-24 mx-auto mb-6 object-contain drop-shadow-lg"
          />
          <h1 className="text-4xl font-bold text-patriot-navy font-heading mb-4">Contact Us</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto font-body">
            Get in touch with the Gloucester County People's Grand Jury Oversight Committee. We're here to answer your
            questions and provide information about our mission.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Information */}
          <Card className="bg-patriot-white border-patriot-navy shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl font-heading text-patriot-navy">Get In Touch</CardTitle>
              <CardDescription className="text-lg font-body text-patriot-navy">
                Contact information and meeting details
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <MapPin className="h-6 w-6 text-patriot-red mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-heading font-semibold text-patriot-navy mb-2">Meeting Location</h3>
                    <p className="text-patriot-navy font-body">
                      Gloucester Public Library
                      <br />
                      6467 Main Street
                      <br />
                      Gloucester, VA 23061
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Clock className="h-6 w-6 text-patriot-red mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-heading font-semibold text-patriot-navy mb-2">Meeting Schedule</h3>
                    <p className="text-patriot-navy font-body">
                      Monthly meetings
                      <br />
                      Last Monday of each month
                      <br />
                      6:00 PM - 8:00 PM
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Phone className="h-6 w-6 text-patriot-red mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-heading font-semibold text-patriot-navy mb-2">Phone</h3>
                    <p className="text-patriot-navy font-body">Susan Austin: (757) 765-0411</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Mail className="h-6 w-6 text-patriot-red mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-heading font-semibold text-patriot-navy mb-2">Email</h3>
                    <p className="text-patriot-navy font-body">Use the contact form to send us a message</p>
                  </div>
                </div>
              </div>

              <div className="bg-patriot-gray-light p-6 rounded-lg border-l-4 border-patriot-red">
                <h3 className="font-heading font-semibold text-patriot-navy mb-3">Next Meeting</h3>
                <p className="text-patriot-navy font-body mb-2">
                  <strong>Date:</strong> Last Monday of the month
                </p>
                <p className="text-patriot-navy font-body mb-2">
                  <strong>Time:</strong> 6:00 PM
                </p>
                <p className="text-patriot-navy font-body">
                  <strong>Location:</strong> Gloucester Public Library
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Contact Form */}
          <Card className="bg-patriot-white border-patriot-red shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl font-heading text-patriot-navy">Send Us a Message</CardTitle>
              <CardDescription className="text-lg font-body text-patriot-navy">
                We'll get back to you as soon as possible
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-patriot-navy font-heading font-semibold">
                      Full Name *
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      disabled={isSubmitting}
                      className="border-patriot-navy focus:border-patriot-red"
                      placeholder="Your full name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-patriot-navy font-heading font-semibold">
                      Email Address *
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      disabled={isSubmitting}
                      className="border-patriot-navy focus:border-patriot-red"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-patriot-navy font-heading font-semibold">
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      disabled={isSubmitting}
                      className="border-patriot-navy focus:border-patriot-red"
                      placeholder="(757) 123-4567"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="inquiryType" className="text-patriot-navy font-heading font-semibold">
                      Inquiry Type
                    </Label>
                    <Select value={formData.inquiryType} onValueChange={handleSelectChange} disabled={isSubmitting}>
                      <SelectTrigger className="border-patriot-navy focus:border-patriot-red">
                        <SelectValue placeholder="Select inquiry type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">General Information</SelectItem>
                        <SelectItem value="meeting">Meeting Information</SelectItem>
                        <SelectItem value="membership">Committee Membership</SelectItem>
                        <SelectItem value="legal">Legal Questions</SelectItem>
                        <SelectItem value="complaint">Submit Complaint</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject" className="text-patriot-navy font-heading font-semibold">
                    Subject *
                  </Label>
                  <Input
                    id="subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    disabled={isSubmitting}
                    className="border-patriot-navy focus:border-patriot-red"
                    placeholder="Brief subject of your message"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-patriot-navy font-heading font-semibold">
                    Message *
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    disabled={isSubmitting}
                    rows={6}
                    className="border-patriot-navy focus:border-patriot-red resize-none"
                    placeholder="Please provide details about your inquiry or message..."
                  />
                </div>

                {submitStatus === "success" && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <p className="text-green-800 font-body">
                      Thank you for your message! We'll get back to you as soon as possible.
                    </p>
                  </div>
                )}

                {submitStatus === "error" && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <p className="text-red-800 font-body">
                      There was an error sending your message. Please try again or contact us directly.
                    </p>
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-patriot-red hover:bg-red-700 text-patriot-white font-body font-semibold py-3 text-lg disabled:opacity-50"
                >
                  <Send className="h-5 w-5 mr-2" />
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Additional Information */}
        <div className="mt-12">
          <Card className="bg-patriot-white border-patriot-navy shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl font-heading text-patriot-navy text-center">About Our Committee</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-lg max-w-none">
              <div className="text-center space-y-4 text-patriot-navy font-body">
                <p className="leading-relaxed">
                  The Gloucester County People's Grand Jury Oversight Committee is dedicated to ensuring proper
                  oversight of grand jury proceedings and protecting constitutional rights within our community.
                </p>
                <p className="leading-relaxed">
                  We meet monthly to discuss issues related to grand jury independence, constitutional law, and citizen
                  oversight. All meetings are open to the public, and we encourage community participation.
                </p>
                <p className="leading-relaxed">
                  For urgent matters or immediate assistance, please contact Susan Austin at (757) 765-0411.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
