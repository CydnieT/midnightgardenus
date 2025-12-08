// ===============================
// MIDNIGHT GARDEN BACKEND (Single File)
// ===============================

const STRIPE_SECRET_KEY =
  "sk_test_51SZ0OFGX9sr6VXMU10zDbCMpmfQ0WGSrMPNjVB7B6GzGwnsL5l11Ep2Lj7gQ7elMphCit1yZ7fGX7F6qZrKd4MzR00WqFzMTVB";

// GitHub Pages origin + path
const FRONTEND_ORIGIN = "https://cydniet.github.io";
const FRONTEND_PATH = "/midnightgardenus";

import express from "express";
import cors from "cors";
import Stripe from "stripe";

const stripe = new Stripe(STRIPE_SECRET_KEY);
const app = express();

// CORS: allow the GitHub Pages origin
app.use(
  cors({
    origin: FRONTEND_ORIGIN,
  })
);

app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.json({ status: "ok", message: "Midnight Garden backend running." });
});

// Create Checkout Session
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
              description:
                "Digital planners, rituals, and tools from The Midnight Garden x Murphy Made.",
            },
            unit_amount: 4900, // $49.00
          },
          quantity,
        },
      ],
      success_url: `${FRONTEND_ORIGIN}${FRONTEND_PATH}/success.html?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${FRONTEND_ORIGIN}${FRONTEND_PATH}/cancel.html`,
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
