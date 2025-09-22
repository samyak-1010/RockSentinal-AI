import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { RefreshCw, Map, AlertTriangle } from "lucide-react";

// Mock mine zone data
const generateZoneData = () => {
  const zones = [];
  const zoneLabels = ['A', 'B', 'C', 'D', 'E'];
  
  for (let row = 0; row < 5; row++) {
    for (let col = 1; col <= 6; col++) {
      const riskScore = Math.floor(Math.random() * 100);
      let riskLevel = 'low';
      
      if (riskScore >= 70) riskLevel = 'high';
      else if (riskScore >= 40) riskLevel = 'medium';
      
      zones.push({
        id: `${zoneLabels[row]}${col}`,
        x: col - 1,
        y: row,
        risk: riskScore,
        level: riskLevel,
        sensors: Math.floor(Math.random() * 4) + 1,
        lastUpdate: new Date(Date.now() - Math.random() * 3600000).toLocaleTimeString()
      });
    }
  }
  return zones;
};

export function RiskHeatmap() {
  const [zones, setZones] = useState(generateZoneData());
  const [selectedZone, setSelectedZone] = useState<string | null>(null);
  const [autoRefresh, setAutoRefresh] = useState(true);

  useEffect(() => {
    if (!autoRefresh) return;
    
    const interval = setInterval(() => {
      setZones(current => current.map(zone => ({
        ...zone,
        risk: Math.max(0, Math.min(100, zone.risk + (Math.random() - 0.5) * 10)),
        level: zone.risk >= 70 ? 'high' : zone.risk >= 40 ? 'medium' : 'low',
        lastUpdate: new Date().toLocaleTimeString()
      })));
    }, 5000);

    return () => clearInterval(interval);
  }, [autoRefresh]);

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'high': return 'bg-red-500 hover:bg-red-600 border-red-600';
      case 'medium': return 'bg-yellow-500 hover:bg-yellow-600 border-yellow-600';
      case 'low': return 'bg-green-500 hover:bg-green-600 border-green-600';
      default: return 'bg-gray-400';
    }
  };

  const refreshData = () => {
    setZones(generateZoneData());
  };

  const riskStats = {
    high: zones.filter(z => z.level === 'high').length,
    medium: zones.filter(z => z.level === 'medium').length,
    low: zones.filter(z => z.level === 'low').length
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Map className="h-5 w-5" />
              Risk Heatmap
            </CardTitle>
            <CardDescription>
              Real-time risk assessment across mine zones
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={refreshData}
              className="flex items-center gap-1"
            >
              <RefreshCw className="h-4 w-4" />
              Refresh
            </Button>
          </div>
        </div>
        
        {/* Risk Level Summary */}
        <div className="flex items-center gap-4 pt-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span className="text-sm">High Risk: {riskStats.high}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <span className="text-sm">Medium Risk: {riskStats.medium}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-sm">Low Risk: {riskStats.low}</span>
          </div>
        </div>
      </CardHeader>
      
      <CardContent>
        <TooltipProvider>
          <div className="space-y-4">
            {/* Mine Grid */}
            <div className="grid grid-cols-6 gap-2 p-4 bg-slate-50 dark:bg-slate-900 rounded-lg">
              {zones.map((zone) => (
                <Tooltip key={zone.id}>
                  <TooltipTrigger asChild>
                    <button
                      className={`
                        aspect-square rounded-lg border-2 transition-all duration-200 relative
                        ${getRiskColor(zone.level)}
                        ${selectedZone === zone.id ? 'ring-2 ring-primary ring-offset-2' : ''}
                        hover:scale-105 active:scale-95
                      `}
                      onClick={() => setSelectedZone(selectedZone === zone.id ? null : zone.id)}
                    >
                      <span className="text-xs font-bold text-white drop-shadow-sm">
                        {zone.id}
                      </span>
                      {zone.level === 'high' && (
                        <AlertTriangle className="absolute top-0.5 right-0.5 h-3 w-3 text-white drop-shadow-sm" />
                      )}
                    </button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <div className="space-y-1">
                      <p className="font-semibold">Zone {zone.id}</p>
                      <p>Risk Score: {zone.risk}%</p>
                      <p>Level: <Badge variant={zone.level === 'high' ? 'destructive' : zone.level === 'medium' ? 'secondary' : 'outline'}>{zone.level}</Badge></p>
                      <p>Sensors: {zone.sensors} active</p>
                      <p className="text-xs text-muted-foreground">Updated: {zone.lastUpdate}</p>
                    </div>
                  </TooltipContent>
                </Tooltip>
              ))}
            </div>

            {/* Zone Legend */}
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>Grid Layout: 5 x 6 zones</span>
              <span>Auto-refresh: {autoRefresh ? 'ON' : 'OFF'}</span>
            </div>

            {/* Selected Zone Details */}
            {selectedZone && (
              <Card className="bg-muted/50">
                <CardContent className="pt-4">
                  {(() => {
                    const zone = zones.find(z => z.id === selectedZone);
                    if (!zone) return null;
                    
                    return (
                      <div className="space-y-2">
                        <h4 className="font-semibold">Zone {zone.id} Details</h4>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Risk Score:</span>
                            <span className="ml-2 font-medium">{zone.risk}%</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Risk Level:</span>
                            <Badge className="ml-2" variant={zone.level === 'high' ? 'destructive' : zone.level === 'medium' ? 'secondary' : 'outline'}>
                              {zone.level}
                            </Badge>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Active Sensors:</span>
                            <span className="ml-2 font-medium">{zone.sensors}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Last Update:</span>
                            <span className="ml-2 font-medium">{zone.lastUpdate}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </CardContent>
              </Card>
            )}
          </div>
        </TooltipProvider>
      </CardContent>
    </Card>
  );
}