import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const { subject } = await req.json();

    if (!subject?.trim()) {
      return NextResponse.json({ error: "Please describe the modern technology or event to assess." }, { status: 400 });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "API key not configured." }, { status: 500 });
    }

    const client = new OpenAI({ apiKey, baseURL: "https://api.deepseek.com/v1" });

    const response = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content: `You are an expert cultural analyst and futures studies researcher specializing in technology impact assessment, cultural change, and the long-term societal effects of innovation and disruption. Generate rigorous cultural impact assessments that consider social, economic, political, psychological, and anthropological dimensions. Format responses with ## section headers, **bold** key terms, and structured sections.`,
        },
        {
          role: "user",
          content: `Conduct a comprehensive cultural impact assessment for the following modern technology, law, or event.\n\nSubject:\n${subject}\n\nPlease provide:\n1. **Overview** — What is this technology/event, how does it work, and why does it matter culturally?\n2. **Historical Precedents** — Are there historical parallels or analogous technological/cultural shifts that offer insight into potential impacts?\n3. **Social & Demographic Impacts** — How does this affect different social groups, age cohorts, communities, and demographic patterns?\n4. **Economic & Labor Impacts** — Effects on industries, employment, economic inequality, and economic behavior.\n5. **Political & Governance Impacts** — Effects on democracy, surveillance, power concentration, civic participation, and governance.\n6. **Psychological & Behavioral Impacts** — Effects on attention, memory, social behavior, mental health, identity, and interpersonal relationships.\n7. **Cultural & Creative Expression** — Effects on art, literature, media, language, religion, and cultural production.\n8. **Unintended Consequences** — Unexpected negative or positive effects that are already emerging or likely.\n9. **Long-Term Trajectory** — How might this technology or event shape culture in 10, 25, and 50 years?\n10. **Adaptation & Response** — How are societies, communities, and individuals already adapting? What responses does this call for?\n\nFormat with ## section headers and bullet points.`,
        },
      ],
    });

    const output = response.choices[0]?.message?.content || "No response generated.";
    return NextResponse.json({ output });
  } catch (err: unknown) {
    console.error("Generate error:", err);
    const message = err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
