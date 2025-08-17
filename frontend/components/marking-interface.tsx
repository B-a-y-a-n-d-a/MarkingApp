"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ChevronLeft, ChevronRight, Download, MessageSquare } from "lucide-react"

const submissions = [
  {
    id: 1,
    student: "Sarah Johnson",
    initials: "SJ",
    assignment: "Climate Change Essay",
    submittedAt: "2024-01-14 3:45 PM",
    content: `Climate change represents one of the most pressing challenges of our time. The scientific consensus is clear: human activities, particularly the emission of greenhouse gases, are driving unprecedented changes in our planet's climate system.

The evidence is overwhelming. Global temperatures have risen by approximately 1.1°C since pre-industrial times, with the last decade being the warmest on record. This warming is not uniform across the globe, with Arctic regions experiencing particularly dramatic changes.

The impacts are already visible. We see more frequent and intense extreme weather events, rising sea levels, shifting precipitation patterns, and disruptions to ecosystems worldwide. These changes pose significant risks to human societies, economies, and natural systems.

However, there is still hope. Through rapid decarbonization of our energy systems, protection and restoration of natural ecosystems, and international cooperation, we can limit future warming and adapt to unavoidable changes. The transition to renewable energy is already underway, with costs falling dramatically and deployment accelerating globally.

Individual actions matter too. By making conscious choices about energy use, transportation, and consumption, each of us can contribute to the solution. Education and awareness are crucial for building the social momentum needed for systemic change.

In conclusion, while climate change presents enormous challenges, human ingenuity and collective action can still chart a path toward a sustainable future. The time for action is now.`,
    currentGrade: null,
    feedback: "",
  },
]

export function MarkingInterface() {
  const [currentSubmission, setCurrentSubmission] = useState(0)
  const [grade, setGrade] = useState("")
  const [feedback, setFeedback] = useState("")

  const submission = submissions[currentSubmission]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Marking Interface</h1>
          <p className="text-muted-foreground">Review and grade student submissions</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Grades
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Student Submission Panel */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback>{submission.initials}</AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-lg">{submission.student}</CardTitle>
                  <p className="text-sm text-muted-foreground">{submission.assignment}</p>
                </div>
              </div>
              <Badge variant="secondary">Submitted {submission.submittedAt}</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm max-w-none">
              <div className="whitespace-pre-wrap text-sm leading-relaxed">{submission.content}</div>
            </div>
          </CardContent>
        </Card>

        {/* Grading Panel */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              Grading & Feedback
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Grade Input */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Grade</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  className="flex h-10 w-20 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="85"
                />
                <span className="flex items-center text-sm text-muted-foreground">/ 100</span>
              </div>
            </div>

            {/* Feedback */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Feedback</label>
              <Textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Provide detailed feedback on the student's work..."
                className="min-h-[200px]"
              />
            </div>

            {/* Quick Feedback Buttons */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Quick Comments</label>
              <div className="flex flex-wrap gap-2">
                {[
                  "Excellent work!",
                  "Good analysis",
                  "Needs more detail",
                  "Check grammar",
                  "Strong conclusion",
                  "Cite sources",
                ].map((comment) => (
                  <Button
                    key={comment}
                    variant="outline"
                    size="sm"
                    onClick={() => setFeedback(feedback + (feedback ? "\n\n" : "") + comment)}
                  >
                    {comment}
                  </Button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 pt-4">
              <Button className="flex-1">Save Grade</Button>
              <Button variant="outline">Save Draft</Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button variant="outline" disabled={currentSubmission === 0}>
          <ChevronLeft className="h-4 w-4 mr-2" />
          Previous
        </Button>
        <span className="text-sm text-muted-foreground">
          {currentSubmission + 1} of {submissions.length} submissions
        </span>
        <Button variant="outline" disabled={currentSubmission === submissions.length - 1}>
          Next
          <ChevronRight className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </div>
  )
}
