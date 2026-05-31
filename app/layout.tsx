import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TypeNovel — Gamified Typing Practice with Classic Literature',
  description: 'Improve your typing speed while reading famous novels. Track WPM, earn achievements, and compete on leaderboards.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="af194c8f-20b4-487a-aff9-889765a793fc"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
