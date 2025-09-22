import { type NextRequest, NextResponse } from "next/server"

// This would typically come from your database or secure storage
let huggingFaceConfig: { apiKey: string; modelName: string } | null = null

export async function POST(request: NextRequest) {
  try {
    const { text, summaryLength = "auto" } = await request.json()

    if (!text) {
      return NextResponse.json({ error: "Text is required" }, { status: 400 })
    }

    // Check if Hugging Face is configured
    if (!huggingFaceConfig) {
      return NextResponse.json({ error: "Hugging Face integration not configured" }, { status: 400 })
    }

    // Calculate max_length and min_length based on summaryLength preference
    let maxLength: number
    let minLength: number

    switch (summaryLength) {
      case "very-short":
        maxLength = 100
        minLength = 50
        break
      case "short":
        maxLength = 200
        minLength = 100
        break
      case "medium":
        maxLength = 300
        minLength = 200
        break
      case "long":
        maxLength = 500
        minLength = 300
        break
      case "very-long":
        maxLength = 800
        minLength = 500
        break
      case "auto":
      default:
        // Original logic: 10-30% of original text length
        maxLength = Math.min(Math.floor(text.length * 0.3), 500)
        minLength = Math.min(Math.floor(text.length * 0.1), 50)
        break
    }

    const response = await fetch(`https://api-inference.huggingface.co/models/${huggingFaceConfig.modelName}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${huggingFaceConfig.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        inputs: text,
        parameters: {
          max_length: maxLength,
          min_length: minLength,
          do_sample: false,
        },
      }),
    })

    if (!response.ok) {
      const errorData = await response.text()
      return NextResponse.json({ error: `Hugging Face API error: ${response.status}` }, { status: response.status })
    }

    const result = await response.json()

    // Handle different response formats
    let summary = ""
    if (Array.isArray(result) && result[0]?.summary_text) {
      summary = result[0].summary_text
    } else if (result.summary_text) {
      summary = result.summary_text
    } else if (Array.isArray(result) && result[0]?.generated_text) {
      summary = result[0].generated_text
    } else if (result.generated_text) {
      summary = result.generated_text
    } else {
      summary = "Summary generated successfully"
    }

    return NextResponse.json({
      summary,
      model: huggingFaceConfig.modelName,
      summaryLength: summaryLength,
      maxLength,
      minLength,
    })
  } catch (error) {
    console.error("Summarization error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
