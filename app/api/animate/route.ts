import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY!,
});

export async function POST(req: NextRequest) {
  try {
    const { code, language, input } = await req.json();

    const prompt = `
You are a code execution visualizer.

Return ONLY valid JSON.

No markdown.
No explanation outside JSON.

Format:

{
  "title": "Code Visualizer",
  "summary": "Execution of given code",
  "language": "${language}",
  "steps": [
    {
      "id": "step_1",
      "lineNumber": 1,
      "description": "Execution starts",
      "variables": {},
      "arrays": [],
      "hashmaps": [],
      "highlight": [1]
    }
  ]
}

Rules:
- Create execution trace step-by-step
- Track variable updates
- Show loops properly
- Minimum 5 steps
- Use valid JSON only

Code:
${code}

Input:
${input}
`;

    const completion = await groq.chat.completions.create({
      model: "llama3-8b-8192",
      temperature: 0.2,
      messages: [{ role: "user", content: prompt }],
    });

    let raw = completion.choices[0]?.message?.content || "";

    raw = raw.replace(/```json/g, "").replace(/```/g, "").trim();

    const start = raw.indexOf("{");
    const end = raw.lastIndexOf("}");

    if (start !== -1 && end !== -1) {
      raw = raw.slice(start, end + 1);
    }

    const parsed = JSON.parse(raw);

    return NextResponse.json(parsed);
  } catch (error: any) {
    return NextResponse.json(
      {
        error: error.message || "Failed to animate code",
      },
      { status: 500 }
    );
  }
}