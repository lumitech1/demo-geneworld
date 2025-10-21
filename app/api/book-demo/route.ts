import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields
    const { spa_name, contact_name, phone, email, city } = body

    if (!spa_name || !contact_name || !phone || !email || !city) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Here you would typically:
    // 1. Save to database
    // 2. Send email notification
    // 3. Integrate with CRM

    console.log("Demo booking received:", body)

    return NextResponse.json(
      {
        success: true,
        message: "Demo booking received. We will contact you soon.",
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("Error processing demo booking:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
