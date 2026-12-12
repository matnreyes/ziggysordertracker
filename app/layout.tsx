import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
    title: "Ziggy's Order Tracker",
    description: "What to make next for open Etsy orders",
}

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800&display=swap" />
            </head>
            <body>
                <div className="shell">
                    <header className="topbar">
                        <a href="/" className="brand">
                            <span className="brand-mark">Z</span>
                            <span className="brand-name">Ziggy&apos;s <span>order tracker</span></span>
                        </a>
                        <nav className="nav">
                            <a href="/orders">Open orders</a>
                            <a href="https://www.etsy.com/your/orders/sold" target="_blank" rel="noreferrer">Etsy ↗</a>
                        </nav>
                    </header>
                    <main>{children}</main>
                </div>
            </body>
        </html>
    )
}
