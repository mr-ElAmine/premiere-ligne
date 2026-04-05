import { useTranslations } from "next-intl";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { ContactForm } from "@/components/ui/ContactForm";

export default function ContactPage() {
  const t = useTranslations("contact");
  const tFooter = useTranslations("footer");

  const contactCards = [
    {
      icon: MapPin,
      label: t("info.address"),
      value: tFooter("address"),
    },
    {
      icon: MapPin,
      label: t("info.warehouse"),
      value: tFooter("warehouse"),
    },
    {
      icon: Phone,
      label: t("info.phones"),
      value: `${tFooter("phone1")} / ${tFooter("phone2")}`,
    },
    {
      icon: Mail,
      label: t("info.emailLabel"),
      value: tFooter("email"),
    },
    {
      icon: Clock,
      label: t("info.hoursLabel"),
      value: t("info.hours"),
    },
  ];

  return (
    <>
      {/* ── COMPACT HERO ── */}
      <section className="relative bg-surface py-20 overflow-hidden">
        <div className="absolute inset-0 dot-pattern" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm text-white/40 mb-6">
            <Link href="/" className="hover:text-white transition-colors">
              Accueil
            </Link>
            <span>/</span>
            <span className="text-white/70">Contact</span>
          </nav>
          <h1 className="text-4xl sm:text-5xl font-bold font-heading">
            {t("hero.title")}
          </h1>
          <p className="mt-3 text-white/50 text-lg">
            {t("hero.subtitle")}
          </p>
        </div>
      </section>

      {/* ── FORM + INFO ── */}
      <section className="bg-dark py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: Contact Form */}
            <div className="lg:col-span-2">
              <ContactForm />
            </div>

            {/* Right: Contact Info */}
            <div className="space-y-4">
              {contactCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.label}
                    className="bg-surface rounded-lg border border-white/5 p-5 flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold mb-0.5">
                        {card.label}
                      </p>
                      <p className="text-sm text-white/50 leading-relaxed">
                        {card.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
