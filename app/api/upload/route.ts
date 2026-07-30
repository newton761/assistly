import { NextResponse } from "next/server";
import { uploadKnowledgeFile } from "@/lib/storage";
import { supabaseAdmin } from "@/lib/supabase-server";
import { extractPDFText } from "@/lib/pdf";
import { chunkText } from "@/lib/chunker";
import { createEmbedding } from "@/lib/embeddings";

export async function POST(req: Request) {
  try {
    console.log("=== Upload Started ===");

    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { error: "No file uploaded." },
        { status: 400 }
      );
    }

    console.log("File Name:", file.name);
    console.log("File Size:", file.size);
    console.log("File Type:", file.type);

    // Upload to Supabase Storage
    console.log("Uploading file to Supabase Storage...");

    const storagePath = await uploadKnowledgeFile(file);

    console.log("Storage Upload Success:", storagePath);

    // Save document
    console.log("Saving document record...");

    const { data: inserted, error } = await supabaseAdmin
      .from("documents")
      .insert({
        name: file.name,
        storage_path: storagePath,
        size: file.size,
      })
      .select()
      .single();

    if (error) {
      console.error("Database Insert Error:", error);

      return NextResponse.json(
        {
          success: false,
          error: error.message,
        },
        { status: 500 }
      );
    }

    console.log("Database Insert Success:", inserted);

    // Download the uploaded PDF
    const { data: pdfFile, error: downloadError } =
      await supabaseAdmin.storage
        .from("knowledge")
        .download(storagePath);

    if (downloadError) {
      throw downloadError;
    }

    const buffer = Buffer.from(await pdfFile.arrayBuffer());

    console.log("Extracting PDF text...");

    const text = await extractPDFText(buffer);

    console.log("Characters:", text.length);

    const chunks = chunkText(text);

    console.log("Chunks:", chunks.length);

    // Create embeddings for every chunk
    for (const chunk of chunks) {
      if (!chunk.trim()) continue;

      const embedding = await createEmbedding(chunk);

      const { error: chunkError } = await supabaseAdmin
        .from("document_chunks")
        .insert({
          document_id: inserted.id,
          content: chunk,
          embedding,
        });

      if (chunkError) {
        console.error("Chunk Insert Error:", chunkError);
      }
    }

    console.log("Embeddings completed.");

    return NextResponse.json({
      success: true,
      storagePath,
      document: inserted,
      chunks: chunks.length,
    });

  } catch (err: any) {
    console.error("=== UPLOAD ERROR ===");
    console.error(err);

    return NextResponse.json(
      {
        success: false,
        error: err?.message || String(err),
        stack:
          process.env.NODE_ENV === "development"
            ? err?.stack
            : undefined,
      },
      { status: 500 }
    );
  }
}