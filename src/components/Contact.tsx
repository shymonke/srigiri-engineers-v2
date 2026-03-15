import { useForm } from "react-hook-form";
import { useState } from "react";

interface FormData {
  name: string;
  companyName: string;
  phone: string;
  email: string;
  city: string;
  product: string;
  message: string;
}

const WHATSAPP_NUMBER = "916366939462";
const WHATSAPP_MSG = encodeURIComponent(
  "Hello Srigiri Engineers, I would like to inquire about Nilfisk cleaning machines."
);

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>();

  const onSubmit = async (_data: FormData) => {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  const fieldClass =
    "w-full px-4 py-3 bg-white border border-line rounded-lg text-base text-heading placeholder:text-muted focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition";
  const errorClass = "text-sm text-red-600 mt-1";
  const labelClass = "block text-base font-semibold text-heading mb-1.5";

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-heading mb-3">
            Get in Touch
          </h2>
          <p className="text-lg text-body max-w-2xl mx-auto">
            Tell us your cleaning requirements and we'll recommend the right
            Nilfisk solution for your facility.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 max-w-5xl mx-auto">
          {/* Left: Contact details */}
          <div className="lg:col-span-2 space-y-5">
            <div className="bg-surface rounded-lg border border-line p-6">
              <h3 className="text-xl font-bold text-heading mb-5">
                Srigiri Engineers
              </h3>

              <div className="space-y-4">
                {/* Address */}
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary-light flex items-center justify-center text-primary shrink-0">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-muted uppercase tracking-wide mb-0.5">
                      Address
                    </div>
                    <div className="text-base text-body leading-relaxed">
                      No. 10, Samrudhi Complex, 3rd Floor,
                      <br />
                      1st Main, Chikamaranhalli,
                      <br />
                      New Bel Road, Bangalore - 560094
                    </div>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary-light flex items-center justify-center text-primary shrink-0">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-muted uppercase tracking-wide mb-0.5">
                      Phone
                    </div>
                    <a
                      href="tel:+916366939462"
                      className="text-base text-body hover:text-primary transition-colors"
                    >
                      +91 63669 39462
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary-light flex items-center justify-center text-primary shrink-0">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-muted uppercase tracking-wide mb-0.5">
                      Email
                    </div>
                    <a
                      href="mailto:info@srigiriengineers.com"
                      className="text-base text-body hover:text-primary transition-colors"
                    >
                      info@srigiriengineers.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full px-6 py-4 bg-whatsapp hover:bg-whatsapp/90 text-white text-lg font-bold rounded-lg transition-colors"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat on WhatsApp
            </a>

            {/* Authorized badge */}
            <div className="bg-primary rounded-lg p-5 text-white">
              <div className="text-sm text-white/70 mb-1">
                Authorized Partner
              </div>
              <div className="text-xl font-bold">Nilfisk India</div>
              <p className="text-sm text-white/80 mt-2 leading-relaxed">
                Official distribution and service partner for the complete range
                of Nilfisk industrial cleaning equipment.
              </p>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-3">
            {submitted && (
              <div className="mb-5 p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-base text-green-800 font-semibold">
                  Thank you! Your inquiry has been submitted successfully. We
                  will get back to you shortly.
                </p>
              </div>
            )}

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="bg-surface rounded-lg border border-line p-6 sm:p-8 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    {...register("name", { required: "Name is required" })}
                    className={fieldClass}
                    placeholder="Your full name"
                  />
                  {errors.name && (
                    <p className={errorClass}>{errors.name.message}</p>
                  )}
                </div>
                <div>
                  <label className={labelClass}>Company Name</label>
                  <input
                    type="text"
                    {...register("companyName")}
                    className={fieldClass}
                    placeholder="Your company"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    {...register("phone", {
                      required: "Phone number is required",
                      pattern: {
                        value: /^[+]?[\d\s-]{10,15}$/,
                        message: "Enter a valid phone number",
                      },
                    })}
                    className={fieldClass}
                    placeholder="+91 XXXXX XXXXX"
                  />
                  {errors.phone && (
                    <p className={errorClass}>{errors.phone.message}</p>
                  )}
                </div>
                <div>
                  <label className={labelClass}>
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Enter a valid email address",
                      },
                    })}
                    className={fieldClass}
                    placeholder="your@email.com"
                  />
                  {errors.email && (
                    <p className={errorClass}>{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>
                    Location / City <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    {...register("city", {
                      required: "City is required",
                    })}
                    className={fieldClass}
                    placeholder="e.g. Hyderabad"
                  />
                  {errors.city && (
                    <p className={errorClass}>{errors.city.message}</p>
                  )}
                </div>
                <div>
                  <label className={labelClass}>Product Interest</label>
                  <select
                    {...register("product")}
                    className={fieldClass + " cursor-pointer"}
                  >
                    <option value="">Select a product</option>
                    <option value="scrubber">Scrubber Dryers</option>
                    <option value="sweeper">Floor Sweepers</option>
                    <option value="vacuum">Industrial Vacuums</option>
                    <option value="combination">Combination Machines</option>
                    <option value="parts">Spare Parts</option>
                    <option value="service">Service / AMC</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={labelClass}>
                  Message / Requirements{" "}
                  <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={4}
                  {...register("message", {
                    required: "Please describe your requirements",
                  })}
                  className={fieldClass + " resize-none"}
                  placeholder="Tell us about your cleaning requirements, facility type, area size, etc."
                />
                {errors.message && (
                  <p className={errorClass}>{errors.message.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-primary hover:bg-primary-dark disabled:bg-primary/60 text-white text-lg font-semibold rounded-lg transition-colors"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Submitting…
                  </>
                ) : (
                  "Submit Inquiry"
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
