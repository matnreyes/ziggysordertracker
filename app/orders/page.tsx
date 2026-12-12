import { Suspense } from "react"
import getActiveOrders from '@/lib/getActiveOrders'
import orderByVariant from "@/lib/orderByVariant"

type ProductGroup = {
    title: string
    listingId: number
    total: number
    variants: { variant: string, count: number }[]
}

function groupByProduct(orders: Awaited<ReturnType<typeof getActiveOrders>>): ProductGroup[] {
    const products = new Map<string, ProductGroup>()
    for (const row of Array.from(orderByVariant(orders))) {
        const group = products.get(row.title) ?? { title: row.title, listingId: row.listingId, total: 0, variants: [] }
        group.total += row.count
        group.variants.push({ variant: row.variant, count: row.count })
        products.set(row.title, group)
    }
    const groups = Array.from(products.values())
    groups.forEach(g => g.variants.sort((a, b) => b.count - a.count))
    return groups.sort((a, b) => b.total - a.total)
}

const Orders = async () => {
    const orders = await getActiveOrders()
    const products = groupByProduct(orders)
    const variantCount = products.reduce((n, p) => n + p.variants.length, 0)

    return (
        <>
            <div className="stats">
                <div className="stat hot">
                    <div className="stat-value">{orders.length}</div>
                    <div className="stat-label">Orders to ship</div>
                </div>
                <div className="stat">
                    <div className="stat-value">{products.length}</div>
                    <div className="stat-label">Products</div>
                </div>
                <div className="stat">
                    <div className="stat-value">{variantCount}</div>
                    <div className="stat-label">Variants to make</div>
                </div>
            </div>

            {products.length === 0 ? (
                <div className="empty">
                    <div className="eyebrow">All caught up</div>
                    <h2>No open orders right now.</h2>
                    <p className="muted">New paid orders will show up here.</p>
                </div>
            ) : (
                <ul className="product-list">
                    {products.map(product => {
                        const max = product.variants[0]?.count ?? 1
                        return (
                            <li className="product" key={product.title}>
                                <div className="product-head">
                                    <div className="thumb">{product.title.trim().charAt(0).toUpperCase()}</div>
                                    <div className="product-title">
                                        <a href={`https://www.etsy.com/listing/${product.listingId}`} target="_blank" rel="noreferrer">
                                            {product.title}
                                        </a>
                                    </div>
                                    <div className="product-total">
                                        {product.total}
                                        <small>to make</small>
                                    </div>
                                </div>
                                <ul className="variants">
                                    {product.variants.map(v => (
                                        <li className="variant" key={v.variant}>
                                            <span className="variant-name">{v.variant === 'None' ? 'Standard' : v.variant}</span>
                                            <span className="bar"><i style={{ width: `${(v.count / max) * 100}%` }} /></span>
                                            <span className="count">×{v.count}</span>
                                        </li>
                                    ))}
                                </ul>
                            </li>
                        )
                    })}
                </ul>
            )}
        </>
    )
}

function OrdersSkeleton() {
    return (
        <>
            <div className="stats">
                {[0, 1, 2].map(i => <div key={i} className="skeleton" style={{ height: 88 }} />)}
            </div>
            <div className="product-list">
                {[0, 1, 2, 3].map(i => <div key={i} className="skeleton" style={{ height: 120 }} />)}
            </div>
        </>
    )
}

export default function OrderPage () {
    return (
        <div>
            <div className="page-head">
                <div>
                    <div className="eyebrow">Paid · not shipped</div>
                    <h1>What to make</h1>
                </div>
                <a className="btn btn-ghost" href="/orders">↻ Refresh</a>
            </div>
            <Suspense fallback={<OrdersSkeleton />}>
                <Orders />
            </Suspense>
        </div>
    )
}
