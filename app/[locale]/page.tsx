import { useTranslations } from "next-intl";
import {
  Truck,
  Package,
  Box,
  Warehouse,
  CheckCircle2,
  ArrowRight,
  Star,
  ChevronDown,
} from "lucide-react";
import { Link } from "@/i18n/navigation";

const serviceIcons = [Truck, Package, Box, Warehouse];

export default function HomePage() {
  const t = useTranslations("home");

  return (
    <>
      {/* ── HERO ── */}
      <section className="relative min-h-[90vh] flex items-center bg-surface overflow-hidden">
        {/* Dot pattern overlay */}
        <div className="absolute inset-0 dot-pattern" />
        {/* Diagonal red accent */}
        <div className="absolute -right-20 top-0 w-[600px] h-full bg-primary/20 -skew-x-12 origin-top-right" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-3xl">
            <p className="text-accent font-semibold text-sm tracking-[0.2em] uppercase mb-6">
              {t("hero.subtitle")}
            </p>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[0.95] tracking-tight">
              {t("hero.title")}
              <br />
              <span className="text-accent">{t("hero.titleAccent")}</span>
            </h1>
            <p className="mt-6 text-lg text-white/60 max-w-xl leading-relaxed">
              {t("hero.description")}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-accent hover:bg-accent-light text-white font-semibold rounded-md transition-colors"
              >
                {t("hero.cta1")}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-8 py-4 border border-white/20 text-white hover:bg-white/5 font-semibold rounded-md transition-colors"
              >
                {t("hero.cta2")}
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-white/30" />
        </div>
      </section>

      {/* ── SERVICES STRIP ── */}
      <section className="bg-dark py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-accent text-sm font-semibold tracking-[0.2em] uppercase mb-2">
            {t("services.tag")}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 font-heading">
            {t("services.title")}
          </h2>
          <p className="text-white/50 max-w-2xl mb-12">
            {t("services.description")}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[0, 1, 2, 3].map((i) => {
              const Icon = serviceIcons[i];
              return (
                <div
                  key={i}
                  className="group relative bg-surface p-6 border-l-4 border-accent hover:-translate-y-1 transition-transform duration-200"
                >
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">
                    {t(`services.items.${i}.title`)}
                  </h3>
                  <p className="text-sm text-white/50 leading-relaxed">
                    {t(`services.items.${i}.description`)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── WHY US ── */}
      <section className="bg-surface py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-accent text-sm font-semibold tracking-[0.2em] uppercase mb-2">
                {t("whyUs.tag")}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6 font-heading">
                {t("whyUs.title")}
              </h2>
              <p className="text-white/50 leading-relaxed mb-8">
                {t("whyUs.description")}
              </p>

              <div className="space-y-6">
                {[0, 1].map((i) => (
                  <div key={i} className="flex gap-4">
                    <div className="shrink-0 w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">
                        {t(`whyUs.features.${i}.title`)}
                      </h3>
                      <p className="text-sm text-white/50">
                        {t(`whyUs.features.${i}.description`)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="mt-10 space-y-4 pl-5 border-l-2 border-accent/60">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="flex items-baseline gap-2.5">
                  <span className="text-2xl sm:text-3xl font-bold text-white font-heading tabular-nums leading-none">
                    {t(`whyUs.stats.${i}.value`)}
                    <span className="text-accent">
                      {t(`whyUs.stats.${i}.suffix`)}
                    </span>
                  </span>
                  <span className="text-sm text-white/40">
                    {t(`whyUs.stats.${i}.label`)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="bg-dark py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-accent text-sm font-semibold tracking-[0.2em] uppercase mb-2">
            {t("testimonials.tag")}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-12 font-heading">
            {t("testimonials.title")}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="bg-surface rounded-lg p-6 border border-white/5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <Star
                        key={j}
                        className="w-4 h-4 fill-accent text-accent"
                      />
                    ))}
                  </div>
                  <p className="text-white/70 text-sm leading-relaxed mb-6 italic">
                    &ldquo;{t(`testimonials.items.${i}.quote`)}&rdquo;
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-sm">
                    {t(`testimonials.items.${i}.name`)}
                  </p>
                  <p className="text-xs text-white/40">
                    {t(`testimonials.items.${i}.role`)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BAND ── */}
      <section className="bg-accent py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold font-heading">
            {t("cta.title")}
          </h2>
          <p className="mt-3 text-white/80 max-w-lg mx-auto">
            {t("cta.subtitle")}
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 mt-8 px-8 py-4 bg-surface hover:bg-dark text-white font-semibold rounded-md transition-colors"
          >
            {t("cta.button")}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="bg-surface py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-accent text-sm font-semibold tracking-[0.2em] uppercase mb-2">
            {t("faq.tag")}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 font-heading">
            {t("faq.title")}
          </h2>
          <p className="text-white/50 mb-10">{t("faq.description")}</p>

          <div className="space-y-3">
            {[0, 1, 2, 3, 4].map((i) => (
              <details
                key={i}
                className="group bg-dark rounded-lg border border-white/5 overflow-hidden"
              >
                <summary className="flex items-center justify-between p-5 cursor-pointer list-none hover:bg-white/[0.02] transition-colors">
                  <span className="font-medium text-sm pr-4">
                    {t(`faq.items.${i}.question`)}
                  </span>
                  <ChevronDown className="w-4 h-4 text-white/40 shrink-0 group-open:rotate-180 transition-transform duration-200" />
                </summary>
                <div className="px-5 pb-5 text-sm text-white/50 leading-relaxed border-t border-white/5 pt-4">
                  {t(`faq.items.${i}.answer`)}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
