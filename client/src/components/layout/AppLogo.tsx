import { BookOpenText } from "lucide-react";

export default function AppLogo() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg">
        <BookOpenText size={22} />
      </div>

      <div>
        <h1 className="text-xl font-bold tracking-tight">
          <span className="text-foreground">Book</span>
          <span className="text-blue-500">Vault</span>
        </h1>

        <p className="text-xs text-muted-foreground">
          Personal Library
        </p>
      </div>
    </div>
  );
}