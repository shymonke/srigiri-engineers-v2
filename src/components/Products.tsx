const products = [
  {
    id: "scrubber",
    name: "Scrubber Dryers",
    description:
      "Walk-behind and ride-on scrubber dryers for spotless floors. Sweep, scrub and dry in a single pass with Nilfisk OneTouch\u2122 operation.",
    models: "SC250, SC500, SC3500, SC6000",
    image: "/images/SC500.webp",
    alt: "Nilfisk SC500 Scrubber Dryer",
  },
  {
    id: "sweeper",
    name: "Floor Sweepers",
    description:
      "Industrial sweepers with DustGuard\u2122 misting technology for superior dust control. Available in walk-behind and ride-on variants.",
    models: "SW750, SW5500, SR1601, ROS1300",
    image: "/images/SW5500.webp",
    alt: "Nilfisk SW5500 Floor Sweeper",
  },
  {
    id: "vacuum",
    name: "Industrial Vacuums",
    description:
      "Powerful industrial vacuum solutions from single-phase portables to three-phase heavy-duty systems. ATEX & IECEX certified.",
    models: "VHW210, VHW420, VHW440, T40W",
    image: "/images/vhw420.png",
    alt: "Nilfisk VHW420 Industrial Vacuum",
  },
  {
    id: "combination",
    name: "Combination Machines",
    description:
      "The Nilfisk CS7020 sweeps and scrubs simultaneously, halving cleaning time. Li-Ion powered with edge-to-edge cleaning capability.",
    models: "CS7020",
    image: "/images/screenshot-cs7020.png",
    alt: "Nilfisk CS7020 Combination Machine",
  },
];

const services = [
  "New Machine Sales",
  "Annual Maintenance Contracts (AMC)",
  "Breakdown Repair & Service",
  "Genuine Spare Parts Supply",
  "On-Site Demos & Cleaning Audits",
  "Operator Training",
];

export default function Products() {
  return (
    <section id="products" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-heading mb-3">
            Our Products &amp; Services
          </h2>
          <p className="text-lg text-body max-w-2xl mx-auto">
            Complete range of Nilfisk industrial cleaning machines with full
            sales, service, and spare parts support across India.
          </p>
        </div>

        {/* Product grid */}
        <div className="grid sm:grid-cols-2 gap-6 mb-14">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-surface rounded-lg border border-line overflow-hidden"
            >
              <div
                className="flex items-center justify-center p-6 bg-white"
                style={{ minHeight: 220 }}
              >
                <img
                  src={product.image}
                  alt={product.alt}
                  className="max-h-48 w-auto object-contain"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-heading mb-2">
                  {product.name}
                </h3>
                <p className="text-base text-body leading-relaxed mb-3">
                  {product.description}
                </p>
                <p className="text-sm text-muted mb-4">
                  <strong>Models:</strong> {product.models}
                </p>
                <a
                  href="#contact"
                  className="text-base font-semibold text-primary hover:text-primary-dark transition-colors"
                >
                  Enquire Now &rarr;
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Services list */}
        <div className="bg-primary-50 rounded-lg border border-line p-8">
          <h3 className="text-2xl font-bold text-heading mb-6 text-center">
            Services We Offer
          </h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {services.map((service) => (
              <div key={service} className="flex items-center gap-3">
                <svg
                  className="w-5 h-5 text-primary shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span className="text-base text-body">{service}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
