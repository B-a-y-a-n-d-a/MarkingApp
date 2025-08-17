import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const activities = [
  {
    id: 1,
    student: "Sarah Johnson",
    action: "submitted",
    assignment: "Climate Change Essay",
    time: "2 hours ago",
    initials: "SJ",
  },
  {
    id: 2,
    student: "Mike Chen",
    action: "submitted",
    assignment: "Math Problem Set #3",
    time: "4 hours ago",
    initials: "MC",
  },
  {
    id: 3,
    student: "Emma Davis",
    action: "submitted",
    assignment: "History Research Project",
    time: "6 hours ago",
    initials: "ED",
  },
  {
    id: 4,
    student: "Alex Rodriguez",
    action: "submitted",
    assignment: "Climate Change Essay",
    time: "1 day ago",
    initials: "AR",
  },
]

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-center gap-3">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="text-xs">{activity.initials}</AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-1">
              <p className="text-sm">
                <span className="font-medium">{activity.student}</span> {activity.action}{" "}
                <span className="font-medium">{activity.assignment}</span>
              </p>
              <p className="text-xs text-muted-foreground">{activity.time}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
