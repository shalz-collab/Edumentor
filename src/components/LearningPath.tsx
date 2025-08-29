import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, Circle, Lock, PlayCircle, BookOpen, Clock } from "lucide-react";

interface Course {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  progress: number;
  status: "completed" | "current" | "locked";
  lessons: number;
}

interface LearningPathProps {
  className?: string;
}

export function LearningPath({ className }: LearningPathProps) {
  const courses: Course[] = [
    {
      id: "1",
      title: "Introduction to Programming",
      description: "Learn the fundamentals of programming with hands-on exercises",
      duration: "4 weeks",
      difficulty: "Beginner",
      progress: 100,
      status: "completed",
      lessons: 24
    },
    {
      id: "2",
      title: "Data Structures & Algorithms",
      description: "Master essential computer science concepts for problem solving",
      duration: "6 weeks",
      difficulty: "Intermediate",
      progress: 65,
      status: "current",
      lessons: 32
    },
    {
      id: "3",
      title: "Web Development Fundamentals",
      description: "Build modern web applications with HTML, CSS, and JavaScript",
      duration: "8 weeks",
      difficulty: "Intermediate",
      progress: 0,
      status: "locked",
      lessons: 45
    },
    {
      id: "4",
      title: "Advanced React Development",
      description: "Create complex applications with React and modern tooling",
      duration: "10 weeks",
      difficulty: "Advanced",
      progress: 0,
      status: "locked",
      lessons: 38
    }
  ];

  const getStatusIcon = (status: Course["status"]) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-5 w-5 text-success" />;
      case "current":
        return <PlayCircle className="h-5 w-5 text-primary" />;
      case "locked":
        return <Lock className="h-5 w-5 text-muted-foreground" />;
      default:
        return <Circle className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getDifficultyColor = (difficulty: Course["difficulty"]) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-progress-beginner text-white";
      case "Intermediate":
        return "bg-progress-intermediate text-white";
      case "Advanced":
        return "bg-progress-advanced text-white";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className={`space-y-6 ${className}`}>
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-2">Your Learning Path</h2>
        <p className="text-muted-foreground">
          Personalized curriculum designed for your learning style
        </p>
      </div>

      <div className="space-y-4">
        {courses.map((course, index) => (
          <Card 
            key={course.id} 
            className={`relative transition-all duration-300 hover:shadow-lg ${
              course.status === "current" ? "ring-2 ring-primary shadow-lg" : ""
            } ${course.status === "locked" ? "opacity-75" : ""}`}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-muted">
                    {getStatusIcon(course.status)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <CardTitle className="text-lg">{course.title}</CardTitle>
                      <Badge className={getDifficultyColor(course.difficulty)}>
                        {course.difficulty}
                      </Badge>
                    </div>
                    <CardDescription className="text-sm">
                      {course.description}
                    </CardDescription>
                  </div>
                </div>
                {course.status !== "locked" && (
                  <Button 
                    variant={course.status === "current" ? "default" : "outline"}
                    className={course.status === "current" ? "bg-gradient-hero hover:opacity-90" : ""}
                  >
                    {course.status === "completed" ? "Review" : "Continue"}
                  </Button>
                )}
              </div>
            </CardHeader>

            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <BookOpen className="h-4 w-4" />
                  <span>{course.lessons} lessons</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <span className="font-medium">{course.progress}% Complete</span>
                </div>
              </div>

              {course.status !== "locked" && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium">{course.progress}%</span>
                  </div>
                  <Progress value={course.progress} className="h-2" />
                </div>
              )}

              {course.status === "current" && (
                <div className="mt-4 p-3 bg-accent rounded-lg">
                  <p className="text-sm font-medium text-accent-foreground">
                    🎯 Next: Complete "Arrays and Lists" assignment
                  </p>
                </div>
              )}
            </CardContent>

            {index < courses.length - 1 && (
              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-0.5 h-8 bg-border" />
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}