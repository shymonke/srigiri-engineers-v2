import { lazy, Suspense } from "react";

const MachineViewer = lazy(() => import("./MachineViewer"));

export default function Hero() {
  return (
    <section id="hero" className="pt-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <span className="inline-block text-sm font-semibold text-primary bg-primary-light px-4 py-1.5 rounded-full mb-5">
              Authorized Nilfisk Dealer
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-heading leading-tight mb-5">
              Authorized Nilfisk Dealers &amp; Service Providers
            </h1>

            <p className="text-lg text-body leading-relaxed mb-4">
              Sales, service &amp; maintenance of world-class Nilfisk industrial
              cleaning machines — scrubbers, sweepers, vacuums &amp; combination
              machines.
            </p>

            <p className="text-base text-muted mb-8">
              Serving Hyderabad, Telangana &amp; customers across India.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="inline-block px-6 py-3 bg-primary hover:bg-primary-dark text-white text-base font-semibold rounded-lg transition-colors"
              >
                Request a Quote
              </a>
              <a
                href="#products"
                className="inline-block px-6 py-3 border-2 border-primary text-primary hover:bg-primary hover:text-white text-base font-semibold rounded-lg transition-colors"
              >
                View Products
              </a>
            </div>
          </div>

          {/* 3D Model */}
          <div className="bg-surface rounded-xl border border-line overflow-hidden">
            <Suspense
              fallback={
                <div
                  className="flex items-center justify-center bg-surface"
                  style={{ height: 480 }}
                >
                  <div className="text-center">
                    <div className="w-10 h-10 mx-auto mb-3 border-3 border-primary border-t-transparent rounded-full animate-spin" />
                    <p className="text-sm text-muted">Loading 3D Model…</p>
                  </div>
                </div>
              }
            >
              <MachineViewer />
            </Suspense>
            <div className="px-5 py-3 border-t border-line bg-white flex items-center justify-between">
              <div>
                <div className="text-sm text-muted">Interactive 3D View</div>
                <div className="text-lg font-bold text-heading">
                  Nilfisk Industrial Machine
                </div>
              </div>
              <span className="text-xs font-semibold text-primary bg-primary-light px-3 py-1.5 rounded-lg">
                Drag to Rotate
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
