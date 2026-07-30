import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-server";

export async function POST(req: NextRequest) {
  try {
    const { employeeId } = await req.json();

    console.log("========== CREATE CONVERSATION ==========");
    console.log("Employee ID:", employeeId);

    if (!employeeId) {
      return NextResponse.json(
        { error: "Employee ID is required." },
        { status: 400 }
      );
    }

    // Verify the employee exists
    const { data: employee, error: employeeError } = await supabaseAdmin
      .from("ai_employees")
      .select("id, name")
      .eq("id", employeeId)
      .single();

    console.log("Employee:", employee);
    console.log("Employee Error:", employeeError);

    if (employeeError || !employee) {
      return NextResponse.json(
        {
          error: "AI employee not found.",
          details: employeeError,
        },
        { status: 404 }
      );
    }

    // Create conversation
    const { data, error } = await supabaseAdmin
      .from("conversations")
      .insert({
        employee_id: employeeId,
        title: "New Conversation",
      })
      .select()
      .single();

    console.log("Conversation:", data);
    console.log("Conversation Error:", error);

    if (error) {
      throw error;
    }

    return NextResponse.json(data);
  } catch (err: any) {
    console.error("========== CONVERSATION API ERROR ==========");
    console.error(err);

    return NextResponse.json(
      {
        error: err.message ?? "Unknown error",
        code: err.code ?? null,
        details: err.details ?? null,
        hint: err.hint ?? null,
      },
      { status: 500 }
    );
  }
}