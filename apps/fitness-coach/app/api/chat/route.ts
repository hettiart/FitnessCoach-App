import { NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  const { message, sessionId, goal } = await req.json()

  if (!message || !sessionId) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
  }

  const webhookUrl = process.env.WEBHOOK_URL
  if (!webhookUrl) {
    return NextResponse.json({ error: "Webhook URL not configured" }, { status: 500 })
  }

  const upstream = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, sessionId, goal }),
  })

  if (!upstream.ok) {
    return NextResponse.json({ error: "Upstream error" }, { status: 502 })
  }

  const data = await upstream.json()
  return NextResponse.json(data)
}
