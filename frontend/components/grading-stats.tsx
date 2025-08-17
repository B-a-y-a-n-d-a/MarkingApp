import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Clock, AlertCircle, Users } from "lucide-react"

const stats = [
  {
    title: "Assignments Graded",
    value: "24",
    total: "30",
    icon: CheckCircle,
    color: "text-primary",
  },
  {
    title: "Pending Reviews",
    value: "6",
    total: "30",
    icon: Clock,
    color: "text-orange-500",
  },
  {
    title: "Late Submissions",
    value: "3",
    total: "30",
    icon: AlertCircle,
    color: "text-destructive",
  },
  {
    title: "Active Students",
    value: "28",
    total: "30",
    icon: Users,
    color: "text-primary",
  },
]

export function GradingStats() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">of {stat.total} total</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
