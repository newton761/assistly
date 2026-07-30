"use client";

import Link from "next/link";
import {
  Bot,
  LayoutDashboard,
  MessageSquare,
  Users,
  CreditCard,
  Settings,
  BookOpen,
} from "lucide-react";



const items = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "AI Employee",
    href: "/dashboard/ai",
    icon: Bot,
  },
  {
    title: "Inbox",
    href: "/dashboard/inbox",
    icon: MessageSquare,
  },
  {
    title: "Contacts",
    href: "/dashboard/contacts",
    icon: Users,
  },
  {
    title: "Billing",
    href: "/dashboard/billing",
    icon: CreditCard,
  },
  {
    title: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
  {
    title: "Knowledge Base",
    href: "/dashboard/knowledge",
    icon: BookOpen,
  }
];

export default function Sidebar() {
  return (
    <aside className="w-64 border-r border-zinc-800 bg-black">
      <div className="p-6 text-2xl font-bold">DYVORA</div>

      <nav className="space-y-2 px-4">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-zinc-300 transition hover:bg-zinc-900 hover:text-white"
          >
            <item.icon size={18} />
            {item.title}
          </Link>
        ))}
      </nav>
    </aside>
  );
}