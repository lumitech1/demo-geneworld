import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const { spa_name, contact_name, phone, email, city } = body

    if (!spa_name || !contact_name || !phone || !email || !city) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    console.log("Partner inquiry received:", body)

    return NextResponse.json(
      {
        success: true,
        message: "Partner inquiry received. Our team will contact you soon.",
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("Error processing partner inquiry:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
