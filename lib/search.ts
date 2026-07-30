import { supabaseAdmin } from "./supabase-server";
import { createEmbedding } from "./embeddings";

export async function searchKnowledge(
  employeeId: string,
  question: string
) {
  const embedding = await createEmbedding(question);

  // Get documents assigned to this AI employee
  const { data: assignments, error: assignmentError } = await supabaseAdmin
    .from("ai_employee_documents")
    .select("document_id")
    .eq("employee_id", employeeId);

  if (assignmentError) {
    throw assignmentError;
  }

  const documentIds = (assignments ?? []).map(
    (a) => a.document_id
  );

  // No documents assigned
  if (documentIds.length === 0) {
    return [];
  }

  // Find matching chunks
  const { data, error } = await supabaseAdmin.rpc(
    "match_document_chunks",
    {
      query_embedding: embedding,
      match_count: 10,
    }
  );

  if (error) {
    throw error;
  }

  // Keep only chunks from assigned documents
  return (data ?? []).filter((chunk: any) =>
    documentIds.includes(chunk.document_id)
  );
}