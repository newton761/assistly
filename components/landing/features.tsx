import {
  Bot,
  CalendarDays,
  MessageSquare,
  Brain,
  BarChart3,
  Globe,
} from "lucide-react";

const features = [
  {
    icon: Bot,
    title: "AI Customer Support",
    description: "Answer customers instantly 24/7 without hiring extra staff.",
  },
  {
    icon: CalendarDays,
    title: "Appointment Booking",
    description: "Automatically schedule meetings while you sleep.",
  },
  {
    icon: Brain,
    title: "Knowledge Base",
    description: "Train your AI using PDFs, websites and FAQs.",
  },
  {
    icon: Globe,
    title: "Website Widget",
    description: "Install Assistly on any website in less than a minute.",
  },
  {
    icon: MessageSquare,
    title: "Live Conversations",
    description: "Review every conversation your AI has with customers.",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    description: "Track leads, conversations and business growth.",
  },
];

export default function Features() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-32">
      <div className="text-center">
        <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
          Features
        </span>

        <h2 className="mt-6 text-5xl font-bold">
          Everything You Need To Grow
        </h2>

        <p className="mt-4 text-lg text-zinc-400">
          One AI employee that handles support, bookings, and lead generation.
        </p>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <div
              key={feature.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 transition hover:border-blue-500 hover:-translate-y-1"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600/20">
                <Icon className="h-7 w-7 text-blue-400" />
              </div>

              <h3 className="text-2xl font-semibold">
                {feature.title}
              </h3>

              <p className="mt-4 text-zinc-400">
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}