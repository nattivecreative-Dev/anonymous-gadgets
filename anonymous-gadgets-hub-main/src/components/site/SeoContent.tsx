import { brands } from "@/data/catalog";

const faqs = [
  {
    q: "Are all gadgets sold by Anonymous Gadgets original?",
    a: "Yes. Every smartphone, laptop, console and accessory is sourced from authorised distributors and ships sealed with its IMEI or serial number recorded against your order, plus a valid warranty card.",
  },
  {
    q: "How long does delivery take in Nigeria?",
    a: "Lagos, Abuja and Port Harcourt orders are typically delivered same day or next day. Other states take two to four working days. Orders above ₦150,000 ship free nationwide.",
  },
  {
    q: "Which payment methods are accepted?",
    a: "Paystack and Flutterwave cover cards, bank transfer, USSD and mobile money. Direct bank transfer is available at checkout, and pay-on-delivery applies in selected cities.",
  },
  {
    q: "Can I return a gadget if I change my mind?",
    a: "Sealed items can be returned within seven days of delivery. Faulty units are covered by the manufacturer warranty, and we handle the claim on your behalf.",
  },
  {
    q: "Do you offer warranty on laptops and consoles?",
    a: "Laptops carry a twelve-month warranty, consoles twelve months, and accessories between three and twelve months depending on the brand.",
  },
];

const sections = [
  {
    id: "smartphones",
    title: "Smartphones",
    body: "Anonymous Gadgets stocks the full smartphone spectrum, from entry-level daily drivers to flagship camera systems. Android phones from Samsung, Google, Xiaomi, TECNO and Infinix dominate the Nigerian market because they balance battery life, storage and price, while iPhones remain the benchmark for resale value and long-term software support. When choosing a phone, weigh four things: chipset generation, RAM, battery capacity and update policy. A modern mid-range chip with 8GB of RAM will feel faster three years from now than a two-generation-old flagship with 12GB.",
    subs: [
      {
        title: "Android Phones",
        body: "Android gives you the widest choice of screen sizes, charging speeds and price points. Look for 120Hz AMOLED panels, at least 5,000mAh batteries and 45W or faster charging in the mid-range tier.",
      },
      {
        title: "iPhones",
        body: "iPhone models hold value longer than any other line and receive five or more years of iOS updates. The Pro models add telephoto cameras, ProMotion displays and ProRes video for creators.",
      },
      {
        title: "Gaming Phones",
        body: "Gaming handsets add vapour-chamber cooling, shoulder triggers and high touch-sampling rates. If you play competitive shooters, prioritise sustained frame rates over peak benchmark scores.",
      },
      {
        title: "Budget & Flagship",
        body: "Budget phones under ₦300,000 now include 90Hz screens and 50MP sensors. Flagships justify their premium through computational photography, satellite features and multi-year update commitments.",
      },
      {
        title: "Foldable Phones",
        body: "Book-style foldables replace a small tablet, while flip-style models fit a pocket. Check hinge durability ratings and IP certification before buying.",
      },
    ],
  },
  {
    id: "laptops",
    title: "Laptops & Tablets",
    body: "The right laptop depends on thermal headroom rather than raw specification sheets. Gaming laptops from ASUS, MSI, Lenovo Legion and Razer pair discrete RTX graphics with aggressive cooling, so they sustain high clocks under load. Business machines from Dell, HP and Lenovo ThinkPad focus on keyboard quality, port selection and manageability. Student laptops should prioritise battery life, weight and a comfortable 1080p or higher display. Creators need colour-accurate panels, fast NVMe storage and at least 16GB of RAM, ideally 32GB for 4K timelines.",
    subs: [
      { title: "Gaming Laptops", body: "Target 16GB RAM, an RTX 4060 or better, and a 144Hz or faster panel. Check whether the GPU has a MUX switch for extra frames." },
      { title: "Student Laptops", body: "Eight to sixteen gigabytes of RAM, an SSD and eight hours of real battery life matter more than the processor tier." },
      { title: "Business Laptops", body: "Look for spill-resistant keyboards, fingerprint or IR login, and vPro or equivalent management for company fleets." },
      { title: "Tablets", body: "Tablets bridge reading, sketching and light productivity. Pair with a stylus for note-taking and a keyboard folio for documents." },
      { title: "Monitors", body: "Pair laptops with a 27-inch QHD panel for office work, or a 1440p 165Hz display for gaming. Creators should look for 99% sRGB or better." },
    ],
  },
  {
    id: "audio-wearables",
    title: "Audio, Wearables & Gaming",
    body: "Audio and wearables are where small upgrades change daily life the most. Active noise-cancelling earbuds transform commutes, over-ear headphones from Sony, Bose and Beats deliver longer listening comfort, and Bluetooth speakers from JBL cover outdoor use with IP-rated housings. Smart watches track workouts, sleep and heart rhythm while mirroring notifications. On the gaming side, PlayStation, Xbox and Nintendo consoles each have distinct libraries, and PC gamers should budget for a monitor, mechanical keyboard and low-latency mouse alongside the tower.",
    subs: [
      { title: "Earbuds & Headphones", body: "Check codec support, ANC depth and case battery. Multipoint pairing lets one pair serve both phone and laptop." },
      { title: "Bluetooth Speakers", body: "For outdoor use choose IP67 protection, twelve or more hours of playback and USB-C charging." },
      { title: "Smart Watches", body: "Match the watch to your phone platform first, then compare GPS accuracy, battery days and health sensors." },
      { title: "Gaming Consoles", body: "Consoles offer fixed performance targets and optimised titles. Add an extra controller and expandable SSD storage early." },
      { title: "Mechanical Keyboards & Mice", body: "Hot-swappable switches let you change feel without soldering. Wireless mice with 1,000Hz polling now match wired latency." },
    ],
  },
  {
    id: "accessories",
    title: "Accessories, Smart Home & Networking",
    body: "Accessories protect the investment you just made. A quality case and tempered-glass screen protector prevent the most common repair bills, while GaN chargers from Anker and UGREEN cut travel weight. Power banks matter in areas with unstable supply: choose 20,000mAh with Power Delivery to charge a laptop. USB-C hubs and docks restore ports to thin laptops, and certified cables prevent slow charging and data errors. Smart home devices add lighting, cameras and sensors, while mesh Wi-Fi routers and access points fix dead zones better than a single high-power router.",
    subs: [
      { title: "Chargers & Power Banks", body: "Match wattage to device: 30W for phones, 65W for ultrabooks, 100W+ for gaming laptops." },
      { title: "Cases & Screen Protectors", body: "Look for MIL-STD drop ratings and raised camera lips. Replace protectors after any spider crack." },
      { title: "USB-C Hubs, Cables & Adapters", body: "Verify the standard printed on the cable — USB4 or Thunderbolt for displays, 240W EPR for high-power charging." },
      { title: "Smart Home Devices", body: "Start with a hub-compatible standard so bulbs, plugs and sensors from different brands stay interoperable." },
      { title: "Networking Equipment", body: "Wi-Fi 6E and Wi-Fi 7 mesh systems handle dozens of devices; wire backhaul where possible for stability." },
      { title: "Cameras, Drones & Streaming", body: "Creators should budget for a lens, ND filter, capture card and key light alongside the body itself." },
    ],
  },
  {
    id: "guides",
    title: "Buying Guides, Comparisons & Trends",
    body: "Technology moves fastest where AI now runs on-device: phones summarise calls, laptops transcribe meetings offline, and wearables detect health anomalies without a cloud round trip. That shift favours devices with dedicated neural engines and more RAM. When comparing two gadgets, ignore marketing names and compare five measurable things: chipset generation, memory, storage type, display specification and update commitment. Then check total cost of ownership — warranty length, spare-part availability and resale value in Nigeria often matter more than a ₦50,000 price difference at purchase.",
    subs: [
      { title: "How to compare gadgets", body: "Build a short table of the five specifications that affect your workload, then read two independent long-term reviews before deciding." },
      { title: "Office & AI gadgets", body: "Docking stations, ergonomic peripherals, noise-cancelling headsets and AI note-takers pay back quickly in hybrid work." },
      { title: "Buying safely", body: "Confirm serial numbers, insist on receipts, and register the warranty in your own name on the day of delivery." },
    ],
  },
];

export function SeoContent() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <section className="mt-16 border-t border-border bg-secondary/40" aria-labelledby="seo-heading">
      <div className="mx-auto max-w-5xl px-4 py-14">
        <h2 id="seo-heading" className="text-2xl font-bold sm:text-4xl">
          Anonymous Gadgets — Nigeria's Premium Technology Marketplace
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Anonymous Gadgets is an online electronics marketplace built for people who care about
          getting the right device the first time. We stock smartphones, laptops, tablets, gaming
          consoles, audio gear, wearables, smart home kit and networking equipment from the world's
          leading manufacturers, and we back every order with verified warranty, transparent pricing
          and nationwide delivery. Below is a practical guide to every category we sell — what to
          look for, what to avoid, and how to match a gadget to the way you actually use it.
        </p>

        {sections.map((section) => (
          <div key={section.id} id={section.id} className="mt-10 scroll-mt-24">
            <h3 className="text-lg font-bold sm:text-2xl">{section.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{section.body}</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {section.subs.map((sub) => (
                <div key={sub.title} className="rounded-2xl border border-border bg-card p-4">
                  <h4 className="text-sm font-semibold">{sub.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{sub.body}</p>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="mt-10">
          <h3 className="text-lg font-bold sm:text-2xl">Official brand resources</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Specifications change between regional variants. Confirm details on each manufacturer's
            official site before buying:
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            {brands.map((brand) => (
              <li key={brand.name}>
                <a
                  href={brand.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
                >
                  {brand.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10">
          <h3 className="text-lg font-bold sm:text-2xl">Frequently Asked Questions</h3>
          <dl className="mt-4 space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="rounded-2xl border border-border bg-card p-4">
                <dt className="text-sm font-semibold">{faq.q}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{faq.a}</dd>
              </div>
            ))}
          </dl>
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </div>
    </section>
  );
}