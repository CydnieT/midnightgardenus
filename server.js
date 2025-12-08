// ===============================
// MIDNIGHT GARDEN BACKEND (Single File)
// ===============================

const STRIPE_SECRET_KEY = "sk_test_51SZ0OFGX9sr6VXMU10zDbCMpmfQ0WGSrMPNjVB7B6GzGwnsL5l11Ep2Lj7gQ7elMphCit1yZ7fGX7F6qZrKd4MzR00WqFzMTVB";
const FRONTEND_URL = "https://themidnightgarden-debug.github.io/MIDNIGHTGARDEN/";

import express from "express";
import cors from "cors";
import Stripe from "stripe";

const stripe = new Stripe(STRIPE_SECRET_KEY);
const app = express();

app.use(cors({ origin: FRONTEND_URL }));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "ok", message: "Midnight Garden backend running." });
});

app.post("/create-checkout-session", async (req, res) => {
  try {
    const { quantity = 1, mode = "payment" } = req.body || {};

    const session = await stripe.checkout.sessions.create({
      mode,
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: "Midnight Garden Empire Bundle",
              description: "Digital planners, rituals, and tools."
            },
            unit_amount: 4900
          },
          quantity
        }
      ],
      success_url: `${FRONTEND_URL}/success.html?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${FRONTEND_URL}/cancel.html`
    });

    res.json({ url: session.url });
  } catch (err) {
    console.error("Checkout error:", err);
    res.status(500).json({ error: "Stripe session failed." });
  }
});

const PORT = process.env.PORT || 4242;
app.listen(PORT, () => {
  console.log(`🌙 Backend live at http://localhost:${PORT}`);
});
