import { CampaignsCard } from "@/components/campaigns/CampaignsCard";
import { HeaderCompaigns } from "@/components/campaigns/HeaderCompaigns";

export default function CampaignsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <HeaderCompaigns />
      <main className="max-w-7xl mx-auto px-6 py-8">
        <CampaignsCard />
      </main>
    </div>
  );
}
