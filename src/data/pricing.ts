export const pricingPackages = [
  {
    name: "Basic",
    price: "$149",
    delivery: "3–5 business days",
    popular: false,
    features: [
      "1 design concept",
      "1 revision round",
      "1 deliverable format",
      "Social or flyer-sized design",
      "Source files on request",
    ],
  },
  {
    name: "Standard",
    price: "$299",
    delivery: "5–7 business days",
    popular: true,
    features: [
      "2 design concepts",
      "2 revision rounds",
      "Multiple size exports",
      "Presentation or campaign set",
      "Brand-aligned styling",
      "Priority support",
    ],
  },
  {
    name: "Premium",
    price: "$499+",
    delivery: "7–10 business days",
    popular: false,
    features: [
      "3 design concepts",
      "Unlimited revisions*",
      "Full brand kit elements",
      "Slide deck or full campaign bundle",
      "Print + digital formats",
      "Dedicated creative direction",
    ],
  },
] as const;
