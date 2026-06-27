
import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY!,
});

export async function POST(req: NextRequest) {
  try {
    const { problem } = await req.json();

    const chat = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "user",
          content: `
Solve this coding problem and return ONLY JSON:

{
 "title":"",
 "difficulty":"Medium",
 "explanation":"",
 "intuition":"",
 "bruteForce":{"approach":"","timeComplexity":"","spaceComplexity":""},
 "optimal":{"approach":"","timeComplexity":"","spaceComplexity":""},
 "dryRun":"step by step example",
 "visualization":{
   "type":"array",
   "steps":[
     {"description":"step 1"}
   ]
 }
}

Problem:
${problem}
`,
        },
      ],
      temperature: 0.3,
    });

    const raw = chat.choices[0].message.content || "";

    const cleaned = raw.replace(/```json/g, "").replace(/```/g, "").trim();

    const parsed = JSON.parse(cleaned);

    return NextResponse.json({
      data: parsed,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        error: error.message,
      },
      { status: 500 }
    );
  }
}