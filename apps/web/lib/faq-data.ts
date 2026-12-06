export interface FaqItem {
  q: string;
  a: string;
}

export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    q: "What is Bitgard Technologies and what software does it build?",
    a: "Bitgard Technologies is a commercial software engineering company based in Sri Lanka building offline-resilient desktop and cloud SaaS platforms for global businesses: Vigil Tour Management & Fleet OS (for tour operators, vehicle hire billing, and live GPS telematics), Bitgard POS + Inventory (for retail and restaurants), and Bitgard HRM (a separate payroll and attendance platform).",
  },
  {
    q: "Do you offer a free trial or demo version?",
    a: "No. Bitgard provides commercial, enterprise grade software with dedicated local infrastructure, instant cryptographic license provisioning, and guaranteed uptime. You can subscribe month to month with no long term lock in and cancel at any time.",
  },
  {
    q: "Can the software work completely offline?",
    a: "Yes. Both Vigil and Bitgard POS are engineered as native desktop applications with local SQLite database storage. You can continue billing, scanning items, and registering driver duties even during complete internet blackouts. All data synchronizes seamlessly when connectivity resumes.",
  },
  {
    q: "What hardware does Bitgard POS support?",
    a: "Bitgard POS works with standard USB and network thermal receipt printers (ESC/POS), barcode scanners, cash drawers, customer displays, and touchscreen Windows terminals.",
  },
  {
    q: "How is licensing activated after purchase?",
    a: "Upon completing subscription checkout via our secure payment gateway, your unique software license key is generated immediately and sent via email alongside direct desktop installer download links.",
  },
  {
    q: "Can I manage multiple stores or fleet hubs?",
    a: "Yes. Our Business and Enterprise tiers support multi location inventory transfers, centralized financial analytics, and distributed fleet dispatch across multiple branch depots.",
  },
  {
    q: "What are the computer system requirements?",
    a: "Our desktop applications are lightweight and run smoothly on modern 64 bit Windows (Windows 10 or 11), macOS, or Linux computers with a minimum of 4 GB RAM.",
  },
  {
    q: "How do I manage or cancel my subscription?",
    a: "You have access to a self service customer billing portal where you can upgrade, downgrade, or cancel your active subscription at any time with zero termination fees or penalties.",
  },
  {
    q: "Do you provide technical support and software updates?",
    a: "Yes. All active subscriptions include regular software updates, security patches, new feature additions, and direct priority technical support.",
  },
];

export const PRICING_FAQS: FaqItem[] = [
  {
    q: "Can I switch plans later?",
    a: "Absolutely. You can upgrade or downgrade your plan at any time. Prorated charges will be applied automatically.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept all major credit cards (Visa, MasterCard, Amex), PayPal, and wire transfers for annual Enterprise plans.",
  },
  {
    q: "Is there a setup fee?",
    a: "No, there are no hidden setup fees for our Starter and Professional plans. Enterprise plans may include a one-time onboarding fee depending on complexity.",
  },
  {
    q: "Do you offer discounts for non-profits?",
    a: "Yes, we offer a 30% discount for registered non-profit organizations. Please contact our sales team with your documentation.",
  },
];

export const VIGIL_FAQS: FaqItem[] = [
  {
    q: "What is Vigil Tour Management & Fleet OS?",
    a: "Vigil by Bitgard is a commercial tour operations, rental fleet billing, itinerary management, and live GPS telematics suite designed for travel agencies, chauffeur fleets, and multi-branch vehicle rental operators in Sri Lanka and worldwide.",
  },
  {
    q: "Is Vigil an HRM or HR payroll system?",
    a: "No. Vigil is strictly a Tour Management, Vehicle Hire Billing, Day-by-Day Itinerary, and Live GPS Fleet Telematics platform—not a Human Resource Management (HRM) or employee payroll system. Bitgard's separate human-resource software is Bitgard HRM.",
  },
  {
    q: "How does Vigil vehicle pricing and extra-vehicle billing work?",
    a: "Starter ($21/mo) includes up to 10 vehicles (+$2.10/extra vehicle), Professional ($45/mo) includes up to 25 vehicles (+$1.80/extra vehicle), and Enterprise ($117/mo) includes up to 75 vehicles (+$1.56/extra vehicle). Annual billing includes 2 months free.",
  },
  {
    q: "Does Vigil work offline and sync with driver mobile apps?",
    a: "Yes. Vigil runs as a Windows desktop suite backed by local storage with cloud sync to the Vigil Web Portal and driver mobile telemetry for real-time GPS tracking and trip updates.",
  },
  {
    q: "How fast is Vigil activated after checkout?",
    a: "Immediately upon payment verification, Bitgard generates your cryptographic license key, provisions your tenant workspace, and provides Windows (.exe and .msi) installer downloads plus instant setup access.",
  },
];
