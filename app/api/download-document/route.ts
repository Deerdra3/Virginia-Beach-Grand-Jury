import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const type = searchParams.get("type") || "pdf"
  const page = searchParams.get("page")

  // Handle single page downloads
  if (page && type === "page") {
    const pageImages: Record<string, string> = {
      "1": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1-vWsllMsyV5vIDDaWEksd8v0yCccTYo.png",
      "2": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2-ie8LAQpmmrTp1vRamIXHPUnTEwQFb4.png",
      "3": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3-4cGDhlvUZe2sKGGhhvtnb2WkaE7Ujq.png",
      "4": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4-ry6q9RMUFARMBpeCZXmHuDYezZoPLv.png",
      "5": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5-Jkz8hZzTBHU6jmcaoDcwVK8L2E7y07.png",
    }

    const imageUrl = pageImages[page]
    if (!imageUrl) {
      return NextResponse.json({ error: "Invalid page number" }, { status: 400 })
    }

    try {
      const response = await fetch(imageUrl, {
        headers: {
          "User-Agent": "Mozilla/5.0 (compatible; DocumentDownloader/1.0)",
        },
      })

      if (!response.ok) {
        throw new Error(`Failed to fetch image: ${response.status}`)
      }

      const imageBuffer = await response.arrayBuffer()

      return new NextResponse(imageBuffer, {
        headers: {
          "Content-Type": "image/png",
          "Content-Disposition": `attachment; filename="gloucester-demand-documents-page-${page}.png"`,
          "Content-Length": imageBuffer.byteLength.toString(),
          "Cache-Control": "no-cache",
        },
      })
    } catch (error) {
      console.error("Error fetching image:", error)
      return NextResponse.json({ error: "Failed to fetch image" }, { status: 500 })
    }
  }

  // Handle PDF download - Replace with your actual PDF blob URL
  const pdfUrl = "https://1cujqx3vw5mumrg9.public.blob.vercel-storage.com/gloucester-demand-documents.pdf"

  try {
    const response = await fetch(pdfUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; DocumentDownloader/1.0)",
      },
    })

    if (!response.ok) {
      throw new Error(`Failed to fetch PDF: ${response.status}`)
    }

    const pdfBuffer = await response.arrayBuffer()

    return new NextResponse(pdfBuffer, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="gloucester-demand-documents.pdf"`,
        "Content-Length": pdfBuffer.byteLength.toString(),
        "Cache-Control": "no-cache",
      },
    })
  } catch (error) {
    console.error("Error fetching PDF:", error)
    return NextResponse.json({ error: "Failed to fetch PDF" }, { status: 500 })
  }
}
