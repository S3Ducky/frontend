import React from "react"
import Link from "next/link"

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-background text-foreground">
      <div className="max-w-2xl text-center p-8">
        <h1 className="text-6xl font-bold mb-4">404</h1>
        <p className="text-lg text-muted-foreground mb-6">We couldn't find the page you're looking for.</p>
        <Link href="/" className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-md">Return home</Link>
      </div>
    </main>
  )
}
