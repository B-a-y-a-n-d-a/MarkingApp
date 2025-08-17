import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Clock, FileText, Mail, Phone, MapPin } from "lucide-react"
import Link from "next/link"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-accent py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-primary-foreground mb-6">Revolutionize Your Grading Efficiency</h1>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Streamline your marking process with our intelligent grading app. Upload student scripts and marking memos
            to get started in seconds.
          </p>
          <Link href="/upload">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
              Get Started
            </Button>
          </Link>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6">About MarkingApp</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Our mission is to empower educators with cutting-edge technology that simplifies the grading process. We
                understand the challenges teachers face with time-consuming marking tasks, and we've created a solution
                that maintains academic integrity while dramatically improving efficiency.
              </p>
              <p className="text-lg text-muted-foreground">
                Built by educators, for educators, MarkingApp combines the precision of traditional marking with the
                speed of modern technology to help you focus on what matters most - teaching.
              </p>
            </div>
            <div className="bg-card rounded-lg p-8">
              <img
                src="/teacher-digital-grading.png"
                alt="Teacher using digital grading tools"
                className="w-full h-64 object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-card">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-card-foreground mb-4">Key Features</h2>
            <p className="text-xl text-muted-foreground">Everything you need for efficient and accurate grading</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 hover:border-accent transition-colors">
              <CardHeader className="text-center">
                <FileText className="w-12 h-12 text-accent mx-auto mb-4" />
                <CardTitle className="text-xl">Easy Upload</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  Simply drag and drop student scripts and marking memos. Supports PDF, DOC, and DOCX formats.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-accent transition-colors">
              <CardHeader className="text-center">
                <Clock className="w-12 h-12 text-accent mx-auto mb-4" />
                <CardTitle className="text-xl">Time Efficient</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  Reduce marking time by up to 70% while maintaining the quality and accuracy of your assessments.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-accent transition-colors">
              <CardHeader className="text-center">
                <CheckCircle className="w-12 h-12 text-accent mx-auto mb-4" />
                <CardTitle className="text-xl">Accurate Results</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  Advanced algorithms ensure consistent and fair grading based on your marking criteria and rubrics.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-foreground text-background">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Get In Touch, Powered By Telkom</h2>
            <p className="text-xl text-background/80">Have questions? We'd love to hear from you.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <Mail className="w-6 h-6 text-accent" />
                <span className="text-lg">support@markingapp.com</span>
              </div>
              <div className="flex items-center space-x-4">
                <Phone className="w-6 h-6 text-accent" />
                <span className="text-lg">+27 (83) 123-4567</span>
              </div>
              <div className="flex items-center space-x-4">
                <MapPin className="w-6 h-6 text-accent" />
                <span className="text-lg">Sosha, Pretoria</span>
              </div>
            </div>

            <Card className="bg-background text-foreground">
              <CardHeader>
                <CardTitle>Send us a message</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Name</label>
                  <input
                    type="text"
                    className="w-full p-3 border border-border rounded-lg bg-input"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full p-3 border border-border rounded-lg bg-input"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <textarea
                    rows={4}
                    className="w-full p-3 border border-border rounded-lg bg-input"
                    placeholder="Your message..."
                  />
                </div>
                <Button className="w-full">Reach Out</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-primary-foreground/80">
            © 2025 MarkingApp. All rights reserved. | Privacy Policy | Terms of Service
          </p>
        </div>
      </footer>
    </div>
  )
}
