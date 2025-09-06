import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function generateDraft(email) {
  const prompt = `
You are a customer support assistant.
Draft a polite and professional reply to this customer email.

Customer Email:
Subject: ${email.subject}
Body: ${email.body}
`;
try{
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    max_tokens: 300,
  });

  return response.choices[0].message.content.trim();
}
catch(err){
    console.error("OpenAI API error:", err.message);
    // Optionally, return a placeholder draft so enrichment continues
    return "Draft could not be generated due to API limit. Please retry later.plz go to premium";
}

}
