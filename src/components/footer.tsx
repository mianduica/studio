import { Logo } from "@/components/logo";

export function Footer() {
  return (
    <footer className="bg-white border-t">
      <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Logo />
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Altitude Cloud. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
