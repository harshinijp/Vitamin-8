import Link from 'next/link'

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav style={{ padding: '16px', borderBottom: '1px solid #ccc', display: 'flex', gap: '20px' }}>
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/login">Login</Link>
        </nav>
        {children}
      </body>
    </html>
  )
}