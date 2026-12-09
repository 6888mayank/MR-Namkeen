import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2, Building2, Phone, Mail, Sparkles, Loader2, AlertCircle } from "lucide-react";
import MagneticButton from "./MagneticButton";
import { PRODUCTS } from "../data/siteData";

const TARGET_EMAIL = "mansooralam176@gmail.com";

const CATEGORY_OPTIONS = [
  ...PRODUCTS.map((p) => p.name),
  "Multiple Categories / Contract Manufacturing",
  "Distribution & Wholesale Partnership",
];

export default function EnquirySection({ preselectedCategory = "" }) {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    category: CATEGORY_OPTIONS[0],
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    if (preselectedCategory) {
      setFormData((prev) => ({ ...prev, category: preselectedCategory }));
      setSubmitted(false);
      setSubmitError("");
    }
  }, [preselectedCategory]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Business Enquiry (${formData.category}) - ${formData.company || formData.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nCompany: ${formData.company}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nProduct Category: ${formData.category}\n\nMessage:\n${formData.message}`
    );
    return `mailto:${TARGET_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          Name: formData.name,
          "Company Name": formData.company,
          "Phone Number": formData.phone,
          Email: formData.email,
          "Product Category": formData.category,
          Message: formData.message,
          _subject: `New Business Enquiry - ${formData.company || formData.name}`,
          _replyto: formData.email,
          _template: "table",
        }),
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success === "false" || result.success === false) {
        throw new Error(result.message || "Unable to deliver enquiry right now.");
      }

      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err?.message ||
          "Could not send directly. You can send via your email app below."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="enquiry"
      className="relative overflow-hidden bg-[#191919] py-24 text-[#FFF8EC] sm:py-32"
    >
      {/* Background Cinematic Gradient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-16 h-96 w-96 rounded-full bg-[#A81717]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-[#FF7518]/20 blur-3xl"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        {/* Left: Corporate Intro & Direct Contact Placeholders */}
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
          className="flex flex-col justify-between lg:col-span-5"
        >
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#FFC928]/30 bg-[#FFC928]/10 px-4 py-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[#FFC928]" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#FFC928]">
                Business & Distribution
              </span>
            </div>

            <h2 className="font-display text-3xl font-extrabold uppercase leading-[1.06] tracking-tight text-[#FFF8EC] sm:text-5xl">
              LET&apos;S CREATE SOMETHING{" "}
              <span className="bg-gradient-to-r from-[#FFC928] via-[#FF7518] to-[#A81717] bg-clip-text text-transparent">
                DELICIOUS
              </span>{" "}
              TOGETHER!
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#FFF8EC]/75 sm:text-lg">
              Connect with MR Namkeen Production Pvt. Ltd. for manufacturing and business enquiries.
            </p>
          </div>

          <div className="mt-10 space-y-4 rounded-3xl border border-[#FFF8EC]/10 bg-[#211E1B] p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFC928]">
              Corporate Desk
            </p>

            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF7518]/15 text-[#FF7518]">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#FFF8EC]">Manufacturing Headquarters</p>
                <p className="text-xs leading-relaxed text-[#FFF8EC]/70">
                  Phulwari Sharif Nagar Parishad, Tola Nayatola, Patna Sadar - 801505, Bihar
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFC928]/15 text-[#FFC928]">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#FFF8EC]">Trade & Distribution Desk</p>
                <a
                  href="tel:+917903384141"
                  className="text-xs text-[#FFF8EC]/70 transition-colors hover:text-[#FFC928]"
                >
                  +91 7903384141
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#A81717]/25 text-[#FF7518]">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#FFF8EC]">Corporate Email</p>
                <a
                  href="mailto:mansooralam176@gmail.com"
                  className="text-xs text-[#FFF8EC]/70 transition-colors hover:text-[#FF7518]"
                >
                  mansooralam176@gmail.com
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: Business Enquiry Form */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7"
        >
          <div className="relative overflow-hidden rounded-[2rem] border border-[#FFF8EC]/12 bg-[#211E1B]/95 p-6 shadow-2xl sm:p-10">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex min-h-[420px] flex-col items-center justify-center text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#FF7518] to-[#FFC928] text-[#191919] shadow-xl">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="mt-6 font-display text-2xl font-extrabold text-[#FFF8EC] sm:text-3xl">
                  Enquiry Received
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-[#FFF8EC]/75">
                  Thank you, <span className="font-bold text-[#FFC928]">{formData.name}</span>. Your business enquiry regarding{" "}
                  <span className="font-semibold text-[#FF7518]">{formData.category}</span> has been emailed to{" "}
                  <span className="font-medium text-[#FFF8EC]">{TARGET_EMAIL}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: "",
                      company: "",
                      phone: "",
                      email: "",
                      category: CATEGORY_OPTIONS[0],
                      message: "",
                    });
                  }}
                  className="mt-8 rounded-full border border-[#FFC928]/40 px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#FFC928] transition-colors hover:bg-[#FFC928] hover:text-[#191919]"
                >
                  Submit Another Enquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#FFF8EC]/70"
                    >
                      Name *
                    </label>
                    <input
                      id="enquiry-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-[#FFF8EC]/15 bg-[#191919] px-4 py-3.5 text-sm text-[#FFF8EC] placeholder-[#FFF8EC]/30 outline-none transition-colors focus:border-[#FF7518]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-company"
                      className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#FFF8EC]/70"
                    >
                      Company Name *
                    </label>
                    <input
                      id="enquiry-company"
                      name="company"
                      type="text"
                      required
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Your organization"
                      className="w-full rounded-xl border border-[#FFF8EC]/15 bg-[#191919] px-4 py-3.5 text-sm text-[#FFF8EC] placeholder-[#FFF8EC]/30 outline-none transition-colors focus:border-[#FF7518]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#FFF8EC]/70"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="enquiry-phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full rounded-xl border border-[#FFF8EC]/15 bg-[#191919] px-4 py-3.5 text-sm text-[#FFF8EC] placeholder-[#FFF8EC]/30 outline-none transition-colors focus:border-[#FF7518]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#FFF8EC]/70"
                    >
                      Email *
                    </label>
                    <input
                      id="enquiry-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-[#FFF8EC]/15 bg-[#191919] px-4 py-3.5 text-sm text-[#FFF8EC] placeholder-[#FFF8EC]/30 outline-none transition-colors focus:border-[#FF7518]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-category"
                    className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#FFF8EC]/70"
                  >
                    Product Category *
                  </label>
                  <select
                    id="enquiry-category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-[#FFF8EC]/15 bg-[#191919] px-4 py-3.5 text-sm text-[#FFF8EC] outline-none transition-colors focus:border-[#FF7518]"
                  >
                    {CATEGORY_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#191919] text-[#FFF8EC]">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#FFF8EC]/70"
                  >
                    Message *
                  </label>
                  <textarea
                    id="enquiry-message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your regional distribution, private-label, or bulk manufacturing requirements..."
                    className="w-full resize-none rounded-xl border border-[#FFF8EC]/15 bg-[#191919] px-4 py-3.5 text-sm text-[#FFF8EC] placeholder-[#FFF8EC]/30 outline-none transition-colors focus:border-[#FF7518]"
                  />
                </div>

                {submitError && (
                  <div className="flex flex-col gap-2 rounded-xl border border-[#A81717]/60 bg-[#A81717]/20 p-4 text-xs text-[#FFF8EC]">
                    <div className="flex items-center gap-2 font-semibold text-[#FFC928]">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{submitError}</span>
                    </div>
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex w-fit items-center gap-1.5 font-bold text-[#FF7518] underline underline-offset-4 hover:text-[#FFC928]"
                    >
                      Open in Email App ({TARGET_EMAIL})
                    </a>
                  </div>
                )}

                <div className="pt-2">
                  <MagneticButton
                    type="submit"
                    disabled={isSubmitting}
                    data-cursor="SEND"
                    className="group relative w-full overflow-hidden rounded-full bg-gradient-to-r from-[#A81717] via-[#FF7518] to-[#FFC928] px-8 py-4 text-sm font-extrabold uppercase tracking-wider text-[#191919] shadow-xl shadow-[#FF7518]/25 hover:shadow-2xl hover:shadow-[#FFC928]/35 disabled:opacity-65"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2.5 text-[#FFF8EC] transition-colors group-hover:text-[#191919]">
                      {isSubmitting ? (
                        <>
                          Sending Enquiry...
                          <Loader2 className="h-4 w-4 animate-spin" />
                        </>
                      ) : (
                        <>
                          Send Business Enquiry
                          <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                        </>
                      )}
                    </span>
                  </MagneticButton>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
