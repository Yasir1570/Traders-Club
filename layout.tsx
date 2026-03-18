import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Traders Club Funding",
  description: "Get funded up to $200,000. Trade with our capital.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, background: "oklch(0.10 0.01 240)", color: "oklch(0.96 0 0)" }}>
        {children}
      </body>
    </html>
  )
}
