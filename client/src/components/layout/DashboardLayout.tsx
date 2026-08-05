import AppNavbar from "./AppNavbar";
import AppSidebar from "./AppSidebar";
import AppFooter from "./AppFooter";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-background text-foreground">

      <div className="flex">

        <AppSidebar />

        <div className="flex min-h-screen flex-1 flex-col">

          <AppNavbar />

          <main className="flex-1 p-4 md:p-6 lg:p-8">
            {children}
          </main>

        </div>

      </div>

      <AppFooter />

    </div>
  );
}