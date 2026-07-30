"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import ChatSidebar from "./components/ChatSidebar";
import ChatWindow from "./components/ChatWindow";
import ChatInput from "./components/ChatInput";

import type { Conversation, Message } from "./types";

export default function EmployeeChatPage() {
  const params = useParams();

  const employeeId = params.id as string;

  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  async function loadConversations() {
    try {
      const res = await fetch(
        `/api/ai-employees/${employeeId}/conversations`
      );

      if (!res.ok) {
        console.error("Failed to load conversations");
        return;
      }

      const data: Conversation[] = await res.json();

      setConversations(data);

      if (data.length > 0) {
        setConversationId(data[0].id);
        await loadMessages(data[0].id);
      } else {
        setConversationId(null);
        setMessages([]);
      }
    } catch (err) {
      console.error(err);
    }
  }

  async function loadMessages(id: string) {
    try {
      const res = await fetch(
        `/api/conversations/${id}/messages`
      );

      if (!res.ok) {
        console.error("Failed to load messages");
        return;
      }

      const data: Message[] = await res.json();

      setMessages(data);
    } catch (err) {
      console.error(err);
    }
  }

  async function createConversation() {
    try {
      const res = await fetch("/api/conversations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          employeeId,
        }),
      });

      if (!res.ok) {
        console.error("Failed to create conversation");
        return;
      }

      const conversation: Conversation = await res.json();

      setConversationId(conversation.id);
      setMessages([]);

      await loadConversations();
      await loadMessages(conversation.id);
    } catch (err) {
      console.error(err);
    }
  }

  async function sendMessage(message: string) {
    if (!conversationId || loading) return;

    const userMessage: Message = {
      role: "user",
      content: message,
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          employeeId,
          conversationId,
          message,
        }),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error);
      }

      const data = await res.json();

      const assistantMessage: Message = {
        role: "assistant",
        content: data.reply,
      };

      setMessages((prev) => [...prev, assistantMessage]);

      await loadConversations();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadConversations();
  }, [employeeId]);

  return (
    <div className="flex h-[90vh] overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950">

      <ChatSidebar
        conversations={conversations}
        currentConversation={conversationId}
        onSelect={(id: string) => {
          setConversationId(id);
          loadMessages(id);
        }}
        onNewConversation={createConversation}
      />

      <div className="flex flex-1 flex-col">

        <ChatWindow
          messages={messages}
          loading={loading}
        />

        <ChatInput
          onSend={sendMessage}
          disabled={!conversationId || loading}
        />

      </div>

    </div>
  );
}