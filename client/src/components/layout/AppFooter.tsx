import AppLogo from "./AppLogo";

export default function AppFooter() {
  return (
    <footer className="w-full border-t border-border bg-card/40 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-5 px-6 py-12 text-center">

        <AppLogo />

        <p className="max-w-xl text-sm text-muted-foreground leading-7">
          Organize your reading, discover great books,
          and build your personal library with BookVault.
        </p>

        <div className="h-px w-20 bg-border" />

        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} BookVault. All rights reserved.
        </p>

      </div>
    </footer>
  );
}