import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const { skin_type, procedure, goal } = body

    if (!skin_type || !procedure || !goal) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Simple recommendation logic based on inputs
    const recommendations: Record<string, string[]> = {
      "Khô_Laser_Phục hồi": ["medigen", "sensitive-sunscreen"],
      "Dầu_Peel_Làm dịu": ["m-factor", "g-clean"],
      "Nhạy cảm_Lăn kim_Phục hồi": ["medigen", "bio-sun-care"],
      default: ["medigen", "m-factor", "sensitive-sunscreen"],
    }

    const key = `${skin_type}_${procedure}_${goal}`
    const recommendedSlugs = recommendations[key] || recommendations.default

    return NextResponse.json(
      {
        success: true,
        recommendations: recommendedSlugs,
        message: "Product recommendations based on your profile",
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("Error processing recommendation:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
