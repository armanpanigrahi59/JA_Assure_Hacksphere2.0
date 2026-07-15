"use client"

import { useState } from "react"
import { Shield, Lock, Key, FileText, CheckCircle, Download, Eye, Clock } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import SidebarMenu from "../components/sidebar-menu"

export default function SecurityPage() {
  const [securityScore] = useState(96.8)

  const [certificates] = useState([
    {
      id: "CERT-2024-001",
      type: "Authentication Certificate",
      item: "Diamond Ring - 2.5ct",
      issued: "2024-01-15",
      status: "active",
      blockchain: "0x1a2b3c4d5e6f...",
    },
    {
      id: "CERT-2024-002",
      type: "Security Certificate",
      item: "Gold Necklace - 18K",
      issued: "2024-01-14",
      status: "active",
      blockchain: "0x2b3c4d5e6f7a...",
    },
    {
      id: "CERT-2024-003",
      type: "Integrity Certificate",
      item: "Emerald Earrings",
      issued: "2024-01-13",
      status: "active",
      blockchain: "0x3c4d5e6f7a8b...",
    },
  ])

  const [auditLogs] = useState([
    {
      id: 1,
      timestamp: "2024-01-15 14:30:22",
      action: "Authentication Analysis",
      user: "Dr. Sarah Johnson",
      ip: "192.168.1.100",
      status: "success",
    },
    {
      id: 2,
      timestamp: "2024-01-15 14:25:15",
      action: "Certificate Generation",
      user: "System",
      ip: "Internal",
      status: "success",
    },
    {
      id: 3,
      timestamp: "2024-01-15 14:20:08",
      action: "File Upload",
      user: "Dr. Sarah Johnson",
      ip: "192.168.1.100",
      status: "success",
    },
    {
      id: 4,
      timestamp: "2024-01-15 13:45:33",
      action: "Login Attempt",
      user: "Dr. Sarah Johnson",
      ip: "192.168.1.100",
      status: "success",
    },
    {
      id: 5,
      timestamp: "2024-01-15 09:15:44",
      action: "Failed Login",
      user: "Unknown",
      ip: "203.0.113.42",
      status: "failed",
    },
  ])

  const [securityProtocols] = useState([
    {
      name: "End-to-End Encryption",
      status: "active",
      description: "AES-256 encryption for all data transmission",
      lastUpdated: "2024-01-10",
    },
    {
      name: "Blockchain Verification",
      status: "active",
      description: "Immutable record keeping on distributed ledger",
      lastUpdated: "2024-01-12",
    },
    {
      name: "Multi-Factor Authentication",
      status: "active",
      description: "Additional security layer for user access",
      lastUpdated: "2024-01-08",
    },
    {
      name: "Quantum-Resistant Cryptography",
      status: "active",
      description: "Future-proof encryption algorithms",
      lastUpdated: "2024-01-05",
    },
    {
      name: "Zero-Knowledge Proofs",
      status: "active",
      description: "Privacy-preserving verification protocols",
      lastUpdated: "2024-01-15",
    },
  ])

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800">Active</Badge>
      case "success":
        return <Badge className="bg-green-100 text-green-800">Success</Badge>
      case "failed":
        return <Badge className="bg-red-100 text-red-800">Failed</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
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
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Security Center</h1>
                <p className="text-sm text-gray-600">Monitor security protocols and certificates</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge className="bg-green-100 text-green-800">
                <Shield className="h-3 w-3 mr-1" />
                Secure
              </Badge>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Security Report
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Security Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-1">{securityScore}%</div>
                <p className="text-sm text-gray-600">Security Score</p>
                <Progress value={securityScore} className="mt-2 h-2" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-1">{certificates.length}</div>
                <p className="text-sm text-gray-600">Active Certificates</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-1">0</div>
                <p className="text-sm text-gray-600">Security Incidents</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 mb-1">24/7</div>
                <p className="text-sm text-gray-600">Monitoring</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Security Status Alert */}
        <Alert className="mb-8 border-green-200 bg-green-50">
          <CheckCircle className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-800">
            <strong>All systems secure.</strong> No security threats detected. Last security scan completed 2 minutes
            ago.
          </AlertDescription>
        </Alert>

        <Tabs defaultValue="protocols" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="protocols">Security Protocols</TabsTrigger>
            <TabsTrigger value="certificates">Certificates</TabsTrigger>
            <TabsTrigger value="audit">Audit Logs</TabsTrigger>
            <TabsTrigger value="compliance">Compliance</TabsTrigger>
          </TabsList>

          {/* Security Protocols */}
          <TabsContent value="protocols">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Lock className="h-5 w-5" />
                  <span>Active Security Protocols</span>
                </CardTitle>
                <CardDescription>Current security measures protecting your data and analyses</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {securityProtocols.map((protocol, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="p-2 bg-green-100 rounded-lg">
                          <Shield className="h-5 w-5 text-green-600" />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{protocol.name}</h4>
                          <p className="text-sm text-gray-600">{protocol.description}</p>
                          <p className="text-xs text-gray-500">Last updated: {protocol.lastUpdated}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {getStatusBadge(protocol.status)}
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Certificates */}
          <TabsContent value="certificates">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="h-5 w-5" />
                  <span>Security Certificates</span>
                </CardTitle>
                <CardDescription>Blockchain-verified certificates for authenticated items</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Certificate ID</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Item</TableHead>
                      <TableHead>Issued Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {certificates.map((cert) => (
                      <TableRow key={cert.id}>
                        <TableCell className="font-mono text-sm">{cert.id}</TableCell>
                        <TableCell>{cert.type}</TableCell>
                        <TableCell>{cert.item}</TableCell>
                        <TableCell>{cert.issued}</TableCell>
                        <TableCell>{getStatusBadge(cert.status)}</TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Audit Logs */}
          <TabsContent value="audit">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="h-5 w-5" />
                  <span>Audit Logs</span>
                </CardTitle>
                <CardDescription>Detailed log of all system activities and access attempts</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Timestamp</TableHead>
                      <TableHead>Action</TableHead>
                      <TableHead>User</TableHead>
                      <TableHead>IP Address</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {auditLogs.map((log) => (
                      <TableRow key={log.id}>
                        <TableCell className="font-mono text-sm">{log.timestamp}</TableCell>
                        <TableCell>{log.action}</TableCell>
                        <TableCell>{log.user}</TableCell>
                        <TableCell className="font-mono text-sm">{log.ip}</TableCell>
                        <TableCell>{getStatusBadge(log.status)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Compliance */}
          <TabsContent value="compliance">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Key className="h-5 w-5" />
                    <span>Compliance Standards</span>
                  </CardTitle>
                  <CardDescription>Industry standards and regulations compliance status</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-medium text-gray-900">GDPR Compliance</h4>
                          <p className="text-sm text-gray-600">General Data Protection Regulation</p>
                        </div>
                        <Badge className="bg-green-100 text-green-800">Compliant</Badge>
                      </div>

                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-medium text-gray-900">ISO 27001</h4>
                          <p className="text-sm text-gray-600">Information Security Management</p>
                        </div>
                        <Badge className="bg-green-100 text-green-800">Certified</Badge>
                      </div>

                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-medium text-gray-900">SOC 2 Type II</h4>
                          <p className="text-sm text-gray-600">Security, Availability, and Confidentiality</p>
                        </div>
                        <Badge className="bg-green-100 text-green-800">Audited</Badge>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-medium text-gray-900">NIST Framework</h4>
                          <p className="text-sm text-gray-600">Cybersecurity Framework</p>
                        </div>
                        <Badge className="bg-green-100 text-green-800">Aligned</Badge>
                      </div>

                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-medium text-gray-900">FIPS 140-2</h4>
                          <p className="text-sm text-gray-600">Cryptographic Module Validation</p>
                        </div>
                        <Badge className="bg-green-100 text-green-800">Level 3</Badge>
                      </div>

                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-medium text-gray-900">Common Criteria</h4>
                          <p className="text-sm text-gray-600">IT Security Evaluation</p>
                        </div>
                        <Badge className="bg-green-100 text-green-800">EAL4+</Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Security Certifications</CardTitle>
                  <CardDescription>Third-party security assessments and certifications</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="text-center p-6 border rounded-lg">
                      <Shield className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                      <h4 className="font-medium text-gray-900 mb-2">Penetration Testing</h4>
                      <p className="text-sm text-gray-600 mb-3">Last conducted: Dec 2023</p>
                      <Badge className="bg-green-100 text-green-800">Passed</Badge>
                    </div>

                    <div className="text-center p-6 border rounded-lg">
                      <Lock className="h-12 w-12 text-green-600 mx-auto mb-4" />
                      <h4 className="font-medium text-gray-900 mb-2">Vulnerability Assessment</h4>
                      <p className="text-sm text-gray-600 mb-3">Last scan: Jan 2024</p>
                      <Badge className="bg-green-100 text-green-800">Clean</Badge>
                    </div>

                    <div className="text-center p-6 border rounded-lg">
                      <Key className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                      <h4 className="font-medium text-gray-900 mb-2">Code Security Review</h4>
                      <p className="text-sm text-gray-600 mb-3">Last review: Jan 2024</p>
                      <Badge className="bg-green-100 text-green-800">Approved</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
