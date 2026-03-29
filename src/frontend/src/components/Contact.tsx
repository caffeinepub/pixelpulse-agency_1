import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Youtube,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [agreed, setAgreed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const { actor } = useActor();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        }
      },
      { threshold: 0.1 },
    );
    const els = ref.current?.querySelectorAll(".pp-reveal");
    if (els) {
      for (const el of els) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) {
      toast.error("Please agree to data collection.");
      return;
    }
    setSubmitting(true);
    try {
      await actor?.submitContactForm(form);
      setSuccess(true);
      setForm({ name: "", email: "", message: "" });
      setAgreed(false);
      toast.success("Message sent! We'll be in touch soon.");
    } catch {
      toast.error("Failed to send message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const socialLinks = [
    { icon: Instagram, label: "Instagram", href: "https://instagram.com" },
    { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
    { icon: Youtube, label: "YouTube", href: "https://youtube.com" },
    { icon: Twitter, label: "Twitter", href: "https://twitter.com" },
  ];

  return (
    <section id="contact" className="py-24 bg-white" ref={ref}>
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-14">
          <p className="pp-reveal text-xs font-bold text-[#2563eb] tracking-widest uppercase mb-3">
            CONTACT US
          </p>
          <h2 className="pp-reveal pp-reveal-delay-1 font-heading text-4xl md:text-5xl font-bold text-[#1a2340]">
            Have a cool project?
            <br className="hidden md:block" /> Get in touch!
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <div className="pp-reveal">
            {success ? (
              <div
                className="flex flex-col items-center justify-center h-64 rounded-sm border border-green-200 bg-green-50 text-center p-8"
                data-ocid="contact.success_state"
              >
                <div className="text-3xl mb-3">🎉</div>
                <h3 className="font-heading text-xl font-bold text-[#1a2340] mb-2">
                  Message Sent!
                </h3>
                <p className="text-gray-500 text-sm">
                  We&apos;ll get back to you within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSuccess(false)}
                  className="mt-4 text-[#2563eb] text-sm font-semibold hover:underline"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-5"
                data-ocid="contact.modal"
              >
                <div>
                  <Label
                    htmlFor="name"
                    className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                  >
                    Full Name
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Rahul Sharma"
                    value={form.name}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, name: e.target.value }))
                    }
                    required
                    className="mt-1 rounded-sm border-pp-border focus:border-[#2563eb]"
                    data-ocid="contact.input"
                  />
                </div>
                <div>
                  <Label
                    htmlFor="email"
                    className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                  >
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="rahul@company.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, email: e.target.value }))
                    }
                    required
                    className="mt-1 rounded-sm border-pp-border focus:border-[#2563eb]"
                    data-ocid="contact.input"
                  />
                </div>
                <div>
                  <Label
                    htmlFor="message"
                    className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                  >
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your project..."
                    rows={5}
                    value={form.message}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, message: e.target.value }))
                    }
                    required
                    className="mt-1 rounded-sm border-pp-border focus:border-[#2563eb] resize-none"
                    data-ocid="contact.textarea"
                  />
                </div>
                <div className="flex items-start gap-3">
                  <Checkbox
                    id="agree"
                    checked={agreed}
                    onCheckedChange={(v) => setAgreed(!!v)}
                    data-ocid="contact.checkbox"
                  />
                  <Label
                    htmlFor="agree"
                    className="text-xs text-gray-500 leading-relaxed cursor-pointer"
                  >
                    I agree that my data is collected and stored according to
                    the Privacy Policy
                  </Label>
                </div>
                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-[#1a2340] hover:bg-[#2563eb] text-white rounded-sm py-3 font-semibold transition-colors duration-200"
                  data-ocid="contact.submit_button"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />{" "}
                      Sending...
                    </>
                  ) : (
                    "Send Message"
                  )}
                </Button>
              </form>
            )}
          </div>

          {/* Info */}
          <div className="pp-reveal pp-reveal-delay-1">
            <div
              className="rounded-sm overflow-hidden mb-8"
              style={{ height: "240px" }}
            >
              <img
                src="/assets/generated/contact-bg.dim_800x900.jpg"
                alt="Our Office"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin
                  size={18}
                  style={{ color: "#2563eb", marginTop: 2, flexShrink: 0 }}
                />
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-0.5">
                    Address
                  </p>
                  <p className="text-sm text-gray-600">
                    B-42, Sector 63, Noida,
                    <br />
                    Uttar Pradesh - 201301, India
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail
                  size={18}
                  style={{ color: "#2563eb", marginTop: 2, flexShrink: 0 }}
                />
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-0.5">
                    Email
                  </p>
                  <a
                    href="mailto:hello@pixelpulse.in"
                    className="text-sm text-gray-600 hover:text-[#2563eb] transition-colors"
                  >
                    hello@pixelpulse.in
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone
                  size={18}
                  style={{ color: "#2563eb", marginTop: 2, flexShrink: 0 }}
                />
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-0.5">
                    Phone
                  </p>
                  <a
                    href="tel:+919876543210"
                    className="text-sm text-gray-600 hover:text-[#2563eb] transition-colors"
                  >
                    +91 98765 43210
                  </a>
                </div>
              </div>
            </div>
            <div className="flex gap-4 mt-6">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-sm border border-pp-border flex items-center justify-center text-gray-400 hover:border-[#2563eb] hover:text-[#2563eb] transition-colors"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
