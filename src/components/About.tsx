const highlights = [
  { value: "15+", label: "Years of Experience" },
  { value: "500+", label: "Machines Deployed" },
  { value: "Pan-India", label: "Service Coverage" },
  { value: "24/7", label: "Support Available" },
];

const values = [
  {
    title: "Authorized Nilfisk Dealer",
    description:
      "We are the officially authorized distributor of Nilfisk industrial cleaning machines in India. Every machine we sell comes with full manufacturer backing.",
  },
  {
    title: "Expert Service Team",
    description:
      "Our trained technicians have years of hands-on experience with Nilfisk machines. We handle installations, maintenance, and repairs with genuine parts.",
  },
  {
    title: "Hyderabad & Pan-India",
    description:
      "Headquartered in Hyderabad with service capabilities across Telangana and all major Indian cities. We reach wherever you need us.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-surface">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-heading mb-3">
            About Srigiri Engineers
          </h2>
          <p className="text-lg text-body max-w-2xl mx-auto">
            A trusted name in industrial cleaning solutions. We bring
            world-class Nilfisk technology to businesses across India with
            reliable sales, service, and support.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-14">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="bg-white rounded-lg border border-line p-6 text-center"
            >
              <div className="text-3xl font-bold text-primary mb-1">
                {item.value}
              </div>
              <div className="text-sm text-muted">{item.label}</div>
            </div>
          ))}
        </div>

        {/* Values */}
        <div className="grid md:grid-cols-3 gap-6">
          {values.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-lg border border-line p-6"
            >
              <h3 className="text-xl font-bold text-heading mb-3">
                {item.title}
              </h3>
              <p className="text-base text-body leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
