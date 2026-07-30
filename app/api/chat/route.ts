import OpenAI from "openai";
import { NextResponse } from "next/server";
import { searchKnowledge } from "@/lib/search";
import { saveMessage } from "@/lib/messages";
import { supabaseAdmin } from "@/lib/supabase-server";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { employeeId, conversationId, message } = await req.json();

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "OPENAI_API_KEY is missing." },
        { status: 500 }
      );
    }

    if (!employeeId) {
      return NextResponse.json(
        { error: "Employee ID is required." },
        { status: 400 }
      );
    }

    if (!message) {
      return NextResponse.json(
        { error: "Message is required." },
        { status: 400 }
      );
    }

    // Load AI Employee
    const { data: employee, error: employeeError } = await supabaseAdmin
      .from("ai_employees")
      .select("*")
      .eq("id", employeeId)
      .single();

    if (employeeError || !employee) {
      return NextResponse.json(
        { error: "AI employee not found." },
        { status: 404 }
      );
    }

    // Save the user's message
    if (conversationId) {
      await saveMessage(conversationId, "user", message);
    }

    // Search this employee's assigned knowledge
    const results = await searchKnowledge(employeeId, message);

    const context = results
      .map((r: any) => r.content)
      .join("\n\n");

    // Generate response
    const completion = await openai.chat.completions.create({
      model: employee.model || "gpt-4.1-mini",
      messages: [
        {
          role: "system",
          content: `
${employee.system_prompt}

You work for this business.

Always answer using the uploaded company knowledge whenever possible.

If the answer cannot be found in the uploaded documents, clearly tell the user you couldn't find it in the company's knowledge base before providing a general answer if appropriate.

=========================
COMPANY KNOWLEDGE
=========================

${context}
          `,
        },
        {
          role: "user",
          content: message,
        },
      ],
      temperature: employee.temperature ?? 0.7,
    });

    const reply = completion.choices[0].message.content ?? "";

    // Save AI reply
    if (conversationId) {
      await saveMessage(conversationId, "assistant", reply);
    }

    return NextResponse.json({
      reply,
      employee: {
        id: employee.id,
        name: employee.name,
        role: employee.role,
      },
    });
  } catch (error: any) {
    console.error("Chat Error:", error);

    return NextResponse.json(
      {
        error: error?.message || "Unknown error",
      },
      { status: 500 }
    );
  }
}