import { DashboardCards } from "@/components/dashboard/DashboardCards";
import { VendorBreakdownChart } from "@/components/dashboard/VendorBreakdownChart";
import { VendorRadialChart } from "@/components/dashboard/VendorRadialChart";
import { VendorMovementsTable } from "@/components/dashboard/VendorMovementsTable";

export function DashboardPage() {
  return (
    <div className="flex flex-col gap-4 p-4 lg:gap-6 lg:p-6">
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Dashboard</h1>
      </div>
      <DashboardCards />
      <div className="grid gap-4 md:gap-8 lg:grid-cols-7">
        <VendorBreakdownChart />
        <VendorRadialChart />
      </div>
      <div className="grid gap-4 md:gap-8">
        <VendorMovementsTable />
      </div>
    </div>
  );
}
