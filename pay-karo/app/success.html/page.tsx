import Link from "next/link";

export default function SuccessPage() {
  return <main className="result-page"><section className="result-card"><span className="result-icon success">✓</span><p>PAYMENT COMPLETE</p><h1>Thank you!</h1><div>Your payment was received successfully.</div><Link href="/">Back to shop</Link></section></main>;
}
