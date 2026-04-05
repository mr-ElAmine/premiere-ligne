import { useTranslations } from "next-intl";
import {
  MapPin,
  ChevronRight,
  ArrowRight,
  Globe,
  Phone,
  Package,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import ZoneMap from "@/components/ui/ZoneMap";
import { VehiclePricing } from "@/components/ui/VehiclePricing";

export default function TransportPage() {
  const t = useTranslations("transport");
  const tc = useTranslations("common");
  const tn = useTranslations("nav");

  return (
    <>
      {/* ── HERO ── */}
      <section className="relative bg-surface overflow-hidden">
        <div className="absolute inset-0 dot-pattern" />
        <div className="absolute -right-20 top-0 w-100 h-full bg-accent/10 -skew-x-12 origin-top-right" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
          <nav className="flex items-center gap-2 text-sm text-white/40 mb-8">
            <Link href="/" className="hover:text-white/70 transition-colors">
              {tn("home")}
            </Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-white/70">{tn("transport")}</span>
          </nav>
          <p className="text-accent font-semibold text-sm tracking-[0.2em] uppercase mb-3">
            {t("hero.subtitle")}
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading">
            {t("hero.title")}
          </h1>
        </div>
      </section>

      {/* ── VEHICLE PRICING ── */}
      <section className="bg-dark py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-14">
            <p className="text-accent font-semibold text-xs sm:text-sm tracking-[0.2em] uppercase mb-2">
              {t("vehicles.subtitle")}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading">
              {t("vehicles.title")}
            </h2>
          </div>

          <VehiclePricing />
        </div>
      </section>

      {/* ── ZONES ── */}
      <section className="bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
          <div className="text-center mb-8">
            <p className="text-accent font-semibold text-xs sm:text-sm tracking-[0.2em] uppercase mb-2">
              {t("zones.subtitle")}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading">
              {t("zones.title")}
            </h2>
          </div>

          {/* Legend row */}
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
            {(["A", "B", "C"] as const).map((zone) => {
              const dot = { A: "bg-accent", B: "bg-blue-500", C: "bg-emerald-500" }[zone];
              return (
                <div key={zone} className="flex items-center gap-2">
                  <span className={`w-3 h-3 rounded-full ${dot}`} />
                  <span className="text-sm text-white/80">{t(`zones.zone${zone}.name`)}</span>
                  <span className="text-xs text-white/35">{t(`zones.zone${zone}.desc`)}</span>
                </div>
              );
            })}
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-white/20" />
              <span className="text-sm text-white/60">{t("zones.national")}</span>
            </div>
          </div>
        </div>

        <ZoneMap />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-xs text-white/25 text-center">
            {[0, 1, 2, 3].map((i) => t(`conditions.items.${i}`)).join(" · ")}
          </p>
        </div>
      </section>

      {/* ── DESTINATIONS ── */}
      <section className="bg-surface py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold font-heading mb-12">
            {t("destinations.title")}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {[
              { icon: MapPin, accent: "accent" },
              { icon: Globe, accent: "blue-500" },
              { icon: Package, accent: "emerald-500" },
            ].map((dest, i) => (
              <div
                key={i}
                className="group bg-dark rounded-xl p-5 sm:p-8 border border-white/5 hover:border-white/10 transition-all hover:-translate-y-1 duration-200"
              >
                <dest.icon
                  className={`w-7 h-7 sm:w-8 sm:h-8 text-${dest.accent} mb-4 sm:mb-5`}
                />
                <h3 className="text-xl sm:text-2xl font-bold font-heading mb-2 sm:mb-3">
                  {t(`destinations.items.${i}.title`)}
                </h3>
                <p className="text-white/50 leading-relaxed text-xs sm:text-sm">
                  {t(`destinations.items.${i}.description`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="bg-dark py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-center mb-10 sm:mb-16">
            {t("process.title")}
          </h2>
          <div className="max-w-3xl mx-auto">
            <div className="grid grid-cols-3 gap-4 sm:gap-8">
              {[0, 1, 2].map((i) => (
                <div key={i} className="text-center">
                  <div className="w-14 h-14 sm:w-20 sm:h-20 mx-auto rounded-full bg-accent/10 border-2 border-accent flex items-center justify-center mb-3 sm:mb-5 relative z-10">
                    <span className="text-accent font-bold text-sm sm:text-lg font-heading">
                      {t(`process.steps.${i}.number`)}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-lg font-semibold mb-1 sm:mb-2">
                    {t(`process.steps.${i}.title`)}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/50 leading-relaxed max-w-xs mx-auto">
                    {t(`process.steps.${i}.description`)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-accent hover:bg-accent/90 text-white font-semibold rounded-lg transition-colors"
            >
              <Phone className="w-4 h-4" />
              {tc("getQuote")}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
