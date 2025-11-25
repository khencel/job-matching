
import "./globals.css"
import Navbar from "./components/navbar"

export const metadata = {
  title: 'Job Search',
  description: 'Layout for pages that do not require authentication',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="pt-25">
        <Navbar />
        {children}
      </body>
    </html>
  )
}