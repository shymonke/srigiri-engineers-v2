export default function Footer() {
  return (
    <footer className="bg-heading text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-white text-xs font-bold">SE</span>
              </div>
              <span className="text-base font-bold">Srigiri Engineers</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Authorized Nilfisk India distributor and service provider.
              Industrial-grade cleaning solutions you can rely on.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-base font-semibold mb-3">Quick Links</h4>
            <div className="space-y-2">
              {[
                { label: "Home", href: "#hero" },
                { label: "About", href: "#about" },
                { label: "Products", href: "#products" },
                { label: "Why Us", href: "#why-us" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="block text-sm text-gray-400 hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-base font-semibold mb-3">Products</h4>
            <div className="space-y-2">
              {[
                "Scrubber Dryers",
                "Floor Sweepers",
                "Industrial Vacuums",
                "Combination Machines",
                "Spare Parts",
              ].map((p) => (
                <div key={p} className="text-sm text-gray-400">
                  {p}
                </div>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-base font-semibold mb-3">Contact</h4>
            <div className="space-y-2 text-sm text-gray-400">
              <div>
                No. 10, Samrudhi Complex, 3rd Floor,
                <br />
                New Bel Road, Bangalore - 560094
              </div>
              <a
                href="tel:+916366939462"
                className="block hover:text-white transition-colors"
              >
                +91 63669 39462
              </a>
              <a
                href="mailto:info@srigiriengineers.com"
                className="block hover:text-white transition-colors"
              >
                info@srigiriengineers.com
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-gray-700 flex flex-col sm:flex-row justify-between items-center gap-3">
          <div className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Srigiri Engineers. All rights
            reserved.
          </div>
          <div className="text-xs text-gray-500">
            Authorized Nilfisk India Partner
          </div>
        </div>
      </div>
    </footer>
  );
}
