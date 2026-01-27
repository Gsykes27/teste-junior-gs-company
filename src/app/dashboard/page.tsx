import { StatsCard } from "@/components/dashboard/StatsCard";
import { TeamCard } from "@/components/dashboard/TeamCard";
import { QueuesCard } from "@/components/dashboard/QueuesCard";
import { SettingsCard } from "@/components/dashboard/SettingsCard";
import { HeaderDashboard } from "@/components/dashboard/HeaderDashboard";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <HeaderDashboard />
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <StatsCard />
          </div>

          <div className="lg:row-span-2">
            <TeamCard />
          </div>

          <div>
            <QueuesCard />
          </div>

          <div>
            <SettingsCard />
          </div>
        </div>
      </main>
    </div>
  );
}
