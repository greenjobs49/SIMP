export const TRAINING_DEFAULTS = {
  "solar-installation-training": {
    startDate: "21st March, 2027", price: "42,000", onlinePrice: "32,000", recordedPrice: "28,000",
    duration: "40 Live + 5 Practical Sessions", timings: "6:30pm to 8:30pm",
    offerText: "Get 10% Off with Early Booking",
    bookingUrl: "https://pay.solarismypassion.com/checkout/product/186e8ebf-d0d5-475b-b549-612200c921a9?template=1",
  },
  "mw-solar-training": {
    startDate: "16th December, 2026", price: "₹45,000 + 18% GST", duration: "7 Weeks", recordedSessions: "1 Year Free",
    offerText: "Winter Offer get 11% OFF! 💰 Pay just ₹40,000 + GST instead of ₹53,100 — Limited seats. Don’t miss this opportunity to level up!",
    bookingUrl: "https://pay.solarismypassion.com/checkout/product/2e136134-a15c-4fbd-b89a-7cd75086ffea?template=8",
  },
  "bess-training": {
    startDate: "15 January, 2027", price: "₹10,000 + 18% GST", duration: "2 Weeks", timings: "6:30 PM to 8:30 PM",
    bookingUrl: "https://pay.solarismypassion.com/checkout/product/db8aaeaa-1d54-4702-98e0-3e44bf9eea3e?template=1",
  },
  "practical-solar-training": {
    startDate: "5th to 9th April 2027", price: "₹15000 + 18% GST", duration: "5 Days", location: "Pune",
    bookingUrl: "https://pay.solarismypassion.com/checkout/product/d79fc15d-c9bc-44dc-a9d2-772e56f894a1?template=1",
  },
};

// Saved values replace the defaults; empty ones are ignored
export const mergeTraining = (slug, saved) => ({
  ...TRAINING_DEFAULTS[slug],
  ...Object.fromEntries(Object.entries(saved || {}).filter(([, v]) => String(v ?? "").trim())),
});
