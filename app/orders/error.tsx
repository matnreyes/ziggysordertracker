'use client'

export default function OrdersError({ reset }: { error: Error, reset: () => void }) {
    return (
        <div className="empty">
            <div className="eyebrow">Couldn&apos;t load orders</div>
            <h2>Your Etsy session may have expired.</h2>
            <p className="muted">Reconnect your shop, or try again in a moment.</p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 20 }}>
                <a className="btn" href="/oauth/start">Reconnect Etsy</a>
                <button className="btn btn-ghost" onClick={() => reset()}>Try again</button>
            </div>
        </div>
    )
}
