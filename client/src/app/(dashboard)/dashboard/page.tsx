import DashboardStats from "@/components/dashboard/DashboardStats";
import WelcomeBanner from "@/components/dashboard/WelcomeBanner";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <WelcomeBanner />
      <DashboardStats />
    </div>
  );
}