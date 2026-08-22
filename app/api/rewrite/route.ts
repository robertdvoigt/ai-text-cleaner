import OpenAI from "openai";

const allowedTransformations = ["Clear", "Shorter", "Professional", "Friendly"];

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const text = typeof body.text === "string" ? body.text.trim() : "";
    const transformation = body.transformation;

    if (!text) {
      return Response.json(
        { error: "Please provide some text to rewrite." },
        { status: 400 },
      );
    }

    if (!allowedTransformations.includes(transformation)) {
      return Response.json(
        { error: "Please choose a valid transformation." },
        { status: 400 },
      );
    }

    const response = await openai.responses.create({
      model: "gpt-4o-mini",
      instructions: `Rewrite the text to make it ${transformation.toLowerCase()}. Keep the same meaning. Return only the rewritten text.`,
      input: text,
    });

    return Response.json({ rewrittenText: response.output_text });
  } catch (error) {
    console.error("Rewrite API error:", error);
  
    return Response.json(
      { error: "Something went wrong while rewriting the text." },
      { status: 500 }
    );
  }
}
