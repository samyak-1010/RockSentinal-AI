import { Header } from "@/components/dashboard/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download, FileText, Calendar } from "lucide-react";

// Mock historical events data
const historicalEvents = [
  {
    id: 1,
    date: "2025-09-10",
    time: "15:30",
    zone: "Zone A3",
    severity: "High",
    cause: "Heavy Rainfall",
    volume: "150 m³",
    status: "Resolved"
  },
  {
    id: 2,
    date: "2025-09-08",
    time: "09:15",
    zone: "Zone B1",
    severity: "Medium",
    cause: "Blasting Vibration",
    volume: "75 m³",
    status: "Resolved"
  },
  {
    id: 3,
    date: "2025-09-05",
    time: "22:45",
    zone: "Zone C2",
    severity: "Low",
    cause: "Thermal Expansion",
    volume: "25 m³",
    status: "Resolved"
  },
  {
    id: 4,
    date: "2025-09-03",
    time: "14:20",
    zone: "Zone A1",
    severity: "High",
    cause: "Ground Water",
    volume: "200 m³",
    status: "Under Investigation"
  },
  {
    id: 5,
    date: "2025-08-28",
    time: "11:10",
    zone: "Zone B3",
    severity: "Medium",
    cause: "Freeze-Thaw Cycle",
    volume: "90 m³",
    status: "Resolved"
  }
];

const reports = [
  {
    title: "Weekly Risk Assessment Report",
    description: "Comprehensive analysis of risk levels across all zones",
    date: "2025-09-12",
    type: "PDF"
  },
  {
    title: "Monthly Sensor Performance Report",
    description: "Detailed sensor health and performance metrics",
    date: "2025-09-01",
    type: "PDF"
  },
  {
    title: "Quarterly Rockfall Analysis",
    description: "Statistical analysis of rockfall patterns and trends",
    date: "2025-07-01",
    type: "PDF"
  }
];

interface ReportsProps {
  onNavigate?: (page: string) => void;
  onLogout?: () => void;
}

export default function Reports({ onNavigate, onLogout }: ReportsProps) {
  const handleDownload = (reportTitle: string) => {
    // Mock download functionality
    console.log(`Downloading: ${reportTitle}`);
  };

  const getSeverityVariant = (severity: string) => {
    switch (severity.toLowerCase()) {
      case "high":
        return "destructive";
      case "medium":
        return "secondary";
      case "low":
        return "outline";
      default:
        return "outline";
    }
  };

  const getStatusVariant = (status: string) => {
    return status === "Resolved" ? "default" : "secondary";
  };

  return (
    <div className="min-h-screen bg-background">
      <Header currentPage="reports" onNavigate={onNavigate} onLogout={onLogout} />
      <main className="container mx-auto px-4 py-6 space-y-6">
        <h1 className="text-3xl font-bold">Reports & Analytics</h1>

        {/* Report Downloads Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Available Reports
            </CardTitle>
            <CardDescription>
              Download comprehensive reports and analysis documents
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {reports.map((report, index) => (
                <Card key={index} className="border-2 hover:border-primary/50 transition-colors">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">{report.title}</CardTitle>
                    <CardDescription className="text-sm">
                      {report.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      Generated: {report.date}
                    </div>
                    <Button 
                      onClick={() => handleDownload(report.title)}
                      className="w-full"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download {report.type}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Historical Events Table */}
        <Card>
          <CardHeader>
            <CardTitle>Historical Rockfall Events</CardTitle>
            <CardDescription>
              Past simulated rockfall events with detailed analysis
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date & Time</TableHead>
                    <TableHead>Zone</TableHead>
                    <TableHead>Severity</TableHead>
                    <TableHead>Primary Cause</TableHead>
                    <TableHead>Volume</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {historicalEvents.map((event) => (
                    <TableRow key={event.id}>
                      <TableCell className="font-medium">
                        <div>
                          <div>{event.date}</div>
                          <div className="text-sm text-muted-foreground">{event.time}</div>
                        </div>
                      </TableCell>
                      <TableCell>{event.zone}</TableCell>
                      <TableCell>
                        <Badge variant={getSeverityVariant(event.severity)}>
                          {event.severity}
                        </Badge>
                      </TableCell>
                      <TableCell>{event.cause}</TableCell>
                      <TableCell className="font-mono">{event.volume}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusVariant(event.status)}>
                          {event.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}