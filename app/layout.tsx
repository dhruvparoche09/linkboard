import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "LinkBoard",
  description: "Paid public link board",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
        {children}
      </body>
    </html>
  )
}
