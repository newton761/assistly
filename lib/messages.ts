import { supabaseAdmin } from "./supabase-server";

export async function saveMessage(
  conversationId: string,
  role: string,
  content: string
) {
  await supabaseAdmin
    .from("messages")
    .insert({
      conversation_id: conversationId,
      role,
      content,
    });
}