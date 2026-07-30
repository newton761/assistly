import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        <Link
          href="/"
          className="text-3xl font-bold tracking-tight"
        >
          DYVORA
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link href="#features" className="text-zinc-300 hover:text-white">
            Features
          </Link>

          <Link href="#pricing" className="text-zinc-300 hover:text-white">
            Pricing
          </Link>

          <Link href="#faq" className="text-zinc-300 hover:text-white">
            FAQ
          </Link>
        </nav>

        <div className="flex gap-3">
          <Button variant="ghost">
            Login
          </Button>

          <Button>
            Start Free
          </Button>
        </div>

      </div>
    </header>
  );
}