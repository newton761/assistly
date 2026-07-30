import { Message } from "../types";

type Props = {
  messages: Message[];
  loading: boolean;
};

export default function ChatWindow({
  messages,
  loading,
}: Props) {
  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-zinc-900">

      {messages.length === 0 && (
        <div className="text-zinc-500">
          Start a new conversation.
        </div>
      )}

      {messages.map((message, index) => (
        <div
          key={index}
          className={`flex ${
            message.role === "user"
              ? "justify-end"
              : "justify-start"
          }`}
        >
          <div
            className={`max-w-2xl rounded-xl px-4 py-3 ${
              message.role === "user"
                ? "bg-blue-600 text-white"
                : "bg-zinc-800 text-white"
            }`}
          >
            {message.content}
          </div>
        </div>
      ))}

      {loading && (
        <div className="text-zinc-400">
          🤖 Thinking...
        </div>
      )}

    </div>
  );
}