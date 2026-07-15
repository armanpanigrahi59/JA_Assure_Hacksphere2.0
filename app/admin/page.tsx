"use client"

import { useState } from "react"
import {
  Shield,
  Users,
  Activity,
  Database,
  Settings,
  AlertTriangle,
  TrendingUp,
  Server,
  FileText,
  Eye,
  MoreHorizontal,
  UserCheck,
  UserX,
  Download,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import SidebarMenu from "../components/sidebar-menu"

export default function AdminDashboard() {
  const [systemStats] = useState({
    totalUsers: 12847,
    activeUsers: 3421,
    totalAnalyses: 89234,
    todayAnalyses: 1247,
    systemUptime: 99.97,
    storageUsed: 78.3,
    avgResponseTime: 1.2,
    securityScore: 98.5,
  })

  const [recentUsers] = useState([
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      email: "sarah.johnson@jewelauth.com",
      role: "Expert",
      status: "active",
      lastLogin: "2 hours ago",
      analyses: 1247,
    },
    {
      id: 2,
      name: "Michael Chen",
      email: "m.chen@gemology.com",
      role: "Professional",
      status: "active",
      lastLogin: "5 hours ago",
      analyses: 892,
    },
    {
      id: 3,
      name: "Emma Rodriguez",
      email: "emma.r@luxuryjewels.com",
      role: "Standard",
      status: "inactive",
      lastLogin: "2 days ago",
      analyses: 234,
    },
    {
      id: 4,
      name: "David Kim",
      email: "david.kim@authenticators.net",
      role: "Expert",
      status: "active",
      lastLogin: "1 hour ago",
      analyses: 2156,
    },
  ])

  const [systemAlerts] = useState([
    {
      id: 1,
      type: "warning",
      title: "High Storage Usage",
      message: "Storage usage is at 78.3%. Consider upgrading storage capacity.",
      timestamp: "10 minutes ago",
    },
    {
      id: 2,
      type: "info",
      title: "Scheduled Maintenance",
      message: "System maintenance scheduled for Sunday 2:00 AM UTC.",
      timestamp: "2 hours ago",
    },
    {
      id: 3,
      type: "success",
      title: "Security Scan Complete",
      message: "Weekly security scan completed successfully. No threats detected.",
      timestamp: "1 day ago",
    },
  ])

  const [recentAnalyses] = useState([
    {
      id: "AUTH-2024-001",
      user: "Dr. Sarah Johnson",
      item: "Diamond Ring - 2.5ct",
      score: 96.8,
      status: "completed",
      timestamp: "5 minutes ago",
    },
    {
      id: "AUTH-2024-002",
      user: "Michael Chen",
      item: "Gold Necklace - 18K",
      score: 94.2,
      status: "completed",
      timestamp: "12 minutes ago",
    },
    {
      id: "AUTH-2024-003",
      user: "David Kim",
      item: "Emerald Earrings",
      score: 89.7,
      status: "processing",
      timestamp: "18 minutes ago",
    },
    {
      id: "AUTH-2024-004",
      user: "Emma Rodriguez",
      item: "Pearl Bracelet",
      score: 92.4,
      status: "completed",
      timestamp: "25 minutes ago",
    },
  ])

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800">Active</Badge>
      case "inactive":
        return <Badge className="bg-gray-100 text-gray-800">Inactive</Badge>
      case "completed":
        return <Badge className="bg-blue-100 text-blue-800">Completed</Badge>
      case "processing":
        return <Badge className="bg-yellow-100 text-yellow-800">Processing</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "Expert":
        return <Badge className="bg-purple-100 text-purple-800">Expert</Badge>
      case "Professional":
        return <Badge className="bg-blue-100 text-blue-800">Professional</Badge>
      case "Standard":
        return <Badge className="bg-gray-100 text-gray-800">Standard</Badge>
      default:
        return <Badge variant="secondary">{role}</Badge>
    }
  }

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-600" />
      case "success":
        return <Shield className="h-4 w-4 text-green-600" />
      default:
        return <Activity className="h-4 w-4 text-blue-600" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <header className="border-b bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <SidebarMenu />
              <div className="p-2 bg-gradient-to-br from-red-600 to-orange-600 rounded-lg">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">System management and monitoring</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                <Activity className="h-3 w-3 mr-1" />
                System Healthy
              </Badge>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* System Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Users</p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">
                    {systemStats.totalUsers.toLocaleString()}
                  </p>
                  <p className="text-sm text-green-600 dark:text-green-400">+12% from last month</p>
                </div>
                <Users className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Users</p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">
                    {systemStats.activeUsers.toLocaleString()}
                  </p>
                  <p className="text-sm text-green-600 dark:text-green-400">+8% from yesterday</p>
                </div>
                <Activity className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Analyses</p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">
                    {systemStats.totalAnalyses.toLocaleString()}
                  </p>
                  <p className="text-sm text-blue-600 dark:text-blue-400">{systemStats.todayAnalyses} today</p>
                </div>
                <Database className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">System Uptime</p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">{systemStats.systemUptime}%</p>
                  <p className="text-sm text-green-600 dark:text-green-400">Excellent performance</p>
                </div>
                <Server className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* System Performance */}
        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>System Performance</CardTitle>
              <CardDescription>Real-time system metrics and performance indicators</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Storage Usage</span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">{systemStats.storageUsed}% used</span>
                </div>
                <Progress value={systemStats.storageUsed} className="h-2" />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Average Response Time</span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">{systemStats.avgResponseTime}s</span>
                </div>
                <Progress value={25} className="h-2" />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Security Score</span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">{systemStats.securityScore}%</span>
                </div>
                <Progress value={systemStats.securityScore} className="h-2" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>System Alerts</CardTitle>
              <CardDescription>Recent system notifications and alerts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {systemAlerts.map((alert) => (
                  <Alert
                    key={alert.id}
                    className={
                      alert.type === "warning"
                        ? "border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-900/20"
                        : alert.type === "success"
                          ? "border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-900/20"
                          : "border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-900/20"
                    }
                  >
                    {getAlertIcon(alert.type)}
                    <AlertDescription>
                      <div className="font-medium">{alert.title}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">{alert.message}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-500 mt-2">{alert.timestamp}</div>
                    </AlertDescription>
                  </Alert>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Management Tabs */}
        <Tabs defaultValue="users" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="users">User Management</TabsTrigger>
            <TabsTrigger value="analyses">Recent Analyses</TabsTrigger>
            <TabsTrigger value="system">System Logs</TabsTrigger>
            <TabsTrigger value="settings">System Settings</TabsTrigger>
          </TabsList>

          {/* User Management */}
          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="h-5 w-5" />
                  <span>User Management</span>
                </CardTitle>
                <CardDescription>Manage user accounts, roles, and permissions</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Last Login</TableHead>
                      <TableHead>Analyses</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentUsers.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{user.name}</div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">{user.email}</div>
                          </div>
                        </TableCell>
                        <TableCell>{getRoleBadge(user.role)}</TableCell>
                        <TableCell>{getStatusBadge(user.status)}</TableCell>
                        <TableCell className="text-sm">{user.lastLogin}</TableCell>
                        <TableCell>{user.analyses}</TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                              <DropdownMenuItem>
                                <Eye className="h-4 w-4 mr-2" />
                                View Profile
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <UserCheck className="h-4 w-4 mr-2" />
                                Activate User
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <UserX className="h-4 w-4 mr-2" />
                                Suspend User
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Recent Analyses */}
          <TabsContent value="analyses">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Activity className="h-5 w-5" />
                  <span>Recent Analyses</span>
                </CardTitle>
                <CardDescription>Monitor recent authentication analyses and results</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Analysis ID</TableHead>
                      <TableHead>User</TableHead>
                      <TableHead>Item</TableHead>
                      <TableHead>Score</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Timestamp</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentAnalyses.map((analysis) => (
                      <TableRow key={analysis.id}>
                        <TableCell className="font-mono text-sm">{analysis.id}</TableCell>
                        <TableCell>{analysis.user}</TableCell>
                        <TableCell>{analysis.item}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <span className="font-medium">{analysis.score}%</span>
                            <TrendingUp className="h-4 w-4 text-green-600" />
                          </div>
                        </TableCell>
                        <TableCell>{getStatusBadge(analysis.status)}</TableCell>
                        <TableCell className="text-sm">{analysis.timestamp}</TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* System Logs */}
          <TabsContent value="system">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="h-5 w-5" />
                  <span>System Logs</span>
                </CardTitle>
                <CardDescription>View detailed system logs and audit trails</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-gray-50 dark:bg-slate-800 rounded-lg font-mono text-sm">
                    <div className="text-green-600 dark:text-green-400">
                      [2024-01-15 14:30:22] INFO: Authentication analysis completed successfully
                    </div>
                    <div className="text-blue-600 dark:text-blue-400">
                      [2024-01-15 14:29:15] DEBUG: 3D model generation started for user ID: 12847
                    </div>
                    <div className="text-yellow-600 dark:text-yellow-400">
                      [2024-01-15 14:28:08] WARN: High storage usage detected: 78.3%
                    </div>
                    <div className="text-green-600 dark:text-green-400">
                      [2024-01-15 14:27:33] INFO: User login successful: sarah.johnson@jewelauth.com
                    </div>
                    <div className="text-red-600 dark:text-red-400">
                      [2024-01-15 14:25:44] ERROR: Failed login attempt from IP: 203.0.113.42
                    </div>
                    <div className="text-blue-600 dark:text-blue-400">
                      [2024-01-15 14:24:12] DEBUG: Security scan initiated
                    </div>
                    <div className="text-green-600 dark:text-green-400">
                      [2024-01-15 14:23:05] INFO: Certificate generated and stored on blockchain
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* System Settings */}
          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Settings className="h-5 w-5" />
                  <span>System Settings</span>
                </CardTitle>
                <CardDescription>Configure system-wide settings and parameters</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-medium text-gray-900 dark:text-white">Performance Settings</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <span className="text-sm">Max Concurrent Analyses</span>
                        <span className="font-medium">50</span>
                      </div>
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <span className="text-sm">Analysis Timeout (minutes)</span>
                        <span className="font-medium">15</span>
                      </div>
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <span className="text-sm">Storage Cleanup Threshold</span>
                        <span className="font-medium">85%</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-medium text-gray-900 dark:text-white">Security Settings</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <span className="text-sm">Session Timeout (hours)</span>
                        <span className="font-medium">8</span>
                      </div>
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <span className="text-sm">Max Login Attempts</span>
                        <span className="font-medium">5</span>
                      </div>
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <span className="text-sm">Encryption Level</span>
                        <span className="font-medium">AES-256</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
