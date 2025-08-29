import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Navigation } from "@/components/ui/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  User, 
  BookOpen, 
  Target, 
  Award, 
  Edit3, 
  Save, 
  Brain,
  Eye,
  Lightbulb,
  Zap
} from "lucide-react";

const Profile = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-hero flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return null;
  }
  const [formData, setFormData] = useState({
    name: "Alex Johnson",
    email: "alex.johnson@example.com",
    grade: "12th Grade",
    school: "Lincoln High School",
    bio: "Passionate about computer science and mathematics. Love solving complex problems and learning new technologies.",
    studyHours: "25",
    skillLevel: "Intermediate"
  });

  const learningStyle = {
    visual: 75,
    auditory: 45,
    kinesthetic: 60,
    reading: 85
  };

  const achievements = [
    { name: "Quick Learner", description: "Completed 5 courses in a month", icon: "🚀", earned: true },
    { name: "Problem Solver", description: "Solved 100+ coding challenges", icon: "🧩", earned: true },
    { name: "Consistent Student", description: "30-day learning streak", icon: "🔥", earned: true },
    { name: "Team Player", description: "Collaborated on 10 group projects", icon: "🤝", earned: false },
    { name: "Algorithm Master", description: "Mastered data structures", icon: "⚡", earned: true },
    { name: "Code Warrior", description: "Completed advanced programming", icon: "⚔️", earned: false }
  ];

  const subjects = [
    { name: "Mathematics", progress: 85, level: "Advanced" },
    { name: "Computer Science", progress: 92, level: "Advanced" },
    { name: "Physics", progress: 78, level: "Intermediate" },
    { name: "English", progress: 88, level: "Advanced" },
    { name: "Chemistry", progress: 65, level: "Intermediate" }
  ];

  const handleSave = () => {
    setIsEditing(false);
    // Here you would typically save to backend
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const getLearningStyleIcon = (type: string) => {
    switch (type) {
      case "visual": return <Eye className="h-4 w-4" />;
      case "auditory": return <Zap className="h-4 w-4" />;
      case "kinesthetic": return <Brain className="h-4 w-4" />;
      case "reading": return <BookOpen className="h-4 w-4" />;
      default: return <Lightbulb className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Profile Header */}
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-4">
                  <Avatar className="h-20 w-20">
                    <AvatarImage src="/placeholder-avatar.jpg" alt={formData.name} />
                    <AvatarFallback className="text-xl font-bold bg-gradient-hero text-white">
                      {formData.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h1 className="text-3xl font-bold">{formData.name}</h1>
                    <p className="text-muted-foreground">{formData.grade} • {formData.school}</p>
                    <p className="text-sm text-muted-foreground mt-1">{formData.email}</p>
                  </div>
                </div>
                <Button 
                  variant={isEditing ? "default" : "outline"}
                  onClick={isEditing ? handleSave : () => setIsEditing(true)}
                  className={isEditing ? "bg-gradient-hero hover:opacity-90" : ""}
                >
                  {isEditing ? <Save className="h-4 w-4 mr-2" /> : <Edit3 className="h-4 w-4 mr-2" />}
                  {isEditing ? "Save Changes" : "Edit Profile"}
                </Button>
              </div>
            </CardHeader>
          </Card>

          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="learning-style">Learning Style</TabsTrigger>
              <TabsTrigger value="achievements">Achievements</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Personal Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <User className="h-5 w-5" />
                      <span>Personal Information</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        disabled={!isEditing}
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        disabled={!isEditing}
                      />
                    </div>
                    <div>
                      <Label htmlFor="grade">Grade</Label>
                      <Input
                        id="grade"
                        value={formData.grade}
                        onChange={(e) => handleInputChange("grade", e.target.value)}
                        disabled={!isEditing}
                      />
                    </div>
                    <div>
                      <Label htmlFor="school">School</Label>
                      <Input
                        id="school"
                        value={formData.school}
                        onChange={(e) => handleInputChange("school", e.target.value)}
                        disabled={!isEditing}
                      />
                    </div>
                    <div>
                      <Label htmlFor="bio">Bio</Label>
                      <Textarea
                        id="bio"
                        value={formData.bio}
                        onChange={(e) => handleInputChange("bio", e.target.value)}
                        disabled={!isEditing}
                        rows={3}
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Subject Progress */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <BookOpen className="h-5 w-5" />
                      <span>Subject Progress</span>
                    </CardTitle>
                    <CardDescription>
                      Your performance across different subjects
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {subjects.map((subject, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">{subject.name}</span>
                          <div className="flex items-center space-x-2">
                            <Badge variant="outline">{subject.level}</Badge>
                            <span className="text-sm font-medium">{subject.progress}%</span>
                          </div>
                        </div>
                        <Progress value={subject.progress} className="h-2" />
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="learning-style" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Brain className="h-5 w-5" />
                    <span>Learning Style Analysis</span>
                  </CardTitle>
                  <CardDescription>
                    Understanding how you learn best helps personalize your experience
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {Object.entries(learningStyle).map(([type, percentage]) => (
                      <div key={type} className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            {getLearningStyleIcon(type)}
                            <span className="font-medium capitalize">{type} Learning</span>
                          </div>
                          <span className="text-sm font-medium">{percentage}%</span>
                        </div>
                        <Progress value={percentage} className="h-3" />
                        <p className="text-xs text-muted-foreground">
                          {type === "visual" && "You learn best through images, diagrams, and visual aids"}
                          {type === "auditory" && "You prefer learning through listening and verbal instruction"}
                          {type === "kinesthetic" && "You learn effectively through hands-on activities"}
                          {type === "reading" && "You excel with written materials and text-based learning"}
                        </p>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6 p-4 bg-accent rounded-lg">
                    <h4 className="font-medium mb-2">📊 Your Learning Profile</h4>
                    <p className="text-sm text-muted-foreground">
                      You're primarily a <strong>Visual-Reading learner</strong> with strong preferences for 
                      written content and visual representations. Consider using mind maps, diagrams, 
                      and detailed notes for optimal learning.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="achievements" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Award className="h-5 w-5" />
                    <span>Achievements & Badges</span>
                  </CardTitle>
                  <CardDescription>
                    Track your learning milestones and accomplishments
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {achievements.map((achievement, index) => (
                      <div 
                        key={index} 
                        className={`p-4 rounded-lg border transition-all duration-200 ${
                          achievement.earned 
                            ? "bg-success/10 border-success/20 hover:bg-success/20" 
                            : "bg-muted/50 border-muted opacity-60"
                        }`}
                      >
                        <div className="text-center space-y-2">
                          <div className="text-3xl">{achievement.icon}</div>
                          <h4 className="font-medium">{achievement.name}</h4>
                          <p className="text-xs text-muted-foreground">{achievement.description}</p>
                          {achievement.earned ? (
                            <Badge className="bg-success hover:bg-success/90">Earned</Badge>
                          ) : (
                            <Badge variant="outline">Locked</Badge>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Target className="h-5 w-5" />
                    <span>Learning Preferences</span>
                  </CardTitle>
                  <CardDescription>
                    Customize your learning experience
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="study-hours">Weekly Study Hours Goal</Label>
                    <Input
                      id="study-hours"
                      type="number"
                      value={formData.studyHours}
                      onChange={(e) => handleInputChange("studyHours", e.target.value)}
                      disabled={!isEditing}
                    />
                  </div>
                  <div>
                    <Label htmlFor="skill-level">Current Skill Level</Label>
                    <Input
                      id="skill-level"
                      value={formData.skillLevel}
                      onChange={(e) => handleInputChange("skillLevel", e.target.value)}
                      disabled={!isEditing}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
};

export default Profile;