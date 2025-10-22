import { DashboardHeader } from "@/components/dashboard-header"
import { KPICards } from "@/components/kpi-cards"
import { CitizenServicesChart } from "@/components/citizen-services-chart"
import { DepartmentPerformance } from "@/components/department-performance"
import { ServiceRequestsMap } from "@/components/service-requests-map"
import { RealtimeMetrics } from "@/components/realtime-metrics"
import { Background3D } from "@/components/background-3d"

export default function DashboardPage() {
  return (
    <div className="relative min-h-screen bg-background">
      <Background3D />

      <div className="relative z-10">
        <DashboardHeader />

        <main className="container mx-auto px-4 py-8 space-y-8">
          <KPICards />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <CitizenServicesChart />
            <DepartmentPerformance />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <ServiceRequestsMap />
            </div>
            <RealtimeMetrics />
          </div>
        </main>
      </div>
    </div>
  
)
}
