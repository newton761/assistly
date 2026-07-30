"use client";

import { Conversation } from "../types";

type Props = {
  conversations: Conversation[];
  currentConversation: string | null;
  onSelect: (id: string) => void;
  onNewConversation: () => void;
};

export default function ChatSidebar({
  conversations,
  currentConversation,
  onSelect,
  onNewConversation,
}: Props) {
  return (
    <div className="flex w-72 flex-col border-r border-zinc-800 bg-zinc-950">
      <div className="border-b border-zinc-800 p-4">
        <button
          onClick={onNewConversation}
          className="w-full rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700"
        >
          + New Chat
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {conversations.length === 0 ? (
          <div className="p-4 text-sm text-zinc-500">
            No conversations yet.
          </div>
        ) : (
          conversations.map((conversation) => (
            <button
              key={conversation.id}
              onClick={() => onSelect(conversation.id)}
              className={`w-full border-b border-zinc-800 px-4 py-3 text-left transition hover:bg-zinc-800 ${
                currentConversation === conversation.id
                  ? "bg-zinc-800"
                  : ""
              }`}
            >
              <div className="truncate font-medium">
                {conversation.title || "New Conversation"}
              </div>

              <div className="mt-1 text-xs text-zinc-500">
                {new Date(conversation.created_at).toLocaleString()}
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
}