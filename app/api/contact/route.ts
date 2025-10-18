import { NextResponse } from "next/server"
import { connectDB } from "@/lib/mongodb"
import Contact from "@/lib/models/Contact"

export async function POST(req: Request) {
  try {
    await connectDB()

    const body = await req.json()
    const { name, email, phone, message } = body

    if (!name || !email || !message) {
      return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 })
    }

    // Save to MongoDB
    const newContact = new Contact({ name, email, phone, message })
    await newContact.save()

    return NextResponse.json({ success: true, message: "Form submitted and saved!" })
  } catch (err) {
    console.error("❌ API Error:", err)
    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 })
  }
}
