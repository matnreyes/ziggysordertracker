export default function Home() {
  return (
    <section className="hero">
      <div className="eyebrow">Production board</div>
      <h1>Know exactly what<br />to make next.</h1>
      <p>
        Connect your Etsy shop and every paid, unshipped order gets tallied by
        product and variant, so you can batch your work instead of scrolling receipts.
      </p>
      <a className="btn" href="/oauth/start">Connect with Etsy →</a>

      <div className="steps">
        <div className="step"><b>1</b><span>Sign in with Etsy. Read-only access to your shop&apos;s receipts.</span></div>
        <div className="step"><b>2</b><span>Open orders are grouped by listing, then by variant.</span></div>
        <div className="step"><b>3</b><span>Work down the list, biggest batches first.</span></div>
      </div>
    </section>
  )
}
