import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Activity, Thermometer, Droplets, Gauge } from "lucide-react";

interface SensorReading {
  id: string;
  name: string;
  value: number;
  unit: string;
  status: 'normal' | 'warning' | 'critical';
  icon: React.ReactNode;
  min: number;
  max: number;
  lastUpdate: string;
}

export function LiveSensorData() {
  const [sensors, setSensors] = useState<SensorReading[]>([
    {
      id: 'tilt',
      name: 'Tiltmeter',
      value: 1.2,
      unit: '°',
      status: 'normal',
      icon: <Activity className="h-4 w-4" />,
      min: 0,
      max: 5,
      lastUpdate: new Date().toLocaleTimeString()
    },
    {
      id: 'pressure',
      name: 'Pore Pressure',
      value: 35,
      unit: 'kPa',
      status: 'normal',
      icon: <Gauge className="h-4 w-4" />,
      min: 0,
      max: 50,
      lastUpdate: new Date().toLocaleTimeString()
    },
    {
      id: 'strain',
      name: 'Strain Gauge',
      value: 0.05,
      unit: 'mm',
      status: 'normal',
      icon: <Thermometer className="h-4 w-4" />,
      min: 0,
      max: 1,
      lastUpdate: new Date().toLocaleTimeString()
    },
    {
      id: 'rainfall',
      name: 'Rainfall (24h)',
      value: 12,
      unit: 'mm',
      status: 'normal',
      icon: <Droplets className="h-4 w-4" />,
      min: 0,
      max: 50,
      lastUpdate: new Date().toLocaleTimeString()
    }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setSensors(currentSensors => 
        currentSensors.map(sensor => {
          let newValue = sensor.value;
          
          // Generate realistic sensor variations
          switch (sensor.id) {
            case 'tilt':
              newValue = Math.max(0, Math.min(5, sensor.value + (Math.random() - 0.5) * 0.2));
              break;
            case 'pressure':
              newValue = Math.max(10, Math.min(50, sensor.value + (Math.random() - 0.5) * 3));
              break;
            case 'strain':
              newValue = Math.max(0, Math.min(1, sensor.value + (Math.random() - 0.5) * 0.02));
              break;
            case 'rainfall':
              newValue = Math.max(0, Math.min(50, sensor.value + (Math.random() - 0.5) * 2));
              break;
          }

          // Determine status based on value ranges
          let status: 'normal' | 'warning' | 'critical' = 'normal';
          const percentage = (newValue - sensor.min) / (sensor.max - sensor.min) * 100;
          
          if (percentage > 80) status = 'critical';
          else if (percentage > 60) status = 'warning';

          return {
            ...sensor,
            value: Math.round(newValue * 100) / 100,
            status,
            lastUpdate: new Date().toLocaleTimeString()
          };
        })
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical': return 'destructive';
      case 'warning': return 'secondary';
      default: return 'outline';
    }
  };

  const getProgressColor = (status: string) => {
    switch (status) {
      case 'critical': return 'bg-red-500';
      case 'warning': return 'bg-yellow-500';
      default: return 'bg-green-500';
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="h-5 w-5" />
          Live Sensor Data
        </CardTitle>
        <CardDescription>
          Real-time readings from monitoring sensors
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {sensors.map((sensor) => {
          const percentage = ((sensor.value - sensor.min) / (sensor.max - sensor.min)) * 100;
          
          return (
            <div key={sensor.id} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {sensor.icon}
                  <span className="text-sm font-medium">{sensor.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold">
                    {sensor.value}{sensor.unit}
                  </span>
                  <Badge variant={getStatusColor(sensor.status)}>
                    {sensor.status}
                  </Badge>
                </div>
              </div>
              
              <div className="space-y-1">
                <Progress 
                  value={percentage} 
                  className="h-2"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{sensor.min}{sensor.unit}</span>
                  <span>Updated: {sensor.lastUpdate}</span>
                  <span>{sensor.max}{sensor.unit}</span>
                </div>
              </div>
            </div>
          );
        })}

        {/* System Status Summary */}
        <div className="mt-6 pt-4 border-t border-border">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">System Status</span>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-green-600">All Systems Operational</span>
            </div>
          </div>
          <div className="mt-2 text-xs text-muted-foreground">
            Next scheduled maintenance: Tomorrow 02:00 AM
          </div>
        </div>
      </CardContent>
    </Card>
  );
}