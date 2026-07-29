import Stripe from "stripe";
const stripe: Stripe = require('stripe')(process.env.STRIPE_PRIVATE_KEY);

//put here all your payment services

export const paymentHandler = async (req: any, res: any) => {
    try {
        const amountInCents = Number(req.body.amountInCents);
        if (!Number.isInteger(amountInCents) || amountInCents < 50) {
            return res.status(400).json({ message: "Enter an amount of at least $0.50." });
        }

        const session: any = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            mode: 'payment',
            line_items: [{
                price_data: {
                    currency: 'usd',
                    product_data: { name: 'Payment' },
                    unit_amount: amountInCents
                },
                quantity: 1
            }],
            success_url: `${process.env.CLIENT_URL}/success.html`,
            cancel_url: `${process.env.CLIENT_URL}/cancel.html`
        })
        res.json({ url: session.url });
    } catch (err: any) {
        res.status(500).json({ message: "Something went wrong: " + err.message })
    }
}
