"use client"

import { useState } from "react"
import { User, Camera, Mail, Phone, MapPin, Calendar, Shield, Award, Edit, Save, X } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import SidebarMenu from "../components/sidebar-menu"

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState({
    firstName: "Dr. Sarah",
    lastName: "Johnson",
    email: "sarah.johnson@jewelauth.com",
    phone: "+1 (555) 123-4567",
    company: "Premium Jewelry Authenticators",
    position: "Senior Gemologist",
    location: "New York, NY",
    bio: "Certified gemologist with over 15 years of experience in jewelry authentication and appraisal. Specialized in diamond grading and precious metal analysis.",
    joinDate: "March 2023",
    avatar: "/placeholder.svg?height=100&width=100&text=SJ",
  })

  const [stats] = useState({
    totalAnalyses: 1247,
    successRate: 98.7,
    avgConfidence: 94.2,
    certificatesIssued: 1156,
    monthlyAnalyses: 89,
    streak: 45,
  })

  const [recentActivity] = useState([
    { id: 1, type: "analysis", item: "Diamond Ring Authentication", date: "2 hours ago", status: "completed" },
    { id: 2, type: "certificate", item: "Security Certificate Issued", date: "5 hours ago", status: "issued" },
    { id: 3, type: "analysis", item: "Gold Necklace Verification", date: "1 day ago", status: "completed" },
    { id: 4, type: "analysis", item: "Emerald Earrings Analysis", date: "2 days ago", status: "completed" },
    { id: 5, type: "certificate", item: "Blockchain Verification", date: "3 days ago", status: "verified" },
  ])

  const [achievements] = useState([
    { id: 1, title: "Expert Authenticator", description: "Completed 1000+ authentications", earned: true },
    { id: 2, title: "Precision Master", description: "Maintained 98%+ accuracy rate", earned: true },
    { id: 3, title: "Speed Demon", description: "Completed 100 analyses in a month", earned: true },
    { id: 4, title: "Security Champion", description: "Zero security incidents", earned: true },
    { id: 5, title: "Innovation Leader", description: "Beta tester for new features", earned: false },
    { id: 6, title: "Community Helper", description: "Helped 50+ users", earned: false },
  ])

  const handleSave = () => {
    setIsEditing(false)
    
  }

  const handleCancel = () => {
    setIsEditing(false)
    
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <SidebarMenu />
              <div className="p-2 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg">
                <User className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Profile</h1>
                <p className="text-sm text-gray-600">Manage your account information and preferences</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {isEditing ? (
                <>
                  <Button variant="outline" onClick={handleCancel}>
                    <X className="h-4 w-4 mr-2" />
                    Cancel
                  </Button>
                  <Button onClick={handleSave}>
                    <Save className="h-4 w-4 mr-2" />
                    Save Changes
                  </Button>
                </>
              ) : (
                <Button onClick={() => setIsEditing(true)}>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Profile
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Profile Info */}
          <div className="space-y-6">
            {/* Profile Card */}
            <Card>
              <CardContent className="pt-6">
                <div className="text-center space-y-4">
                  <div className="relative">
                    <Avatar className="h-24 w-24 mx-auto">
                      <AvatarImage
                        src={profile.avatar || "/placeholder.svg"}
                        alt={`${profile.firstName} ${profile.lastName}`}
                      />
                      <AvatarFallback className="text-lg">
                        {profile.firstName[0]}
                        {profile.lastName[0]}
                      </AvatarFallback>
                    </Avatar>
                    {isEditing && (
                      <Button size="sm" className="absolute -bottom-2 -right-2 rounded-full h-8 w-8 p-0">
                        <Camera className="h-4 w-4" />
                      </Button>
                    )}
                  </div>

                  <div className="space-y-2">
                    {isEditing ? (
                      <div className="space-y-2">
                        <div className="grid grid-cols-2 gap-2">
                          <Input
                            value={profile.firstName}
                            onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
                            placeholder="First Name"
                          />
                          <Input
                            value={profile.lastName}
                            onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
                            placeholder="Last Name"
                          />
                        </div>
                        <Input
                          value={profile.position}
                          onChange={(e) => setProfile({ ...profile, position: e.target.value })}
                          placeholder="Position"
                        />
                        <Input
                          value={profile.company}
                          onChange={(e) => setProfile({ ...profile, company: e.target.value })}
                          placeholder="Company"
                        />
                      </div>
                    ) : (
                      <>
                        <h2 className="text-2xl font-bold text-gray-900">
                          {profile.firstName} {profile.lastName}
                        </h2>
                        <p className="text-gray-600">{profile.position}</p>
                        <p className="text-sm text-gray-500">{profile.company}</p>
                      </>
                    )}
                  </div>

                  <div className="flex justify-center space-x-2">
                    <Badge className="bg-green-100 text-green-800">Verified Expert</Badge>
                    <Badge className="bg-blue-100 text-blue-800">Premium Member</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  {isEditing ? (
                    <Input
                      id="email"
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    />
                  ) : (
                    <div className="flex items-center space-x-2">
                      <Mail className="h-4 w-4 text-gray-500" />
                      <span className="text-sm">{profile.email}</span>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  {isEditing ? (
                    <Input
                      id="phone"
                      value={profile.phone}
                      onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    />
                  ) : (
                    <div className="flex items-center space-x-2">
                      <Phone className="h-4 w-4 text-gray-500" />
                      <span className="text-sm">{profile.phone}</span>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  {isEditing ? (
                    <Input
                      id="location"
                      value={profile.location}
                      onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                    />
                  ) : (
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-gray-500" />
                      <span className="text-sm">{profile.location}</span>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-gray-500" />
                    <span className="text-sm">Joined {profile.joinDate}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Bio */}
            <Card>
              <CardHeader>
                <CardTitle>About</CardTitle>
              </CardHeader>
              <CardContent>
                {isEditing ? (
                  <Textarea
                    value={profile.bio}
                    onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                    rows={4}
                    placeholder="Tell us about yourself..."
                  />
                ) : (
                  <p className="text-sm text-gray-600">{profile.bio}</p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Stats and Activity */}
          <div className="lg:col-span-2 space-y-6">
            {/* Statistics */}
            <Card>
              <CardHeader>
                <CardTitle>Performance Statistics</CardTitle>
                <CardDescription>Your authentication performance overview</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-1">{stats.totalAnalyses}</div>
                    <p className="text-sm text-gray-600">Total Analyses</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600 mb-1">{stats.successRate}%</div>
                    <p className="text-sm text-gray-600">Success Rate</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600 mb-1">{stats.avgConfidence}%</div>
                    <p className="text-sm text-gray-600">Avg Confidence</p>
                  </div>
                </div>

                <Separator className="my-6" />

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">Monthly Progress</span>
                      <span className="text-sm text-gray-600">{stats.monthlyAnalyses}/100</span>
                    </div>
                    <Progress value={stats.monthlyAnalyses} className="h-2" />
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="p-3 bg-orange-50 rounded-lg">
                      <div className="text-2xl font-bold text-orange-600">{stats.certificatesIssued}</div>
                      <p className="text-xs text-orange-700">Certificates Issued</p>
                    </div>
                    <div className="p-3 bg-indigo-50 rounded-lg">
                      <div className="text-2xl font-bold text-indigo-600">{stats.streak}</div>
                      <p className="text-xs text-indigo-700">Day Streak</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tabs for Activity and Achievements */}
            <Card>
              <CardContent className="pt-6">
                <Tabs defaultValue="activity" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="activity">Recent Activity</TabsTrigger>
                    <TabsTrigger value="achievements">Achievements</TabsTrigger>
                  </TabsList>

                  <TabsContent value="activity" className="mt-6">
                    <div className="space-y-4">
                      {recentActivity.map((activity) => (
                        <div key={activity.id} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                          <div className="p-2 bg-blue-100 rounded-lg">
                            {activity.type === "analysis" ? (
                              <Shield className="h-4 w-4 text-blue-600" />
                            ) : (
                              <Award className="h-4 w-4 text-green-600" />
                            )}
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-gray-900">{activity.item}</p>
                            <p className="text-sm text-gray-500">{activity.date}</p>
                          </div>
                          <Badge
                            variant={activity.status === "completed" ? "default" : "secondary"}
                            className={
                              activity.status === "completed"
                                ? "bg-green-100 text-green-800"
                                : activity.status === "issued"
                                  ? "bg-blue-100 text-blue-800"
                                  : "bg-purple-100 text-purple-800"
                            }
                          >
                            {activity.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="achievements" className="mt-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      {achievements.map((achievement) => (
                        <div
                          key={achievement.id}
                          className={`p-4 rounded-lg border ${
                            achievement.earned
                              ? "bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200"
                              : "bg-gray-50 border-gray-200"
                          }`}
                        >
                          <div className="flex items-center space-x-3">
                            <div className={`p-2 rounded-lg ${achievement.earned ? "bg-yellow-100" : "bg-gray-100"}`}>
                              <Award
                                className={`h-5 w-5 ${achievement.earned ? "text-yellow-600" : "text-gray-400"}`}
                              />
                            </div>
                            <div className="flex-1">
                              <h4 className={`font-medium ${achievement.earned ? "text-gray-900" : "text-gray-500"}`}>
                                {achievement.title}
                              </h4>
                              <p className={`text-sm ${achievement.earned ? "text-gray-600" : "text-gray-400"}`}>
                                {achievement.description}
                              </p>
                            </div>
                            {achievement.earned && <Badge className="bg-yellow-100 text-yellow-800">Earned</Badge>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
