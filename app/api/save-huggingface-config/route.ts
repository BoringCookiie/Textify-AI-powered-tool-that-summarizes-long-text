import { type NextRequest, NextResponse } from "next/server"

// In a real application, you would store this in a database or secure storage
// For this demo, we'll use a simple in-memory storage
let huggingFaceConfig: { apiKey: string; modelName: string } | null = null

export async function POST(request: NextRequest) {
  try {
    const { apiKey, modelName } = await request.json()

    if (!apiKey || !modelName) {
      return NextResponse.json({ error: "Missing required parameters" }, { status: 400 })
    }

    // Store the configuration (in a real app, this would be in a database)
    huggingFaceConfig = { apiKey, modelName }

    return NextResponse.json({
      success: true,
      message: "Configuration saved successfully",
    })
  } catch (error) {
    console.error("Save config error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function GET() {
  return NextResponse.json({
    configured: !!huggingFaceConfig,
    modelName: huggingFaceConfig?.modelName || null,
  })
}
