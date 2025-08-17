import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Users } from "lucide-react"
import Link from "next/link"

const assignments = [
  {
    id: 1,
    title: "Essay: Climate Change Impact",
    dueDate: "2024-01-15",
    submissions: 24,
    total: 30,
    status: "active",
  },
  {
    id: 2,
    title: "Math Problem Set #3",
    dueDate: "2024-01-12",
    submissions: 28,
    total: 30,
    status: "grading",
  },
  {
    id: 3,
    title: "History Research Project",
    dueDate: "2024-01-20",
    submissions: 15,
    total: 30,
    status: "active",
  },
]

export function AssignmentOverview() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Assignments</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {assignments.map((assignment) => (
          <div key={assignment.id} className="flex items-center justify-between p-3 border rounded-lg">
            <div className="space-y-1">
              <h4 className="font-medium">{assignment.title}</h4>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  Due {assignment.dueDate}
                </div>
                <div className="flex items-center gap-1">
                  <Users className="h-3 w-3" />
                  {assignment.submissions}/{assignment.total}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant={assignment.status === "grading" ? "default" : "secondary"}>
                {assignment.status === "grading" ? "Ready to Grade" : "Active"}
              </Badge>
              <Button asChild size="sm" variant="outline">
                <Link href="/marking">Grade</Link>
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
