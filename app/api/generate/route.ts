import { NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { subject, topics, examDate } = await req.json();

    const response = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "user",
          content: `
Create a study plan for:

Subject: ${subject}
Topics: ${topics}
Exam Date: ${examDate}

Give a day-wise study schedule.
`,
        },
      ],
    });

    return NextResponse.json({
      plan: response.choices[0].message.content,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to generate plan" },
      { status: 500 }
    );
  }
}