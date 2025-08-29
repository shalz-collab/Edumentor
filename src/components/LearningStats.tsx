import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Clock, Trophy, Target } from "lucide-react";

interface LearningStatsProps {
  className?: string;
}

export function LearningStats({ className }: LearningStatsProps) {
  const stats = [
    {
      title: "Courses Completed",
      value: "12",
      description: "Out of 15 enrolled",
      icon: BookOpen,
      progress: 80,
      color: "bg-success"
    },
    {
      title: "Study Hours",
      value: "156",
      description: "This month",
      icon: Clock,
      progress: 65,
      color: "bg-primary"
    },
    {
      title: "Achievements",
      value: "24",
      description: "Badges earned",
      icon: Trophy,
      progress: 90,
      color: "bg-secondary"
    },
    {
      title: "Learning Goals",
      value: "8/10",
      description: "Weekly targets",
      icon: Target,
      progress: 80,
      color: "bg-progress-intermediate"
    }
  ];

  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 ${className}`}>
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <Card key={index} className="relative overflow-hidden hover:shadow-lg transition-all duration-300 group">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <div className={`p-2 rounded-lg ${stat.color} text-white`}>
                <Icon className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <CardDescription className="text-xs text-muted-foreground mb-3">
                {stat.description}
              </CardDescription>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-medium">{stat.progress}%</span>
                </div>
                <Progress value={stat.progress} className="h-2" />
              </div>
            </CardContent>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </Card>
        );
      })}
    </div>
  );
}