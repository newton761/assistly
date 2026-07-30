import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-server";

type Params = {
  params: Promise<{
    id: string;
  }>;
};

// GET - Return assigned documents
export async function GET(
  req: NextRequest,
  { params }: Params
) {
  const { id } = await params;

  const { data, error } = await supabaseAdmin
    .from("ai_employee_documents")
    .select("document_id")
    .eq("employee_id", id);

  if (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }

  return NextResponse.json(data ?? []);
}

// POST - Save assigned documents
export async function POST(
  req: NextRequest,
  { params }: Params
) {
  const { id } = await params;

  try {
    const { documents } = await req.json();

    // Remove existing assignments
    const { error: deleteError } = await supabaseAdmin
      .from("ai_employee_documents")
      .delete()
      .eq("employee_id", id);

    if (deleteError) throw deleteError;

    // Nothing selected
    if (!documents || documents.length === 0) {
      return NextResponse.json({
        success: true,
      });
    }

    // Insert new assignments
    const rows = documents.map((documentId: string) => ({
      employee_id: id,
      document_id: documentId,
    }));

    const { error: insertError } = await supabaseAdmin
      .from("ai_employee_documents")
      .insert(rows);

    if (insertError) throw insertError;

    return NextResponse.json({
      success: true,
    });

  } catch (err: any) {
    return NextResponse.json(
      {
        error: err.message,
      },
      {
        status: 500,
      }
    );
  }
}