import AppLogo from "@/components/layout/AppLogo";

interface AuthLayoutProps {
  children: React.ReactNode;
}

export default function AuthLayout({
  children,
}: AuthLayoutProps) {
  return (
    <main className="min-h-screen grid lg:grid-cols-2 bg-background">

      {/* Left Section */}
      <section className="hidden lg:flex flex-col justify-between p-12 border-r border-border">

        <AppLogo />

        <div className="max-w-md space-y-6">
          <h1 className="text-5xl font-bold leading-tight text-foreground">
            Your personal
            <br />
            reading companion.
          </h1>

          <p className="text-lg text-muted-foreground leading-8 ">
            Organize your library, track your reading progress,
            discover great books and build better reading habits.
          </p>
        </div>

        <p className="text-sm text-muted-foreground">
          © 2026 BookVault
        </p>

      </section>

      {/* Right Section */}
      <section className="flex items-center justify-center p-6 md:p-10">
        <div className="w-full max-w-md">
          {children}
        </div>
      </section>

    </main>
  );
}