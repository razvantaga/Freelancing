import DashboardView from "@/components/dashboard/DashboardView";

export const metadata = {
  title: "Dashboard",
};

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">Bine ai revenit</h2>
        <p className="mt-1 text-sm text-muted">Situația financiară pentru luna selectată.</p>
      </div>

      <DashboardView />
    </div>
  );
}
