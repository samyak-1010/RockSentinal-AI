import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AlertTriangle, Clock, CheckCircle, X, Bell } from "lucide-react";

interface Alert {
  id: string;
  timestamp: string;
  zone: string;
  level: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  action: string;
  status: 'active' | 'acknowledged' | 'resolved';
  duration?: string;
}

const generateMockAlert = (): Alert => {
  const zones = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'D1', 'D2'];
  const levels: Alert['level'][] = ['low', 'medium', 'high', 'critical'];
  const messages = [
    'Abnormal tilt detected',
    'Elevated pore pressure readings',
    'Strain gauge threshold exceeded',
    'Multiple sensor anomalies',
    'Seismic activity detected',
    'Weather alert: Heavy rainfall'
  ];
  const actions = [
    'Monitor closely',
    'Inspect zone immediately', 
    'Evacuate personnel',
    'Stop operations',
    'Deploy response team',
    'Activate emergency protocol'
  ];

  const level = levels[Math.floor(Math.random() * levels.length)];
  const zone = zones[Math.floor(Math.random() * zones.length)];
  
  return {
    id: `alert-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    timestamp: new Date().toLocaleString(),
    zone,
    level,
    message: messages[Math.floor(Math.random() * messages.length)],
    action: actions[Math.floor(Math.random() * actions.length)],
    status: 'active',
    duration: level === 'critical' ? '00:15' : level === 'high' ? '01:32' : '05:47'
  };
};

export function AlertsPanel() {
  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: '1',
      timestamp: '2025-09-12 14:20',
      zone: 'B2',
      level: 'high',
      message: 'Multiple sensor anomalies detected',
      action: 'Evacuate personnel immediately',
      status: 'active',
      duration: '00:15'
    },
    {
      id: '2',
      timestamp: '2025-09-12 13:45',
      zone: 'A3',
      level: 'medium',
      message: 'Elevated tilt readings',
      action: 'Inspect zone immediately',
      status: 'acknowledged',
      duration: '00:35'
    },
    {
      id: '3',
      timestamp: '2025-09-12 12:30',
      zone: 'C1',
      level: 'low',
      message: 'Minor pressure fluctuation',
      action: 'Monitor closely',
      status: 'resolved',
      duration: '01:50'
    }
  ]);

  // Simulate new alerts
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() < 0.3) { // 30% chance of new alert every 10 seconds
        const newAlert = generateMockAlert();
        setAlerts(current => [newAlert, ...current.slice(0, 9)]); // Keep max 10 alerts
      }
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const handleAcknowledge = (alertId: string) => {
    setAlerts(current => 
      current.map(alert => 
        alert.id === alertId 
          ? { ...alert, status: 'acknowledged' as const }
          : alert
      )
    );
  };

  const handleResolve = (alertId: string) => {
    setAlerts(current => 
      current.map(alert => 
        alert.id === alertId 
          ? { ...alert, status: 'resolved' as const }
          : alert
      )
    );
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'critical': return 'destructive';
      case 'high': return 'destructive';
      case 'medium': return 'secondary';
      case 'low': return 'outline';
      default: return 'outline';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'destructive';
      case 'acknowledged': return 'secondary';
      case 'resolved': return 'outline';
      default: return 'outline';
    }
  };

  const getLevelIcon = (level: string) => {
    switch (level) {
      case 'critical':
      case 'high':
        return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'medium':
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'low':
        return <Bell className="h-4 w-4 text-blue-500" />;
      default:
        return <Bell className="h-4 w-4" />;
    }
  };

  const activeAlerts = alerts.filter(alert => alert.status === 'active');
  const acknowledgedAlerts = alerts.filter(alert => alert.status === 'acknowledged');

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Alert Management
            </CardTitle>
            <CardDescription>
              Active alerts and system notifications
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="destructive">{activeAlerts.length} Active</Badge>
            <Badge variant="secondary">{acknowledgedAlerts.length} Acknowledged</Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">Level</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Zone</TableHead>
                <TableHead>Message</TableHead>
                <TableHead>Suggested Action</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {alerts.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center text-muted-foreground py-8">
                    <CheckCircle className="h-8 w-8 mx-auto mb-2 text-green-500" />
                    No active alerts. All systems operating normally.
                  </TableCell>
                </TableRow>
              ) : (
                alerts.map((alert) => (
                  <TableRow key={alert.id} className={alert.status === 'active' ? 'bg-red-50 dark:bg-red-950/20' : ''}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getLevelIcon(alert.level)}
                        <Badge variant={getLevelColor(alert.level)}>
                          {alert.level}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell className="font-mono text-sm">
                      {alert.timestamp}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        Zone {alert.zone}
                      </Badge>
                    </TableCell>
                    <TableCell className="max-w-[200px] truncate">
                      {alert.message}
                    </TableCell>
                    <TableCell className="max-w-[200px] truncate">
                      {alert.action}
                    </TableCell>
                    <TableCell className="font-mono text-sm">
                      {alert.duration}
                    </TableCell>
                    <TableCell>
                      <Badge variant={getStatusColor(alert.status)}>
                        {alert.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        {alert.status === 'active' && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleAcknowledge(alert.id)}
                          >
                            Acknowledge
                          </Button>
                        )}
                        {alert.status === 'acknowledged' && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleResolve(alert.id)}
                          >
                            Resolve
                          </Button>
                        )}
                        {alert.status === 'resolved' && (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}