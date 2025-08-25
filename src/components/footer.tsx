import { Rocket } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t bg-background">
      <div className="container flex flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row md:px-6">
        <div className="flex items-center gap-2">
          <Rocket className="h-6 w-6 text-primary" />
          <span className="text-lg font-semibold">Paul Marketing Digital</span>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          © {currentYear} Paul Marketing Digital. Tous droits réservés.
        </p>
        <div className="flex items-center gap-4">
        </div>
      </div>
    </footer>
  );
}
