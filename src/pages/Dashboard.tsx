import { Header } from "@/components/dashboard/Header";
import { RiskHeatmap } from "@/components/dashboard/RiskHeatmap";
import { LiveSensorData } from "@/components/dashboard/LiveSensorData";
import { AlertsPanel } from "@/components/dashboard/AlertsPanel";

interface DashboardProps {
  onNavigate?: (page: string) => void;
  onLogout?: () => void;
}

export default function Dashboard({ onNavigate, onLogout }: DashboardProps) {
  return (
    <div className="min-h-screen bg-background">
      <Header currentPage="dashboard" onNavigate={onNavigate} onLogout={onLogout} />
      <main className="container mx-auto px-4 py-6 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Risk Heatmap - Takes up 2 columns on large screens */}
          <div className="lg:col-span-2">
            <RiskHeatmap />
          </div>
          
          {/* Live Sensor Data - Takes up 1 column */}
          <div className="space-y-6">
            <LiveSensorData />
          </div>
        </div>
        
        {/* Alerts Panel - Full width */}
        <AlertsPanel />
      </main>
    </div>
  );
}