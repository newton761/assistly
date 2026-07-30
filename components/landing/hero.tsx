import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">

      <div className="absolute inset-0">

        <div className="absolute left-1/2 top-40 h-[650px] w-[650px] -translate-x-1/2 rounded-full bg-blue-600/25 blur-[180px]" />

      </div>

      <div className="relative mx-auto flex min-h-[90vh] max-w-7xl flex-col items-center justify-center px-6 text-center">

        <div className="rounded-full border border-blue-500/20 bg-blue-500/10 px-5 py-2 text-blue-300">

          Introducing Dyvora AI

        </div>

        <h1 className="mt-10 text-6xl font-black leading-tight md:text-8xl">

          Your AI Workforce.

        </h1>

        <p className="mt-8 max-w-3xl text-xl leading-8 text-zinc-400">

          Hire AI employees that answer customers,
          capture leads, book appointments,
          and grow your business 24 hours a day.

        </p>

        <div className="mt-12 flex flex-wrap justify-center gap-5">

          <Button size="lg" className="h-14 px-8">

            Start Free Trial

            <ArrowRight className="ml-2 h-5 w-5"/>

          </Button>

          <Button
            size="lg"
            variant="outline"
            className="h-14 border-white/20 bg-transparent"
          >
            Watch Demo
          </Button>

        </div>

        <div className="mt-20 rounded-3xl border border-white/10 bg-zinc-900/60 p-8 backdrop-blur-xl">

          <div className="grid gap-8 md:grid-cols-3">

            <Stat
              value="24/7"
              label="AI Availability"
            />

            <Stat
              value="99%"
              label="Instant Replies"
            />

            <Stat
              value="10x"
              label="Faster Support"
            />

          </div>

        </div>

      </div>

    </section>
  );
}

function Stat({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div className="text-center">
      <h2 className="text-5xl font-bold">
        {value}
      </h2>

      <p className="mt-2 text-zinc-400">
        {label}
      </p>
    </div>
  );
}