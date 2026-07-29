import Link from "next/link";

export default function CancelPage() {
  return <main className="result-page"><section className="result-card"><span className="result-icon cancel">×</span><p>PAYMENT CANCELLED</p><h1>No payment taken.</h1><div>Your order has not been charged. You can return and try again whenever you’re ready.</div><Link href="/">Return to payment</Link></section></main>;
}
