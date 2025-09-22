import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { apiKey, modelName, testText } = await request.json()

    if (!apiKey || !modelName || !testText) {
      return NextResponse.json({ error: "Missing required parameters" }, { status: 400 })
    }

    const response = await fetch(`https://api-inference.huggingface.co/models/${modelName}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        inputs: testText,
        parameters: {
          max_length: 150,
          min_length: 30,
          do_sample: false,
        },
      }),
    })

    if (!response.ok) {
      const errorData = await response.text()
      return NextResponse.json(
        { error: `Hugging Face API error: ${response.status} - ${errorData}` },
        { status: response.status },
      )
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
      summary = "Test successful, but unexpected response format"
    }

    return NextResponse.json({
      success: true,
      summary,
      model: modelName,
    })
  } catch (error) {
    console.error("Hugging Face test error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
