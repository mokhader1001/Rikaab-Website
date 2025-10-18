import { GoogleGenerativeAI } from "@google/generative-ai"
import { type NextRequest, NextResponse } from "next/server"

const genAI = new GoogleGenerativeAI("AIzaSyDPrTlYWMlWZP_NUAx7UXNWqx6bpetUN20")

export async function POST(request: NextRequest) {
  try {
    const { message, context } = await request.json()

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" })

    const prompt = `${context}

User message: ${message}

Please provide a helpful and relevant response.`

    const result = await model.generateContent(prompt)
    const response = await result.response
    const text = response.text()

    return NextResponse.json({ response: text })
  } catch (error) {
    console.error("Error calling Gemini API:", error)
    return NextResponse.json({ error: "Failed to generate response" }, { status: 500 })
  }
}
