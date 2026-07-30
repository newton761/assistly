import { supabaseAdmin } from "./supabase-server";

export async function uploadKnowledgeFile(file: File) {
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const path = `knowledge/${Date.now()}-${file.name}`;

  const { data, error } = await supabaseAdmin.storage
    .from("knowledge")
    .upload(path, buffer, {
      contentType: file.type,
      upsert: false,
    });

  if (error) throw error;

  return data.path;
}