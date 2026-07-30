import { Bot, MessageSquare, Users, TrendingUp } from "lucide-react";

export default function DashboardPreview() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-32">
      <div className="text-center">
        <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
          Dashboard
        </span>

        <h2 className="mt-6 text-5xl font-bold">
          Manage Everything In One Place
        </h2>

        <p className="mt-4 text-zinc-400 text-lg">
          Your AI employee works while you monitor conversations, leads and
          appointments.
        </p>
      </div>

      <div className="mt-20 rounded-3xl border border-white/10 bg-zinc-900/70 p-8 shadow-2xl">

        <div className="grid gap-6 md:grid-cols-4">

          <Card
            icon={<Bot className="h-7 w-7 text-blue-400" />}
            title="AI Replies"
            value="1,248"
          />

          <Card
            icon={<MessageSquare className="h-7 w-7 text-green-400" />}
            title="Conversations"
            value="387"
          />

          <Card
            icon={<Users className="h-7 w-7 text-purple-400" />}
            title="New Leads"
            value="82"
          />

          <Card
            icon={<TrendingUp className="h-7 w-7 text-yellow-400" />}
            title="Appointments"
            value="29"
          />

        </div>

        <div className="mt-10 rounded-2xl border border-white/10 bg-black/50 p-6">

          <h3 className="mb-6 text-xl font-semibold">
            Recent Conversations
          </h3>

          <div className="space-y-4">

            <Conversation
              name="Sarah"
              message="I'd like to book a consultation."
            />

            <Conversation
              name="Michael"
              message="What are your business hours?"
            />

            <Conversation
              name="Jessica"
              message="Can I get a quote?"
            />

          </div>

        </div>

      </div>
    </section>
  );
}

function Card({
  icon,
  title,
  value,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/40 p-6">
      {icon}
      <h3 className="mt-4 text-zinc-400">{title}</h3>
      <p className="mt-2 text-4xl font-bold">{value}</p>
    </div>
  );
}

function Conversation({
  name,
  message,
}: {
  name: string;
  message: string;
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-white/10 p-4">
      <div>
        <h4 className="font-semibold">{name}</h4>
        <p className="text-sm text-zinc-400">{message}</p>
      </div>

      <span className="rounded-full bg-green-500/20 px-3 py-1 text-xs text-green-400">
        AI Replied
      </span>
    </div>
  );
}