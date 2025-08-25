import { Rocket, Twitter, Youtube, Instagram } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t bg-background">
      <div className="container flex flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row md:px-6">
        <div className="flex items-center gap-2">
          <Rocket className="h-6 w-6 text-primary" />
          <span className="text-lg font-semibold">Paul Digital Edge</span>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          © {currentYear} Paul Marketing Digital. Tous droits réservés.
        </p>
        <div className="flex items-center gap-4">
          <a
            href="#"
            className="text-gray-500 hover:text-primary dark:text-gray-400"
            aria-label="Twitter"
          >
            <Twitter className="h-5 w-5" />
          </a>
          <a
            href="#"
            className="text-gray-500 hover:text-primary dark:text-gray-400"
            aria-label="YouTube"
          >
            <Youtube className="h-5 w-5" />
          </a>
          <a
            href="#"
            className="text-gray-500 hover:text-primary dark:text-gray-400"
            aria-label="Instagram"
          >
            <Instagram className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
