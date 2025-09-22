import { useState } from "react";
import { Header } from "@/components/dashboard/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Activity, Wifi, WifiOff } from "lucide-react";

// Mock sensor data
const sensorData = {
  "1h": [
    { time: "14:00", tilt: 1.2, pressure: 35, rainfall: 0 },
    { time: "14:15", tilt: 1.3, pressure: 36, rainfall: 0 },
    { time: "14:30", tilt: 1.1, pressure: 34, rainfall: 2 },
    { time: "14:45", tilt: 1.4, pressure: 37, rainfall: 1 },
  ],
  "24h": [
    { time: "00:00", tilt: 1.0, pressure: 32, rainfall: 0 },
    { time: "06:00", tilt: 1.2, pressure: 35, rainfall: 5 },
    { time: "12:00", tilt: 1.3, pressure: 38, rainfall: 3 },
    { time: "18:00", tilt: 1.1, pressure: 34, rainfall: 0 },
  ],
  "7d": [
    { time: "Mon", tilt: 1.1, pressure: 33, rainfall: 15 },
    { time: "Tue", tilt: 1.2, pressure: 35, rainfall: 8 },
    { time: "Wed", tilt: 1.4, pressure: 39, rainfall: 22 },
    { time: "Thu", tilt: 1.0, pressure: 31, rainfall: 5 },
    { time: "Fri", tilt: 1.3, pressure: 36, rainfall: 12 },
    { time: "Sat", tilt: 1.2, pressure: 34, rainfall: 18 },
    { time: "Sun", tilt: 1.1, pressure: 33, rainfall: 3 },
  ]
};

const sensors = [
  { id: "001", name: "Tiltmeter #1", zone: "Zone A", status: "active", lastReading: "1.2°", battery: 85 },
  { id: "002", name: "Pressure Sensor #2", zone: "Zone B", status: "active", lastReading: "35 kPa", battery: 92 },
  { id: "003", name: "Strain Gauge #3", zone: "Zone C", status: "inactive", lastReading: "0.05 mm", battery: 15 },
  { id: "004", name: "Rain Gauge #4", zone: "Zone A", status: "active", lastReading: "12 mm", battery: 78 },
];

interface SensorsProps {
  onNavigate?: (page: string) => void;
  onLogout?: () => void;
}

export default function Sensors({ onNavigate, onLogout }: SensorsProps) {
  const [timeWindow, setTimeWindow] = useState<"1h" | "24h" | "7d">("24h");
  const [selectedMetric, setSelectedMetric] = useState<"tilt" | "pressure" | "rainfall">("tilt");

  const data = sensorData[timeWindow];

  return (
    <div className="min-h-screen bg-background">
      <Header currentPage="sensors" onNavigate={onNavigate} onLogout={onLogout} />
      <main className="container mx-auto px-4 py-6 space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h1 className="text-3xl font-bold">Sensor Monitoring</h1>
          <div className="flex gap-2">
            {(["1h", "24h", "7d"] as const).map((window) => (
              <Button
                key={window}
                variant={timeWindow === window ? "default" : "outline"}
                size="sm"
                onClick={() => setTimeWindow(window)}
              >
                {window}
              </Button>
            ))}
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
          {(["tilt", "pressure", "rainfall"] as const).map((metric) => (
            <Button
              key={metric}
              variant={selectedMetric === metric ? "default" : "outline"}
              onClick={() => setSelectedMetric(metric)}
              className="capitalize"
            >
              {metric === "tilt" ? "Tilt (°)" : metric === "pressure" ? "Pressure (kPa)" : "Rainfall (mm)"}
            </Button>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="capitalize">{selectedMetric} Readings</CardTitle>
            <CardDescription>Historical data for the selected time window</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey={selectedMetric} 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={2}
                    dot={{ fill: "hsl(var(--primary))" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Sensor Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {sensors.map((sensor) => (
            <Card key={sensor.id}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Activity className="h-4 w-4" />
                    <CardTitle className="text-sm font-medium">{sensor.name}</CardTitle>
                  </div>
                  {sensor.status === "active" ? (
                    <Wifi className="h-4 w-4 text-green-500" />
                  ) : (
                    <WifiOff className="h-4 w-4 text-red-500" />
                  )}
                </div>
                <CardDescription>{sensor.zone}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Status</span>
                  <Badge variant={sensor.status === "active" ? "default" : "destructive"}>
                    {sensor.status}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Last Reading</span>
                  <span className="text-sm font-medium">{sensor.lastReading}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Battery</span>
                  <span className={`text-sm font-medium ${sensor.battery < 20 ? 'text-red-500' : sensor.battery < 50 ? 'text-yellow-500' : 'text-green-500'}`}>
                    {sensor.battery}%
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}