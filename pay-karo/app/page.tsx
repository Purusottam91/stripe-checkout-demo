"use client";

import { useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:3000";
const money = (cents: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);

export default function Home() {
  const [amount, setAmount] = useState("");
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState("");

  const amountInCents = Math.round(parseFloat(amount || "0") * 100);
  const isValid = amountInCents >= 50;

  async function payNow() {
    if (!isValid) return;
    setPaying(true);
    setError("");
    try {
      const response = await fetch(`${API_URL}/todopay/create-payment-intent`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amountInCents }),
      });
      const result = await response.json();
      if (!response.ok || !result.url) throw new Error(result.message || "Could not open checkout.");
      window.location.assign(result.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not open checkout.");
      setPaying(false);
    }
  }

  return (
    <main className="payment-page">
      <section className="payment-card">
        <div className="payment-header">
          <a href="#" className="logo">Pay<span>karo</span></a>
          <span className="secure">🔒 Secure checkout</span>
        </div>
        <div className="content">
          <div className="intro">
            <p>COMPLETE YOUR ORDER</p>
            <h1>Simple, secure payment.</h1>
            <span>Powered by Stripe</span>
          </div>

          <label className="field-label" htmlFor="amount">ENTER AMOUNT</label>
          <div className="amount-input-wrapper">
            <span className="currency-prefix">$</span>
            <input
              id="amount"
              type="number"
              min="0.50"
              step="0.01"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          <div className="summary">
            <span>Order total</span>
            <strong>{money(amountInCents)}</strong>
          </div>

          {error && <p className="error-message">{error}</p>}

          <button className="pay-button" onClick={payNow} disabled={paying || !isValid}>
            {paying ? "Opening secure checkout…" : <>Pay {money(amountInCents)} <span>→</span></>}
          </button>

          <p className="fine-print">Enter at least $0.50. You’ll be redirected to Stripe to securely complete your payment.</p>
        </div>
      </section>
    </main>
  );
}
